# Job F: a sound check (base4 → after), measured against v18 (approved)

Copy: `/tmp/r4/f/index.html` (base4 = `before.html`). v18 came from git read-only (`/tmp/r4/f/v18.html`).
Plots are in `shots/`. Short WAVs (scenes mono 22 kHz, plus the changed one-shots) are in `wav/`. Scripts and raw output are in `tests/`. The full per-sound table is in `tests/tables.md`. The scripts read float dumps from `wav/*.json` and test copies from `tt/`. Make them again with `mk.sh before.html tt/base`, `mk.sh v18.html tt/v18` and `mk.sh index.html tt/new`. The dumps were moved out of the job folder because of their size.

## What the game can make, and what is new since v18
I took a source fingerprint of every SFX recipe and of each sound function in both builds (`tests/page_render.js` `__FP`).
- **Identical to v18:** all ~95 SFXR recipes, SFXN gains, RM ref/max table, voice caps, `audShot`, `audSpat`, `audPart`, `audDoor`, `babble`, `bedMk` (zone beds, crickets, frogs), `wxUpd` (rain, drizzle, gusts), `audBeds`, `audWatch`, `fireMk/fireCrk/firePop`, music (`mN`, `mPerc`, `mKick`, INS, PRC), `cabNote`, `audGesture`, `audInit`. The 43 babble voices (VOX plus the generated cast voices) are the same in both builds.
- **New in base4:** `SFXR.wdoff` (power-down). New call sites, all reusing approved recipes:
  - replay landing chime: `chime n:2` at Mocha
  - dream chime: `spot g.22 k.5`
  - finger on glass: `scrib g.1`, every 330 ms
  - glass-look and fog-shove plips
  - the sit-while bird, owl and gulls (R9)
  - cabin project hammer, tok and yay, and the windy wind chime (Q11)
  - page, gift and rustle UI sounds
  - the R9 calm-screen bus override (`audApply` wrapper)
  - the blackout music cut (`musSync` wrapper)
- "Lights back" has no sound of its own: the music fades back in, and three people say a line.
- Footsteps exist only for your walker. Before this job the 39 townsfolk had none. Doors are per-door events from `doorTick`, spatial at ref 3 / max 12 m.

## Per sound: before → after (as heard: bus, compressor, master; loudest 100 ms K-weighted, "LUFS-ish")
Columns are: peak dBFS / loudest 100 ms / length s / attack ms / centroid Hz / level 4 ms before the end (dB re peak; anything under −30 means faded, not cut).

| sound (call, distance) | v18 approved | base4 (before) | after |
|---|---|---|---|
| **power-down wdoff, lamp 2 m** | — (new) | −28.6 / **−37.0** / 1.30 / 59 / 94 / −45 | −34.6 / **−43.1** / 1.30 / 59 / 94 / −45 |
| power-down wdoff, lamp 5 m | — | −34.8 / −43.2 | −40.9 / −49.4 |
| for scale: door creak at 3 m (approved) | −33.5 / −42.8 / 0.63 / 55 | same | same |
| **replay landing chime, at Mocha** | (tree chime at 6 m: −53.9) | −38.3 / **−40.3** / 1.25 / 4.5 / 2119 | −42.7 / **−44.8** |
| **sit-while bird lands 1.5 m away** | (wild chickadee at 18 m: −54.0) | −40.7 / **−40.5** / 0.85 / 43 / 3659 | −46.8 / **−46.5** |
| dream chime spot g.22 k.5 | — | −41.8 / −53.7 / 0.48 / 5 | unchanged (already soft) |
| finger on glass, 9 squeaks in 3 s | (café scrib at 2 m: −51.8) | −55.0 / −66.4 | unchanged (very soft; human ear: maybe too soft) |
| plip shove 2 m / plip look | (fishing plip UI −41.0) | −59.1 / −49.2 | unchanged |
| cabin hammer 4 m | (knock 3 m −43.9) | −49.5 | unchanged |
| owl 7 m / gulls 14 m (sit-while) | (wild owl/gull) | −45.5 / −52.2 | unchanged |
| page / gift / rustle / tok / shutter (UI) | same recipes | −37 … −47 | unchanged |
| **new: townsfolk step, stone, 1.5 m** | — | — | −37.9 / −57.0 / 0.38 / 4 |
| new: townsfolk step, stone, 3 m | — | — | −64.8 |
| for scale: your own step on stone | −48.0 | −48.5 | −48.5 |

