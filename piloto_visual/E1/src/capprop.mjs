// the peaked cap as a free prop (held in the hands, hanging on a stand): same pieces as the cap on the head
import { capQ3, capFront, capProfile, capBack } from "./head.mjs";
export function capOnly(f, X, s, view = "q3") {
  if (view === "front") return capFront(f, X, s);
  if (view === "profile") return capProfile(f, X, s);
  if (view === "back") return capBack(f, X, s);
  return capQ3(f, X, s);
}
