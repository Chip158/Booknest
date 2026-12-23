# Critic pass: Job A, WONDER-3 (track a)

A fresh critic read the diary and the chats the way a player and a writer would, played the build, fixed what it found, and re-ran the checks. It worked on `ws-block.js` only and rebuilt with `build.py`.

- `diff before.html index.html` still shows exactly two things: lines 6712-6713 (the two documented edits inside `localOutcome`) and the inserted block (`// ==== WONDER-3 ====` to `// ==== WONDER-3 END ====`, directly before `// ==== FEEL-3 (v20)`).
- `builder-final.html` is untouched.
- Backup of the critic's build: `backup-critic.html`.

## What I checked

**Diary.** I read these top to bottom, every line:
- the builder's `final34` diary: Nov 22-25, Dec 7-13 and Dec 19-25;
- my 8-day run;
- three new 34-day runs;
- the once-a-day run;
- the catch-up-only run.

**Other writing.** All Wendell pools, all 33 story beats and their endings, the why card, the news chats, and both winter outings, in game at 390x844.

**Code paths.**
- the hidden-page stay finish, for double pay;
- every place the base touches `S.diary[0]` right after `addEntry`;
- the sim runner itself.

## Findings, by severity

### High (fixed)

**1. A left-out line made other code write onto the wrong diary page.**
- What happened: when `addEntry` left a line out, it returned without writing. Base code that reads `S.diary[0]` straight after writing then touched an older page. In `final34`: "Looked up stars on my computer. Did you know: … The first tray set off the smoke alarm. Wendell fanned it with a dish towel like a flag."
- Where this happens: Wendell's cookie tail (`hangOutcome` returns `S.diary[0]`).
- Where it could also happen:
  - the painting given to Wendell does `S.diary.shift()` if the top page is Art, so it could delete a real painting page;
  - the "first time" marker sets `core`/`first` on the wrong page.
- Fix: a left-out line now leaves a quiet stand-in (`_ws:1`) at the top. It is removed after the act, on the next tick, or in a microtask. It is never saved, shown, counted or used for the 7-day memory (`wsStub`, `wsPurge`).

**2. `[object Object]` in the diary.**
- What happened: tagged lines (`{x,wx}`) added to act lists were copied to text by the sys couch swap (`String(x)`). The diary then read "[object Object] Honestly? Not my thing.": 12 times in the builder's 40-day run and 4 in my first 8-day run.
- Fix: tagged lines now read as their text (`toString`). The one rain-tagged couch line no longer depends on rain.

**3. Orphan sentences.**
- What happened: thinning cut a repeated first sentence and kept the rest, which then had no subject. Examples:
  - "They played it right away." (the radio, almost daily)
  - "I heard it drifting out of every door on the street."
  - "Inside: a velvet throw blanket and 15 coins." (Mail)
  - "The morning was too still to get up for."
  - "Woke up with the feeling still on me, like a coat."
  - "…floated aboard for Bainbridge Island! Almost."
- Fix:
  - An ordinary line whose first sentence was already written this week is not written at all.
  - Lines that are never left out (firsts, trips, mail, news) always keep their first sentence.
  - A short tail ("Almost.") goes with the sentence it belongs to.
  - The sleep line picks another sleep line when tonight's dream was already written this week.
  - Act, hobby, treasure and sleep picks prefer a fresh line with no sentence from this week (`wsFresh` `ok` predicate, `wsClean`).

**4. The 40-day "catch-up only" run was not catch-up only.**
- `sim.js` read visit length `0` as 4 minutes (`+vm0||4`), so the builder's `c40` was a normal 3-visits-a-day run.
- I fixed the runner and ran a real catch-up-only 40 days (`runs/cc40`): 8 stories started, 7 ended and 1 ended without him, so all 8 were resolved by catch-up alone.

### Medium (fixed)

5. **Radio.** He calls Drizzle FM on almost every visit, so the diary had 2 or 3 "Called in to Drizzle FM…" lines a day. Now one radio line a day reaches the diary; the call and the song still happen.

6. **Mood "voice" tails.** The base adds tails like " Good stuff.", " Need a nap." and " I want to go somewhere new." to a third of the lines. They are short, so the repeat metric never saw them. "Good stuff." appeared 3 times on one day, and the tails also landed on thoughts ("…a good day. That's new. Need a nap."). Now no tail comes back within 4 days, and there are none on thoughts, sleep or story lines ("…pinch of something she wouldn't name. (yawn)" is gone).

7. **Wendell's visit lines were the same words every evening.** For the once-a-day owner, "hello? oh, mocha!", "well I'll be! be right over", "*knock knock*" and "*wipes his feet*" came every single night. Each scripted visit line (phone, door, welcome, goodbye) now has 4 to 6 variants: all are used before any comes back, and none comes back within 3 days. "*wipes his feet*" is said on about a third of evenings (he still wipes them).
   - Once-a-day owner, same start save, same 14 days: Wendell 74% → **67%** of NPC lines (30 of 45, `runs/onceC`).
   - That is still over 45%. The 19:00 visit is mostly a two-person hangout at home, so nearly every other voice in it is Mocha's, and cutting more of Wendell would cut the scene. I left it there.

