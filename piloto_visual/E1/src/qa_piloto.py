"""QA of the E1 mirror pilot (memory E12/E13/X13, adapted to a silent visual pilot).
Usage: python qa_piloto.py <video.mp4> <expected_frames> <planned_frames_comma_separated>
- streams, 1080x1920, 30 fps, yuv420p, counted frames == expected, full decode without errors
- isolated-jump detector on the FULL frame (the project detector skips the top 36 % for subtitles; here the mirror
  lives in the upper half, so it must be included); the mirror itself is checked on a contact sheet of crops
- black / frozen frames
Prints a JSON report; exits 1 if a hard check fails."""
import json, subprocess, sys
import numpy as np

vid, expected = sys.argv[1], int(sys.argv[2])
planned = set(int(x) for x in sys.argv[3].split(",")) if len(sys.argv) > 3 and sys.argv[3] else set()
run = lambda *a: subprocess.run(a, capture_output=True)
rep, fails = {"file": vid}, []
pr = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,duration:format=duration", "-of", "json", vid).stdout)
v = [s for s in pr["streams"] if s["codec_type"] == "video"][0]
rep.update(codec=v["codec_name"], width=v["width"], height=v["height"], fps=v["r_frame_rate"], pix_fmt=v["pix_fmt"], duration=float(pr["format"]["duration"]))
if (v["width"], v["height"]) != (1080, 1920): fails.append("resolution")
if v["r_frame_rate"] != "30/1": fails.append("fps")
if v["pix_fmt"] != "yuv420p": fails.append("pix_fmt")
n = run("ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", vid).stdout.decode().strip()
rep["frames"] = int(n)
if rep["frames"] != expected: fails.append(f"frames {n} != {expected}")
dec = run("ffmpeg", "-v", "error", "-i", vid, "-f", "null", "-").stderr.decode().strip()
rep["decode_errors"] = dec[:300] or "none"
if dec: fails.append("decode errors")

W, H = 270, 480
raw = run("ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-").stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
rep["black_frames"] = int((fr.mean(axis=(1, 2)) < 8).sum())
d_all = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
rep["frozen_pairs"] = int((d_all < 0.02).sum())

def jumps(d, thr=3.0):
    out = []
    for i in range(2, len(d) - 2):
        nb = max(d[i - 2], d[i - 1], d[i + 1], d[i + 2])
        if d[i] > thr and d[i] > 2.2 * nb:
            f = i + 1
            out.append({"frame": f, "jump": round(float(d[i]), 2), "neighbours": round(float(nb), 2),
                        "tag": "planned" if any(abs(f - p) <= 1 for p in planned) else "SUSPICIOUS"})
    return out

rep["median_change"] = round(float(np.median(d_all)), 3)
rep["jumps_full_frame"] = jumps(d_all)
rep["suspicious"] = sum(1 for j in rep["jumps_full_frame"] if j["tag"] == "SUSPICIOUS")
rep["ok"] = not fails and rep["black_frames"] == 0
rep["fails"] = fails
print(json.dumps(rep, indent=1))
sys.exit(0 if rep["ok"] else 1)
