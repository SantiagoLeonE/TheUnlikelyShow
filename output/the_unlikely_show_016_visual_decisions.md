# #016 The Great Stink — visual decisions and E18 log

## Shots (10, all dissolves, 0 hard cuts)
A river + Parliament (hook: boatman recoils on «stank») → A2 the terrace (MPs with handkerchiefs at the top of the water stairs, the clerk carries the
bill) → B paper cut-away (rain drains, then the cistern toilet's sewage to the Thames) → C low water and heat (woman on the pier, child steps back up
the water stairs) → D committee room (usher shuts the Gothic casements) → E street (doctor points at the air; cab horse in the shafts) → F Board office
(dusty plans, unrolled plan, sealed Act) → G1 paper cut-away (interceptor catches the drains, brown flow east) → G2 the works (tunnel section) →
H 1866 map → I public drinking fountain.

## E18 — scale, ground planes, contact, occlusion (checked at 9:16 and 270x480)
Three scale errors were found in my own first pass and fixed **before** the final render:
1. **The "horse" was the #012 mule** (long ears), too big and with its hooves hidden behind the pedestrians → new horse drawn in metres (1.6 m at the
   withers, 187 u/m) scaled by the street perspective `s(y)`; the cab moved to the far lane; the lady removed so the hooves stay visible on the cobbles.
2. **Buildings drawn too small for the people** (windows ~0.4 m; Parliament's front only ~1.7 x a person) → new `terrace()` in real metres
   (shopfront 3.8 m, door 2.4 m, floors 3.2 m) used in E, I and G2; Parliament's front at ~23 m = 700 px (30 px/m) with the MPs at 1.7 m = 51 px.
3. **MPs unreadable at that true scale** (hidden by a 1.1 m balustrade) → instead of cheating the scale: a second shot A2 drawn at its own scale
   (170 px/m: window bottoms of the same building, a 1.1 m balustrade = 187 px) with the MPs at the opening of the water stairs; dissolve from A.

Per urban shot:
| Shot | Planes | Contact | Occlusion / separation |
|---|---|---|---|
| A | façade · terrace · river wall · mud bank · river | MPs/clerk on the terrace floor; wherry on the water (hull occludes the rower's legs) | boat near camera = big by distance |
| A2 | façade base · terrace floor · balustrade · river wall | feet on the terrace at the stairs opening | clerk further back (k 0.28) behind the MPs (k 0.30) |
| C | far wharves · river · mud · pier landing · stairs | woman on the landing, child on tread 4→3 (rise 0.18 m = 50 px) | steamer far = tiny |
| E | far sidewalk · roadway (cobbles) · raised curb · near sidewalk | hooves and wheel line on the roadway (y 1250); pedestrians on the near sidewalk (y 1660–1700) | curb visible between them; nobody on the cab; the cabman is off frame (stationary cab) |
| G2 | street above · open trench · tunnel (one depth plane, 282 px/m) | all six workers on the invert | one plane = one scale |
| I | buildings · far sidewalk · roadway · near sidewalk | woman, child and fountain base on the near sidewalk | — |

## Other decisions
- Haze: low, faint, from the river (never chimney smoke, never a yellow cloud over the city).
- Paper cut-aways (B, G1) instead of a surface → underground morph (#015 lesson: no illegible transition instant).
- Bazalgette: generic face, broad moustache only suggested, no caricature.
- Rendered from its own entry `src/index016.ts` / `src/Root016.tsx`, so the shared `src/Root.tsx` was **not modified**.