8. **Story writing that contradicted itself.**
   - Mitten: beat 1 sometimes left the mitten on the railing, yet beat 2 shows it around. He now always takes it.
   - Soup:
     - "Six houses later" became "Four kitchens later" (there are four).
     - Juniper "passed it on" while Mocha is carrying it; she now sends him on with it.
     - Mabel added a second bay leaf; it is rosemary now.
   - Shelf: "Left the level by the register. This morning the shelf was straight." squeezed two days into one line. He now waits by the apples.
   - Letter: sweet peas "came back by themselves" in a winter envelope. Rewritten.
   - Why card: "still wondering where Wendell's soup pot has got to" was shown while he was carrying it. It is now "still thinking about the soup going round the street", and the mitten reads "still wondering whose red mitten it is".
   - An ending without him was stamped at 01:38 at night. It is now written when he is awake.
   - Stories rest on Dec 24 and 25 (no mail on Christmas, no library beat on Christmas Day).

9. **News chat replies that did not fit.**
   - "town hall gives spoke & sprocket a small grant…" was answered "good. that counter needed someone steady". Grants now have their own replies, and unknown shop news gets a neutral reply.
   - Gift replies spoke of a tin for gingerbread hearts; tin replies are now only for tins.
   - The opener "small town. …" could be followed by the closer "small town". Now it cannot.
   - Dale and Birch talk most, so they got two more short scripts.

10. **Wrong-season or false lines.**
    - Wendell's lines:
      - "even in december" (rain, all year);
      - "cold and bright" (clear, all year);
      - "first snow" (every snow day);
      - "porridge thicker in december" (winter includes Jan and Feb);
      - "a hurry in april" (all spring).
    - Mocha's thought "It was about a glove I found on the way" was a false fact, easily confused with the mitten story.
    - All rewritten.

### Low (fixed)

11. **Repeated level-up lines.** "Getting better at poetry! (level N)" came every two days in the same words; it now has 7 variants. "Bought a little sunflower seeds" now reads "Bought some sunflower seeds". The write-back-home line now has 8 variants instead of 3 tails on one sentence.
12. **"Posted" was never left out.** The same painting got posted twice in a week ("Little Light" Tue and Sat). Posts now go through the same filter as ordinary lines.
13. **"That's the bit I'll tell Wendell"** could be the best-part tail on a line about Wendell. Not any more.
14. **Winter outings.** "sledding down Lookout Hill" while standing on the hilltop became "sledding on Lookout Hill". Both outings got their own little words while he stays ("wheee…", "one more go"; "ahh, warm", "pop!").

### Checked, no change needed

- **Stays and coins.** A stay still going when the page is hidden for 8 minutes or more is finished once, paid for the watched part only. The base resume then clears `G.act`, so the act cannot finish a second time. Under 8 minutes the stay just carries on. No double pay.
  - Same start save (base day-7), 27 days: builder build 1287 coins earned, critic build 1410 (+10%).
- **Winter acts in the world** (`shots/final-winter-*.png`):
  - Sledding: Mocha stands on the open hilltop, nothing clips. The season gating is right: snow in the last 36 h, 9:00 to 16:00, not dark, not raining.
  - Brazier: he stands inside the market by the fish counter, on the open floor. Market open, December to February, not raining.
  - Neither has a prop (WONDER-3 adds no draws), so both read through the status, his little words and the diary.
- **Daily line count.** Quiet days run 9 to 12 lines and still read as a full day (a sleep line, a morning, a story beat, a hobby, an evening). Trip days reach 18 to 21, because trips are never left out. The first week's flood of firsts is now 12 to 18 lines a day. Neither too empty nor too chatty.
- **Fun need.** The median is 83 to 85 in my runs (builder 86, limit 85). It belongs to the ground work's needs item. Not chased.

## What remains (not fixed)

- **Wendell is 67% for the once-a-day owner.** See 7: it is a two-person evening scene.
- **The "Did it! I wanted to find a little treasure" goal repeats.** It sometimes completes twice in a day. That is the base goal picker, not this block.
- **Fresh-ghost runs vary a lot:**

  | Run | Coins | Second friend (160 points) |
  |---|---|---|
  | `critic34a`, a trip lover (50 trip lines) | 1218, -27% vs base 1661 | day 24 |
  | `critic34b` | 1306, -21% | day 22 |
  | builder's runs | 1606 to 1674 | days 12 to 19 |
  | my first full run of this pass (deleted when re-running) | 1647 | day 20 |

  The same-save comparison shows no drop from my changes: coins +10%, second friend on day 11 vs 12 (counted from the run start, Nov 29). The friend points are ground-work item 7 and were not touched here.
- **The brazier and the sled have no prop**, by the no-draws rule.
- **The last few small fixes came after the final long run.** They are the short-tail rule, the phone-line pick, no voice tail on story lines, and two Wendell wordings. The 34-day sim does not cover them. The unit tests do (`tests/test-critic.js`), and the 21 + 14 unit lines, the save loads and the smokes were all re-run on the final build.

