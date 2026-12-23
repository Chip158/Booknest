# Job F critic pass (sound check)

I checked the builder's measurements and the code by reading it and with new tests (`tests/critic/`), then fixed problems in place. The fixes are small: six local edits, all in sound code, and most of them inside lines the builder had already touched. I ran no git commands and published nothing.

Files:
- `index.html`: final build.
- `builder-final.html`: the builder's copy, untouched.
- `tests/critic/crit.js`: focused checks.
- `tests/critic/render-c.js`: per-sound renders, adding the new finger-on-glass row.
- `tests/critic/plot_final.py`: draws `shots/final-levels.png`.
- `tests/critic/crit-builder.txt` and `crit-after.txt`: the check output on the builder's build and on mine.
- `tests/critic/final/`: final checks.

## What I checked, and what I found

| # | area | finding | severity | action |
|---|---|---|---|---|
| 1 | townsfolk steps (`audFeet`/`audFoot`) | Clean core. It runs inside the existing 10 Hz `audTick`, so it adds no timers. It does not allocate per frame: one loop over `TOWN.set`, with scratch fields on runtime `TN` objects that are not saved. It plays in walk view only, for the 2 nearest walkers within 6 m, with its own 1/4 s limit. It is silent when `audOn()` is false (background tab, muted, idle). It is on the Effects bus, so it obeys Master, Effects, Quiet and Off. Its level is −57 at 1.5 m and −65 at 3 m, about 9 dB under your own steps, which is subtle. **But:** (a) it still ran in **Battery saver / LOW tier**, where wildlife (`audWild`) is switched off; (b) each step takes one of the only **4 sfx voices**, and `audVoice` steals the quietest-and-oldest. A background stranger's step could cut the tail of a bell, chime or mail sound. | medium | Kept, because it is quiet and near-only, and it is what "only the nearest few walkers sound" means. **Fixed:** it is now off on LOW (`audTier()==='LOW'`), and it skips the step when 3 or more sfx voices are already playing, so it never steals. Before → after in `crit.js`: LOW 2 → **0** steps; voices full 3 → **0**; normal 4 → 4. |
| 2a | `audStk` same-sound guard: rhythms | The window is 60% of the sound, at most 0.9 s. It was applied to *every* repeat, including deliberate patterns from one spot. The decorate sweep's four `tink`s, 160 ms apart, came out **1010**: every other sparkle was dropped (`unit.js` with a stubbed clock, `unit-builder.txt`). | medium | **Fixed:** the same sound from the *same spot* (or both without a position) ≥ 0.12 s after the last one is a rhythm, and it passes. The sweep now comes out **1111**. Piles from different spots are still dropped. Copies under 0.12 s apart (two code paths at once, e.g. `mail` from `audWatch` and from `sfx('mail')`) are still dropped. |
| 2b | `audStk`: the recipe ran twice | `audStk` called `SFXR[name](o)` again just to estimate the length. That is an extra object allocation on every shot, and an extra draw from the shared random stream, so the length it estimated was not the length of the sound that played. Its entry was also written *before* the sound played, so a shot that then failed still blocked the next one for up to 0.9 s. | low | **Fixed:** `audStkSet` writes the entry only after the sound plays, from the real `end−t`, and reuses one object per sound name. An entry whose voice was already stolen or freed no longer blocks anything (`p.v.dead\|\|p.v.freed`). |
| 2c | exempt list | Exempt: arpeggios (`o.n`, which covers the town tree and the landing chime), `step`/`stepN`, and UIS (taps, `yay`, `tok`, `pop`, `swish`…). I checked every `sfx(`/`audShot(` call site. Story and UI sounds that are not exempt (`mail`, `gift`, `page`, `pickup`, `coin`, `spot`, `ding`) only ever lose a *simultaneous* duplicate, which is the owner's rule. A louder or nearer copy still replaces a quieter one. Clock strikes (1.7 s apart) and crossing bells (0.52 s) are outside the window. Looping beds, music, babble, fire and `cabNote` do not go through `audShot`. | ok | none |
| 3 | voices `VWT` (square ×0.6, sine ×0.7, triangle ×0.85) | Sensible and consistent. The per-voice table is from the builder's dumps. The spread goes 12.2 → 8.9 dB, the loudest −16.4 → −19.6. Wendell (sawtooth) and Mocha (`mo`) are untouched and still the same waveforms with the same quirks. The quietest are still gus, monty, sol and Wendell (−25 to −28.5), and no triangle or sine voice fell below them (otis −23.3, tabitha −24.4, rosalind −23.7). Voices are still the loudest thing up close. | ok / low | Kept. **Modest change:** babble `RM.babble` ref 3 → **2.5 m** (max stays 12). That is −0.7 dB at 1.5 m and −1.7 dB at 3 m, so a face-to-face line is almost unchanged, and −2.4 to −2.8 dB from 5 to 10 m: other people's chatter fades sooner. I left the Voices default (45) alone, because a new default only reaches new players and would split the mix. |
| 4 | quiet new sounds | **Finger on glass** came out at −66.8, 12 dB under the quietest approved v18 one-shots (wild chickadee −54, tree chime −53.9, café scrib −54). It is the direct answer to your finger, and on a phone under the beds it would effectively vanish. **Dream chime** −53.7 is level with the quietest approved sounds: soft but audible. | medium | Finger on glass `g .1 → .2`: **−59.7** (measured), still under the café scrib. Dream chime unchanged. |
| 5 | heavy rain step-back at the lit pit | `pitDuck` is a continuous ramp over 6 → 2.5 m. The rain gain is `lvl·(.6+.4·pd)`, at most −3.1 dB, through `setTargetAtTime` with a 0.7 s time constant. Lighting or putting out the pit, or flipping the Fireplace toggle, gives a 3 dB step that is smoothed over about 2 s. Going inside changes the whole rain bed, as before. | ok | none |
| 6 | scenes, sliders, background, unlock | Scenes: I re-read the builder's tables, and no clipping (peak at most −11 dBFS). The door storm drops to 2–3 of 6 creaks in my test. Background tab (`visibilityState` hidden): context `suspended`, 0 audio timers, shots and babble refused. I re-ran this on the final build. iPhone unlock (read in the code): `audGesture` on `pointerup`/`touchend`/`keydown` creates the context in the gesture, plays the 1-sample buffer, `resume()`s, and handles `interrupted`. The speaker pill's unmute calls it from the click. Correct. | ok | none |
| 7 | missed paths | `cabNote` (Mocha's keys and the music box) plays straight to the sfx bus with no distance. It is identical to v18, approved, triggered from the cabin action and gated by `audOn()`. The decorate sweep's `tink`s use bare `setTimeout`. That is pre-existing and harmless, because `audOn()` refuses them in a hidden tab. Babble has a 0.05 gain floor, so a voice at 10–12 m sits at −26 dB and then stops at 12 m. That is per line, so nothing cuts off mid-word. It is pre-existing v18 behaviour. No new per-frame allocation in audio code. | info | not touched (outside the job's changes, or approved) |

## Deterministic guard test (`tests/critic/unit.js`, stubbed clock; 1 = played, 0 = dropped)

| case | builder | after |
|---|---|---|
| sweep: 4 tinks 160 ms apart (UI) | 1010 | **1111** |
| mail twice in the same tick | 10 | 10 |
| mail 100 ms apart (two code paths, one 10 Hz tick) | 10 | 10 |
| knock-knock at one door, 0.3 s | 11 | 11 |
| creak at 6 different doors, 150 ms apart | 101010 | 101010 |
| bell far, then near 60 ms later (the near one replaces it) | 11 | 11 |
| bell near, then far | 10 | 10 |
| gift (UI) twice, 200 ms apart | 10 | 11 (two separate confirmations; accepted trade-off) |
| town-tree chime cascade (o.n) | 1111 | 1111 |

Timer-driven version (`crit.js`, real timers): this box draws in software and timers bunch up (two 160 ms timers arrived 66 ms apart), so those counts are only indicative. The townsfolk-step and hidden-tab lines are the reliable ones there.

## The fixes (all in `index.html`; run `diff before.html index.html`)
1. `audStk` / `audStkX` / `audStkSet` replace the builder's single `audStk`:
   - same-spot rhythm ≥ 0.12 s passes
   - the entry is written after the sound plays, from its real length, reusing one object per name
   - an entry whose voice was stolen or freed does not block
   - `audShot` calls `audStkSet(name,o,g,v,end-t)`
2. `audFeet`: off on the LOW tier (Battery saver), like wildlife.
3. `audFoot`: skips the step when `AUD.V.sfx.length>=CAP.sfx-1` (never steals a voice).
4. `wdFSqueak`: `scrib g .1 → .2` (+6 dB, −59.7).
5. `AUD.RM.babble [3,12] → [2.5,12]`.

## Final checks
See `tests/critic/final/final.log`:
- `node --check` ok
- smoke at 1, 9, 15, 21
- three saves
- tour at 390×844
- programs

The results are in the "Critic pass" section of REPORT.md.

## Accept (Job F lines from BRIEF.md)

| line | result |
|---|---|
| Find every sound the game can make (sfx table, beds, music, voices, radio, new ones…) | **pass**: the builder's fingerprint and list. I added `cabNote` and the sweep `tink`s as non-`audShot` or bare-timer paths (both pre-existing). |
| Render off-line and measure peak, loudness, length, attack, brightness, silence, clicks; compare with v18; tame what is louder or sharper | **pass**: wdoff, landing chime, sit-while bird and the voices were tamed by the builder. The finger on glass was the opposite problem (too soft) and is now raised. |
| Whole scenes recorded: no clipping, nothing masks the quiet things, fades with distance and through doors | **pass** (from the builder's recordings): peak at most −11 dBFS, no clips. Rain at the pit is stepped back. Voices now fade a little sooner. |
| Background tab silent | **pass** (re-tested) |
| Sound switches and sliders do what they say | **pass** (builder's `sliders2.js`). Townsfolk steps follow Effects, Master, Quiet and Off, and are now off in Battery saver too. |
| iPhone unlock on first touch (by reading the code) | **pass** |
| Footsteps and doors for 39 walkers: only the nearest few sound | **pass**: 2 nearest within 6 m, never stealing a voice. Doors: the same-sound guard drops piles from different doors. |
| Never two of the same on top of each other | **pass**: and rhythms from one spot no longer break. |
| Edit only sound code and the numbers it owns; small, local edits | **pass** |

## What remains (needs a human ear on a phone)
- Townsfolk steps: nobody has heard them yet. They are 9 dB under your own steps. If the owner finds them busy, set `SFXN.stepN` to 0, or drop the `audFeet()` call.
- Voices are still the loudest close sound, by v18's design. The next modest step would be Voices default 45 → 40.
- Heavy rain by day is still the loudest bed (v18 level).
- The wdoff thump is 49–196 Hz, so phone speakers barely play it.
- The finger-on-glass squeak at −60 should be just audible. If it still disappears under rain, `.25` is the ceiling before it passes the café scrib.

### Final check results (`tests/critic/final/final.log`)
- `node --check` (both inline scripts): ok.
- Smoke at 1, 9, 15 and 21: `errs []` each (`smoke-*.png`).
- Saves (`multi.js`, 20 s each), all `errs []`, nothing lost:

| save | xp / coins / you / diary / keys | compared with the builder's run |
|---|---|---|
| save14 | 591 / 130 / 120 / 80 / 107 | xp +10 from an activity during the run |
| save60 | 2377 / 27 / 520 / 160 / 108 | |
| save-v18 | 1083 / 108 / 453 / 140 / 107 | the old save catches up its missed hours at random, as the builder noted |

- `tour.js` at 390×844 with save14: every step `errs 0`, `ALL errs []`.
- Shader programs (`unit.js`): 77 at boot and 79 after 10 s (the builder's build: 75 and 79). The tour reports 80 at the end. All stay ≤ 84. No shader, material or light was touched.
- `index.html` contains no `__ev`. Compared with `builder-final.html`, only the five fixes above changed.