All attacks are 4 ms or more, apart from `tap` (1.7 ms, a tick). No call site ends cut off: the `c1` column is −39 to −66 dB everywhere. The −24 on chickadee is a 60 ms linear release, not a click. Randomised recipes vary ±2 dB from render to render, so the unchanged rows in `tests/tables.md` move by that much.

**Voices** (babble, one line at 1.5 m, median of 3 lines; `tests/voxtab.py`, `shots/levels-sounds-voices.png`):

| | v18 | base4 | after |
|---|---|---|---|
| loudest voice | −17.3 | −16.4 (reed, square) | −19.6 |
| quietest | −28.0 | −28.6 (gus) | −28.5 |
| spread | 10.7 dB | 12.2 dB | **8.9 dB** |
| Wendell / Mocha | −26.5 / −24.0 | −26.5 / −23.9 | −27.2 / −22.9 |

The square- and sine-wave cast voices came out 5–10 dB over Wendell and Mocha. A passer-by's line at 1.3 m hit −20 LUFS momentary, the loudest thing in every scene recording (train scene plot). The fix is a gain trim per waveform (`VWT`).

## Scenes (recorded from the master output, 30 s each, phone tier MED; `tests/scene.js`, `shots/scene-*.png`)
These recordings are not deterministic: who walks by, babbles or sings changes between runs.

| scene | build | peak dBFS | clipped | integrated | max momentary | floor | shots played | dropped | same sound on top |
|---|---|---|---|---|---|---|---|---|---|
| rain at night, hearth then pit | v18 | −11.5 | 0 | −24.5 | −21.7 | −27.6 | 2 | 2 | 0 |
| | base4 | −12.5 | 0 | −24.4 | −21.8 | −27.5 | 3 | 2 | 0 |
| | after | −13.0 | 0 | −26.1 | −23.5 | −27.6 | 2 | 2 | 0 |
| winter market, snow, 10 folk round the square | base4 | −13.3 | 0 | −29.1 | −21.9 | −34.3 | 9 | 3 | 0 |
| | after | −14.8 | 0 | −29.2 | −22.8 | −33.9 | 10 | 8 | 0 |
| blackout (out 3 s, back 22 s) | base4 | −15.2 | 0 | −32.2 | −26.7 | −36.8 | 2 | 7 | 0 |
| | after | −14.5 | 0 | −32.1 | −26.8 | −37.1 | 3 | 1 | 0 |
| café inside | v18 | −11.0 | 0 | −29.3 | −20.8 | −32.4 | 12 | 1 | 0 |
| | base4 | −12.7 | 0 | −28.3 | −22.7 | −29.5 | 6 | 0 | 0 |
| | after | −14.8 | 0 | −28.5 | −26.6 | −29.9 | 9 | 3 | 0 |
| train at the station | v18 | −13.9 | 0 | −36.6 | −24.0 | −38.9 | 6 | 2 | 0 |
| | base4 | −16.7 | 0 | −36.8 | −27.9 | −38.8 | 6 | 2 | 0 |
| | after | −16.1 | 0 | −37.3 | −28.0 | −38.9 | 15 (9 townsfolk steps) | 0 | 0 |
| sleeping Mocha (2:30, follow view) | v18 | −31.0 | 0 | −45.9 | −41.2 | −51.0 | 5 | 0 | 0 |
| | base4 | −32.2 | 0 | −45.8 | −41.4 | −50.8 | 7 | 0 | 0 |
| | after | −33.0 | 0 | −45.9 | −41.5 | −50.6 | 6 | 0 | 0 |
| street at the square, 13:00 | v18 | −15.2 | 0 | −27.7 | −23.8 | −35.7 | 7 | 3 | 0 |
| | base4 | −14.2 | 0 | −27.8 | −23.6 | −35.8 | 8 | 3 | 0 |
| | after | −14.5 | 0 | −27.9 | −21.9 | −36.4 | 12 | 0 | 0 |

The rain scene split in two (segments):

| | hearth (inside the cabin) | at the lit pit, outdoors |
|---|---|---|
| v18 | −27.4 | −22.6 |
| base4 | −27.2 | −22.6 |
| after | −27.4 | **−25.1** |

In the blackout the town music fades out over about 2 s (segment −30 → −36 LUFS) and fades back about 2 s after the lights return. Nothing about it is sudden. wdoff at 7.6 m lands at −49 after.

**Door storm** (`tests/checks.js`, `shots/door-storm.png`): 8 shop doors open 2–6 m around you within 0.8 s, each with a creak and a bell.
- base4: 10 of 15 one-shots play, creaks starting on top of each other every 150 ms.
- after: 5 play (3 creaks spaced ≥ 0.3 s, 2 bells); 7 are dropped as "same sound still sounding".