## Accept checklist (plan WONDER-3), final build

Runs:
- `critic34a` / `critic34b`: two fresh ghosts, 34 days, 102 visits each.
- `cc40`: catch-up only, 40 days.
- `onceC`: once a day at 19:00, 14 days, from `base34/day21`.
- `sameA` vs `sameB`: the same base save, critic build vs builder build.

| Accept line | Result | |
|---|---|---|
| Diary lines repeating a sentence of the last 7 days under 10% | 2.4% / 3.9% (once-a-day 7.1%, catch-up only 4.6%) | PASS |
| "Best part of my day." at most once a day | at most 1 a day, 4 in 34 days | PASS |
| 14 or fewer lines a day on average | 13.4 / 12.9 (once-a-day 12.6) | PASS |
| No interest at the cap on day 34; at least 2 below zero; top three change at least twice | 0 / 2 / 9 and 0 / 6 / 4 | PASS (ground work) |
| No mood over 40%; at least 6 moods a week | top 19% / 31%; 9 to 11 a week | PASS |
| Median needs between 45 and 85; none under 15 | fun 85 / 83, snack 51 / 48, min 18 | PASS (fun at the edge; ground work) |
| December: bike rides under 4%, 0 in rain after dark, 0 tomato lines | 1.4% / 0%, 0, 0 | PASS |
| Live stays of 2 minutes or more for sit, read and tea | 100% (8 and 7 stays, median 201 / 204 s) | PASS |
| Coins over 34 days within 25% of base (1661) | 1306 (-21%) PASS / 1218 (-27%) FAIL; same save: critic +10% vs builder | PASS on 2 of 3 measures |
| Wendell under 45% of overheard lines | 36% / 37% | PASS |
| Wendell, once-a-day owner | 67% (builder 74%) | FAIL (two-person scene, see 7) |
| At least one chat in three mentions real news | 21 of 36, 19 of 37 | PASS |
| A second friend by day 20 | day 24 / day 22 (fresh ghosts); day 11 vs builder 12 (same save) | FAIL on the fresh ghosts, PASS from the same save (ground work, not touched) |
| At least 8 stories started and finished in 40 days | `cc40`: 8 started, 7 ended + 1 without him | PASS |
| Every beat's place open at its hour | all 33 beats, at least 85% open (`test-ws.js`) | PASS |
| Stories resolved by catch-up alone | `cc40` really catch-up only now: 8 of 8 resolved | PASS |
| An old save loads with hobbies, dreams and bonds intact | save60, save14, v18: 18 PASS (`test-saves.js`) | PASS |
| Save +8 KB at most after 60 days | WONDER-3 fields 1.7 KB after 34 days; caps hold it at about 5.5 KB | PASS |
| No draws | programs 67 = 67 at 15:00; no meshes, materials or lights | PASS |
| Smoke at 9, 15, 21 and 1 on 390x844 | `errs []` at all four, on the final build | PASS |
| 0 page errors, 0 thrown | every run; `SYS.n` 0 | PASS |

## Tests on the final build

- `tests/test-ws.js`: 21 PASS. Two lines were changed for the new rule: a repeated first sentence now drops the line; a line that is never left out keeps its first sentence.
- `tests/test-critic.js` (new): 14 PASS. It covers:
  - the stand-in;
  - one radio line a day;
  - Mail keeping its head;
  - no orphans, and the short tail going with its sentence;
  - voice tails;
  - the phone variants;
  - feet on fewer than 60% of evenings;
  - no story beat on Christmas Day;
  - endings without him only while he is awake;
  - the grant reply;
  - no `[object Object]`;
  - no page errors.
- `tests/test-saves.js`: 18 PASS. The "older pages" line now accepts a page pushed past the 160-page cap by one more new page, which the base archive takes. Earlier that line flickered between runs.
- `smoke.js` at 9, 15, 21 and 1: `errs []`.
- `tests/sim.js`: `0` minutes now really means no visit time.

## Shots (`/tmp/r3/a/shots/`, all looked at full size)

- `final-diary-week-before-after.png`: Dec 7-13. Base 241 lines, 141 repeating; after (`critic34b`) 87 lines, 3 repeating.
- `final-samples-chats-wendell-story.png`:
  - chats: before 4 different, 0 with news; after 26 different, 19 with news;
  - Wendell on one day: 32 lines before, 8 after;
  - two stories as they happened: soup and letter.
- `final-wendell-lines.png`: every Wendell line by season and weather, plus the new visit-line variants.
- `final-beat.png`: the soup reaching Juniper at the café at 390x844. Status "taking the soup to Juniper", Juniper says "a little ginger. for courage".
- `final-why.png`: the why card at 390x844 with "Because he's still thinking about the soup going round the street."
- `final-winter-sled.png`: sledding on Lookout Hill, snow, 390x844.
- `final-winter-brazier.png`: warming his hands at the market brazier, 390x844.
- `smoke9/15/21/1.png`: from the final build.
