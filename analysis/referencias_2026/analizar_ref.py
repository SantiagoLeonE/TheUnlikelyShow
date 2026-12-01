"""Análisis técnico de un video de referencia (solo lectura del original).
Uso: python -I analizar_ref.py <video.mp4> <carpeta_salida>
Saca: decode.txt (decodificación completa), audio.wav, loud.txt (ebur128), silencios.txt, espectro.json,
      primeros3s/ (10 cuadros/s), hoja_1fps_NN.jpg (1 cuadro/s con tiempo), escenas.txt (cambios de escena),
      asr.json (faster-whisper multilingüe, palabras con tiempo)."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

vid, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
run = lambda c, **k: subprocess.run(c, capture_output=True, text=True, **k)

# 1. decodificación completa + cuadros
r = run(["ffmpeg", "-v", "error", "-i", vid, "-f", "null", "-"])
r2 = run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", vid])
open(os.path.join(out, "decode.txt"), "w").write(f"errores: {r.stderr.strip() or 'ninguno'}\ncuadros: {r2.stdout.strip()}\n")

# 2. audio
wav = os.path.join(out, "audio.wav")
run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-vn", "-ac", "2", "-ar", "44100", wav])
r = run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "ebur128=peak=true", "-f", "null", "-"])
open(os.path.join(out, "loud.txt"), "w").write(r.stderr[-900:])
r = run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"])
open(os.path.join(out, "silencios.txt"), "w").write("\n".join(l for l in r.stderr.splitlines() if "silence_" in l))

# 3. espectro (Welch simple) + envolvente RMS por 100 ms
pcm = run(["ffmpeg", "-v", "error", "-i", wav, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], text=False) if False else \
    subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
from scipy.signal import welch
f, p = welch(a, 16000, nperseg=4096)
band = lambda lo, hi: float(p[(f >= lo) & (f < hi)].sum() / p.sum() * 100)
rms = [float(20 * np.log10(np.sqrt(np.mean(a[i:i + 1600] ** 2)) + 1e-9)) for i in range(0, len(a), 1600)]
json.dump({"lt150": band(0, 150), "150_250": band(150, 250), "250_4k": band(250, 4000), "gt4k": band(4000, 8001),
           "rms_db_100ms": [round(x, 1) for x in rms]}, open(os.path.join(out, "espectro.json"), "w"))

# 4. cambios de escena (umbral de escena de ffmpeg)
r = run(["ffmpeg", "-hide_banner", "-i", vid, "-vf", "select='gt(scene,0.30)',showinfo", "-an", "-f", "null", "-"])
ts = [l.split("pts_time:")[1].split()[0] for l in r.stderr.splitlines() if "pts_time:" in l]
open(os.path.join(out, "escenas.txt"), "w").write("\n".join(ts))

# 5. primeros 3 s a 10 cuadros/s y hojas a 1 cuadro/s (con marca de tiempo)
d3 = os.path.join(out, "primeros3s"); os.makedirs(d3, exist_ok=True)
run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-t", "3", "-vf", "fps=10,scale=360:640", os.path.join(d3, "f_%02d.jpg")])
tmp = os.path.join(out, "_1fps"); os.makedirs(tmp, exist_ok=True)
run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-vf", "fps=2,scale=216:384", os.path.join(tmp, "s_%04d.jpg")])
fr = sorted(os.listdir(tmp))
per = 24  # 12 s por hoja (2 cuadros/s), 6 columnas
for h in range(0, len(fr), per):
    sheet = Image.new("RGB", (6 * 216, 4 * 404), "black"); dr = ImageDraw.Draw(sheet)
    for i, n in enumerate(fr[h:h + per]):
        im = Image.open(os.path.join(tmp, n)); x, y = (i % 6) * 216, (i // 6) * 404
        sheet.paste(im, (x, y)); dr.text((x + 4, y + 386), f"{(h + i) / 2:.1f}s", fill="yellow")
    sheet.save(os.path.join(out, f"hoja_{h // per:02d}.jpg"), quality=85)
for n in fr: os.remove(os.path.join(tmp, n))
os.rmdir(tmp)

# 6. transcripción con tiempos por palabra
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, info = m.transcribe(a, word_timestamps=True, beam_size=5)
words = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segs for w in s.words]
json.dump({"lang": info.language, "words": words}, open(os.path.join(out, "asr.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("OK", vid, info.language, len(words))