At the busiest door corner in town only 2 doors are within 9 m, and at the square only one door is within 12 m. In normal play doors are already near-only.

**Townsfolk steps:**
- Six fake walkers 1–5 m from you for 10 s: only the nearest two step, 5 steps in all.
- Real square, 30 s, walk view: 12 soft steps.
- Station: one passer-by, 9 steps that fade in and out from 5.8 m down to 1.3 m and away again. Gains went 0.03 → 0.25 → 0.03.

**Switches and sliders** (the real Settings controls, with a test tone into each bus; `tests/sliders2.js`):

| bus | at default | slider at 0 | at 100 | Master at 0 |
|---|---|---|---|---|
| Music | −18.9 dB | −85 | −12.9 | silent |
| Ambience | −19.4 | −80 | −10.6 | silent |
| Effects | −15.6 | −94 | −9.4 | silent |
| Voices | −15.1 | −79 | −9.6 | silent |

- Quiet mode is −8 dB. Off suspends the context: no shot and no babble get through.
- The speaker pill cycles on → quiet → off.
- The Babble toggle stops babble ("off"). The Fireplace and Quiet hours toggles flip their settings.
- **Background tab:** with hidden set, LIFE pauses, `audHide` runs, the context is `suspended` with 0 audio timers, and shots and babble are refused. Visible again: running, 2 timers.
- One thing was wrong: on the calm screen (R9) the ambience bus was held at at least 0.04 even with the Ambience slider at 0. Fixed.

**iPhone unlock (read in the code):**
- `audGesture` is on `pointerup`, `touchend` and `keydown` (capture, passive).
- On the first gesture it creates the AudioContext, plays a 1-sample silent buffer straight to the destination, and calls `resume()` in the same gesture.
- An `interrupted` state (a call, Siri) sets `intr`, and the next touch resumes and plays the silent buffer again.
- A context made early by `audEmitter` outside a gesture gets resumed on the next touch.
- Unmuting with the speaker pill calls `audGesture` from inside the click.
- `navigator.audioSession.type` follows the Mix toggle.

All correct. Nothing needed changing.

## What I changed (all small and local; `diff before.html index.html` shows 11 changed or added places)
1. **`audShot` + new `audStk`** (B20 core): never two of the same on top of each other.
   - A second copy of a sound that comes while the first is still in its first 60% (at most 0.9 s) is dropped.
   - If the new one is more than twice as loud (clearly nearer), the old one is faded out with the existing `audKill`, about 40 ms, and the new one plays.
   - These still pass: arpeggios (`o.n`: the town-tree cascade), footsteps (already rate-limited by ARL), and on-screen taps (UIS).
2. **`audFeet` / `audFoot`** (after `audWatch`'s walker steps) give the townsfolk footsteps.
   - They play in walk view only, and only for the **two nearest** walkers within 6 m. A walker steps every 0.85 m of their real movement; a jump of more than 2 m is ignored.
   - The sound is the same `step` recipe by `floorType`, with snow in snow, under its own name `stepN`: SFXN 0.45, ref 1.5 / max 8, its own 1/4 s limit.
   - It never starves your own steps and never stacks.
   - No allocation per frame. It runs in the 10 Hz audio tick.
3. **`SFXN.wdoff = .5`**: the power-down thump was the loudest new sound (it had no SFXN entry). It now sits with the door sounds: −6 dB.
4. **Replay landing chime** gets `g:.6` (−4.5 dB). It was as loud as a text-message notice although it plays right at Mocha.
5. **Sit-while bird** (`r9Bird`) gets `g:.5` (−6 dB). It lands 1.5 m away, 13 dB over the wild birds that sing 10–26 m out.
6. **Babble `VWT`**: square ×0.6, sine ×0.7, triangle ×0.85 (sawtooth, `mo` and `p25` unchanged). The loudest voice goes −16.4 → −19.6, and the spread 12.2 → 8.9 dB.
7. **`wxUpd`**: next to the lit yard pit, heavy rain now steps back a little too, ×(0.6 + 0.4·pitDuck): −3 dB at ≤ 2.5 m. Before, only drizzle and gusts did, so the fire was buried under −22.6 LUFS of rain. The pit segment goes −22.6 → −25.1. The comment line was updated.
8. **R9 calm-screen `audApply` wrapper**: the +0.04 ambience floor only applies when Ambience > 0.

## Final checks
- `node --check` on both inline scripts: ok (`tests/check.sh index.html`).
- Smoke at 1, 9, 15 and 21: `errs []` each (`tests/final/smoke-*.png`, `final.log`).
- Saves (multi.js, 20 s each), after vs base4:

| save | after: xp / coins / you / diary | base4 | |
|---|---|---|---|
| save14 | 581 / 130 / 120 / 80 | same | |
| save60 | 2367 / 27 / 520 / 160 | same | |
| save-v18 | 1078 / 143 / 453 / 133 | 1078 / 105 / 453 / 132 | the old save catches up its missed hours at random; nothing is lost |

  errs [] for all.
- `tour.js` at 390×844 with save14: every step `errs 0`, `ALL errs []`.
- Programs: 49 at boot and 79 after 10 s, in both base4 and after. No shader, material or light was touched.
- No new timers (everything runs inside the existing 10 Hz `audTick`). No new save fields, no network, no `__ev` in index.html.

## Still weak, honestly (needs a human ear)
- **The voices are still the loudest thing.** A close line is about 8–10 dB over the town music, and music is ducked while someone talks. That is v18's mix. I only evened out the waveforms. If it still feels loud on a phone, the next step is the Voices default (45) or the babble ref (3 m).
- **Heavy rain** is still the loudest bed outdoors: −22.6 LUFS integrated by day, against about −28 for the street with music. That is v18's level and I left it, apart from stepping it back at the pit. Whether the crackle is now audible under rain by the pit needs an ear. The recordings can't separate the crackle from the noise.
- **Café sounds** (grind, pour, steam) sit under the shop music and barely show in the café recording. That was approved in v18.
- The **finger-on-glass** squeak (−66) and the **dream chime** (−54) are very soft; maybe too soft to notice at all.
- The **townsfolk steps** are new and nobody has heard them. They are deliberately soft (−57 at 1.5 m, −65 at 3 m; your own steps are −48). They need an ear on a real phone, and the owner may prefer them off.
- wdoff is a 49–196 Hz thump. Phone speakers barely play it; headphones will.
- Babble and wildlife are random, so the scene numbers move ±2 dB between runs. I compared like with like (same scene code, same save, same hour).

## Outside my area (seen, not touched)
- `knock` at the cabin plays twice from the same moment: `DOOREV.emit('knock')` plus `sfx('knock')`. The 50 ms limit drops the second, so it is harmless.
- The walker cannot be teleported inside a building (youUnstick). I used `AUD.lisF` for listener tests indoors.
- The train schedule returned `none` at 12:00 on the 19th in one run, so I forced the arrival in the test.

## Critic pass
A separate critic re-checked this job. The full findings are in `CRITIC.md`, and the tests in `tests/critic/` (`unit.js` with a stubbed clock, `crit.js`, `render-c.js`, `plot_final.py`). The plot is `shots/final-levels.png`. It shows v18, base4, the builder's build and the final build, plus the babble gain against distance. The builder's copy stays untouched as `builder-final.html`.

Kept as they were:
- `VWT` voice trims
- wdoff, landing chime and sit-while bird trims
- rain at the pit (a smooth ramp, τ 0.7 s)
- the calm-screen ambience fix
- the townsfolk steps, which are subtle and near-only

Fixed:
1. **`audStk` broke rhythms from one spot.** The decorate sweep's four tinks, 160 ms apart, played as 1010.
   - Now the same sound from the same spot (or both without a position) ≥ 0.12 s later passes: 1111.
   - Simultaneous copies (< 0.12 s) and piles from different doors are still dropped.
   - The guard no longer runs the recipe a second time, which allocated on every shot and drew from the random stream. Its window is set only after the sound really plays, from its real length.
   - A stolen or freed voice no longer blocks the next copy. The new helpers are `audStkX` and `audStkSet`.
2. **Townsfolk steps** were off nowhere:
   - They now switch off in Battery saver (the LOW tier), as wildlife does.
   - They step aside when 3 of the 4 sfx voices are busy, so they can never steal a bell, chime or mail tail.
3. **Finger on glass** was at −66.8, 12 dB under the quietest approved v18 sound. It is now `g .1 → .2`, measured at −59.7, still under the café scrib. The dream chime stays at −53.7, level with the quietest approved sounds.
4. **Babble ref 3 → 2.5 m** (max still 12 m): −0.7 dB face to face, and −2.4 to −2.8 dB from 5 to 10 m, so other people's chatter fades sooner. The Voices default (45) is unchanged.

The final checks are in `tests/critic/final/`; the results are given in CRITIC.md.
