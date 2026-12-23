# v19 feature rebuild: integration and finish (Dec 23)

File: `/tmp/v19/merged/index.html` (three tracks P, Q, R, 3-way merged with 0 conflicts, then integrated here). Backup before integration: `/tmp/v19/merged/backup-int.html`.
Nothing was committed, pushed or published.

## What was built (per feature, short)

**Track P: the story he keeps** (block `// ==== P19-BEGIN ... P19-END ====`)
- **F8 diary that keeps every page.** Pages that fall off `S.diary` (160) go to an IndexedDB archive (`mocha-pages`, one record per month, localStorage fallback that keeps the best pages, never throws). Diary tab: month tabs, "older pages" (30 at a time), search, a star to keep a page in the synced save (`S.f8s`, cap 60). One save snapshot per day for 7 days with "restore a day" in settings (two-step confirm, snapshots today first). State `S.f8q` (cap 400), `S.f8s`.
- **F13 chapters.** Each Sunday night the week becomes a chapter: a title from what happened, 4 to 6 sentences stitched from the week's biggest pages and firsts, a painted header, who mattered. Shelf of small books at the top of the diary; backfills an existing save's weeks. `S.chapters` (cap 12).
- **F6 Today.** A paper card on opening (once per real day, or after 4 hours away), never over something else, gone on a tap outside: how Mocha is, one thing from while you were away (`dispatch(since)`), up to three things worth doing now (a letter or a door note, a shift, a birthday, the market, a wish, an orca hour, something for the cabin), ranked by special and soon, never the same three in the same order. `S.f6`.
- **F18 doodle of the day.** A crayon drawing per day (30 subjects tied to that day's pages, seeded, his own caption), on his kitchen wall, at the end of the day's pages, tap for large. Only subject + seed stored.

**Track Q: home, coins and friends** (block `// ==== Q19 BLOCK BEGIN ... Q19 BLOCK END ====`; state `S.q19`, fixed by `q19Fix`)
- **F12 ways to earn.** Pay on the job/shift chip, a chalk "help wanted" line on shop boards (existing chalk cells), a first-day welcome from a shopkeeper with the way there, field-notes hints.
- **F11 little jobs at the cabin.** 14 projects at 15 to 120 coins, three taps each on a paper card, visible forever (some follow season and weather), two merged batches (front, back), Mocha notices each once on his next visit. The bench is a real seat (`tag:'q11bench'`).
- **F5 notes and gifts.** Every note opens as a paper card (19 px) in the sender's hand and voice; keepsake shelf in the you tab; 24 friends x 2 tiers = 48 different gifts, placeable through the catalog.
- **F10 time together + spare key.** Quiet time near him adds to the bond (x2 sitting with him, x1.5 at an event, daily cap 6 pts, nothing lost when away). At close friend he gives his spare key once in a scene of his choosing (or by mail after 2 days); then his door opens for you, a coat hook, and now and then something on the hall table.
- **A4.** `bondDrift` skips you; days apart raise his own `visitYouWeight` (additive, vetoes stay).

**Track R: moments** (block `// ==== R (v19) ... R-END (v19) ====`)
- **E4.** Sitting only on a clear request (Sit button, fan sit, a cabin chair you tap); the cabin card says what the next big upgrade costs, gives, and roughly how many shifts.
- **F9 sit a while.** Sitting still eases into a hand-chosen, wall-checked frame per seat (34 outdoor seats + the cabin bench), buttons fade, music steps back, small things happen (none twice in 5 minutes), any touch brings everything back (touch eaten).
- **F17 postcard camera.** From the you sheet and the sit view: clean viewfinder, 4 frames, 3 looks + plain, a pose, 2x picture to the album, save/share with a press-and-hold fallback; Mocha may pose or photobomb.
- **F16 opening card.** First time only (`S.r16` 0/1, absent on old saves), three lines, one button, over the live town.

**Integration glue** (new block `// ==== INT19 (v19 integration glue ...) ==== ... INT19-END ====`, right after `P19-END`)
- `f11Next(R)` for Today: a cabin job in progress first ("You're partway through a little job at your cabin: ..."), else a random affordable one seeded by the day ("A little job for your cabin: put up a trellis, 40 🪙."). `f11Go(i)` opens the you tab at the cabin jobs and points at that one (a job in progress reopens its card; nothing is paid from Today).
- `R9F.q11bench=[1.65,.32,3,0,0,0]`: the sit-a-while frame for Q's bench, looked up by tag (its seat id depends on when it was built).
- `q5Open` wrapper: a note card never opens on top of Today (Today steps aside).
- `q10Near` wrapper: sitting a while (R9.calm) within 3.5 m of him counts as sitting with him (x2). (Sharing his seat already counted through `YOU.seat.s.occ`.)
- `__mocha.int19 = {f11Next, f11Go, X, acct}` (`acct()` = raw save bytes and the account copy `remoteState()` sends).

## Integration changes (all inside v19 blocks; quoted)

R block:
- `r9Frame`: `const B=R9F[s.id];` -> `const B=R9F[s.id]||(s.tag&&R9F[s.tag]);` (frames by tag for seats added later).
- `R9HAP.wave`: `const nm=String(CASTB[id].name).split(' ')[0];` -> `const w=String(CASTB[id].name).split(' '),nm=w[0]==='Captain'&&w[1]?'Captain '+w[1]:w[0];` (no bare "Captain waves").

P block (F6):
- `function f6Due(away){if(!S||isNew)return false;` -> `...if(!S||isNew||S.r16===0)return false;` (skip while R's opening card waits).
- `f6Busy`: added `try{if(R9.calm||R17.on||R16.on)return true}catch(e){}` (never over the sit view, viewfinder, opening card), and `if(document.body.classList.contains('panelOpen'))return true;` -> `if(document.body.classList.contains('panelOpen')&&(innerWidth<=760||innerHeight<=520))return true;`. On a desktop the side panel is open by default, so Today never showed at 1280x760 (and the boot Dispatch it holds back was lost too); now it follows popBusy's own rule, and INT19 CSS moves Today to the left while the desktop panel is open (`body.panelOpen #f6card{right:auto;left:...;top:104px}`).
- The note candidate: a letter in the mailbox (`S.you.home.mb>0`, no door note) is now "A letter is waiting in your mailbox." / "read it now" -> `cabinAct({act:'mail'})` (clears the count, then Q's mailbox reader `q5Mail` opens the cards); the door note still walks you home.
- The cabin candidate: `f11Next(R)` (Q's little jobs) first, CABUP big upgrade only when no job fits; `go:()=>f11Go(qi)`.
- Names in the birthday and shift lines use Q's `q19First` ("Gus", not "Captain").
- The wait for a quiet moment: `setInterval` -> one `LIFE.every(...,3000)` with `F6.pend`; the LIFE pause/resume handler keeps a pending Today across a pause (`F6.wp`).
- CSS: landscape phone card wider (`width:min(530px,63vw)`), the Dispatch link inline (`.f6a br{display:none}`, `.f6dl` 44 px hit area by padding); sub-13 px text raised to 13 px: `.f8hd`, `#f8 .entry .meta`, `.f13hd`, `#f6card .f6a b`.

Q block (A4):
- `Math.min(9,1.3*(d-2))` -> `Math.min(14,1.3*(d-2))` (and its comment): after a long gap his own wish to visit is a bit stronger, so "a visit follows within 2 simulated days" holds reliably (it was 17/20 on one run; now 20/20 on three runs). Still an additive term in his own score, vetoes stay.

## Lines edited outside the v19 blocks

None. A line diff of `/tmp/v19/base/index.html` vs the merged file shows only three pure insertions (the R block, the Q block, and the P block followed directly by INT19); no base line is changed or moved.

## Seams checked

- Wrapper chains (each calls the previous, nothing double-renders or double-fires): `TABS.R.you` (R camera button -> Q keepsake shelf -> Q cabin jobs), `cabinAct` (R E4 ask flag -> Q mailbox reader), `migrate` (R r16Fix, P x2), `ntcPush` (P doodle mark outermost -> Q note cards -> base), `noteNear` (P only), `youSit`/`youTick`/`tapGo`/`youStand`/`audApply`/`cabCardDraw` (R; Q's `q11Done` calls `cabCardDraw()` and R's upgrade line follows), `bondAdd`/`bondDrift`/`visitYouWeight` (Q only), `dispatch`/`b29Return` (P only), `q5Open`/`q10Near` (INT19).
- Never stacking: every new card registers in `SHEETS` (f6, f13, f18, q5, q11, r16, r17), so `popBusy()` holds the others; Today also waits for R9/R17/R16 and skips while `S.r16===0`; Q's welcome and key scene check `popBusy()`; R's sit view exits on `r9Busy()`; a note card closes Today first.
- Duplicate element ids: none between blocks and base. CSS: every reuse of a base class from a v19 block is scoped (`#f8 .entry`, `#f13card .chip`, `.q5sh .muted`, `.cabC .r4up`, `#gbk .rv`) or an intended LF5 reuse (`b29mast`, `b29x`). `__mocha` keys: no two blocks define the same key.

## What was checked, and how

All tests in `/tmp/v19/tests/` (run one browser at a time from `/home/user/Booknest/ghost-town/tools/test`, argv[2]=`/tmp/v19/merged`); runner `/tmp/v19/runs/runall.sh`, logs in `/tmp/v19/runs/r2/`.

| test | result |
|---|---|
| test-A4 | 4/4 (3 reruns after the cap change: 20/20, 20/20, 20/20 visits within 2 days) |
| test-E4 | 10/10 |
| test-F5 | 12/12 |
| test-F6 | 10/10 (incl. mailbox -> reader, cabin -> cabin jobs); re-run after the last F6 edits: 10/10 |
| test-F8 | 23/23 |
| test-F9 | 11/11 at 390x844 and 11/11 at 844x390 |
| test-F10 | 14/14 |
| test-F11 | 9/9 |
| test-F12 | 8/8 |
| test-F13 | 11/11 |
| test-F16 | 7/7 |
| test-F17 | 32/32 |
| test-F18 | 9/9 |
| test-Qsave | 3/3 (worst case `S.q19` 2.3 KB) |
| test-P-budget, test-P-prog | run, no errors (P's own numbers; see budget below for the integrated measure) |
| test-INT-save60 | 2/2 |
| test-INT-smoke | 24/24 runs, 0 page errors; 60-day half re-run on the page clock 12/12 |
| test-INT-v18 | all PASS, 0 FAIL, after the music check was changed to compare its lasting parts (first run: 1 FAIL on `music`, which moves while he plays; see below) |
| test-INT-budget | 3/3 (after two test fixes: median of 4 samples per view; programs compared once the views are drawn, since the count at 16 s depends on how far boot prewarm got) |

Tests changed because another track intentionally changed behaviour (originals kept in `/tmp/v19/runs/*.orig.js`):
- `test-F10.js`: dismisses R's opening card first (on the merged build a brand-new save shows F16's card, which makes `popBusy()` true, so the key scene waited forever).
- `test-F6.js`: the "existing save" deletes `S.r16` (an existing save has no opening card waiting); added a mailbox case (Today -> `q5Mail` card open) and the `to.mail` landing check.
- `test-F9.js`: `touch:W<700` -> `touch:W<700||HH<500` (844x390 is a phone too; the landscape run crashed on `touchscreen.tap` without touch).

New tests: `test-INT-save60.js`, `test-INT-smoke.js`, `test-INT-v18.js`, `test-INT-budget.js`, `shots-INT.js`, `shots-INT2.js`.

**Smoke matrix** (`test-INT-smoke.js`): 9:00, 15:00, 21:00, 1:00 x 390x844, 844x390, 1280x760 x (new save, 60-day save), each run boots, waits, opens the diary, you, mocha and diary tabs. 24/24 with zero page errors and zero console errors. The first pass set the 60-day save's away time from this machine's clock (10 hours ahead of the page's faked clock), so Today never came up; the 60-day half was re-run with the away time on the page clock (`/tmp/v19/runs/smoke60.log`): 12/12 with zero errors, and Today opened on its own on every phone run. That run also showed Today never opening at 1280x760 (desktop panel, fixed above).

**60-day save** (`test-INT-save60.js`, saved as `/tmp/v19/save60.json`): 9 weeks of catch-up with pages shifted back, archive flush and load, chapters, doodle backfill, Today, 20 stars, 7 cabin jobs, 24 notes, the spare key by mail. Total 72,291 B vs base 68,594 B under the same build (+3.7 KB; v19 fields themselves: `f8s` 3,252, `chapters` 3,759, `f8q` 479, `q19` 420, `f6` 81, `r16` 1 = 8.0 KB, the rest is the sim's own variance). Account copy (`remoteState()`): 79,825 B of DOC_MAX 245,760 (240 KB), no shedding needed; well under 256 KB.

**v18 save** (`test-INT-v18.js`): commit f48c589's game (`/tmp/v19/v18/`) played forward 9 simulated days, coins and a bond set, exported from `localStorage['mocha-seattle-v1']` (`/tmp/v19/v18/save-v18.json`, 29 KB), opened in the merged build with `open({save})` on the same faked date. Every v18 top-level field present; kept exactly: born, owned, items, homeItems, decor, deco, gifts, found, discovered, paintings, pets, wearing, favColor, hobbies, traits, firsts, goalsDone, learned, mail, texts, you.home, your name and look, your coins (453 -> 453), his coins (152 -> 152), every bond, every diary page (58); music keeps radio, seed, every taste and every field (now-playing, recent tracks and taste values move while he listens, as in v18). No opening card for it; `S.q19` added beside it; no page errors.

**Phone budget** (`test-INT-budget.js`, 390x844, 15:00, fresh save, each view sampled 4 times and the median kept; base `/tmp/v19/base` vs merged):
- Draw calls in view (last run, `/tmp/v19/runs/budget3.log`): town-overview 666 -> 665, lantern-square 335 -> 336, main-street 431 -> 432, mocha-home 30 -> 30, cabin-decor 22 -> 22, winter-market 329 -> 327; with all 14 cabin jobs built and the doodle up: cabin-decor 23 (+1), mocha-home 30 (+0). Worst +1 (budget +4); an earlier run (`budget2.log`) also gave worst +1. (walker-front depends on the walker's state at that moment and is not comparable between builds; P's own test-P-budget numbers come after a 60-day sim with different town states and swing by hundreds either way, so they are not used.)
- Shader programs: base and merged both 69 at boot and 70 once every view has been drawn (the +1 is the base build's own view); after the viewfinder shot, sitting, Today, a note card and the doodle big view the merged build is still at 70: 0 new programs from v19 (test PASS). R's test-F17 separately shows 69 -> 69 across the camera at PHONE tier.
- Timers: all v19 timers are `LIFE.every` (P's Today retry moved off `setInterval` here); the only frame-rate hook is R's `GOV.every('r9',10,...)`, which runs only while sitting/viewfinder/bird/snow are active and uses preallocated vectors. `setTimeout`s are one-shot UI delays.
- Per-frame allocation: `performance.memory` in this headless Chromium is quantized to 1 MB; over 20 s idle neither build moved (0.0 KB/s). A code read of the per-frame paths (`r9Tick`, `r9BirdStep`, `r9PuffStep`) found no allocation; Q's 2 s `q11Build(false)` makes one small object and a signature string every 2 s (not per frame).

**Screens** (390x844 unless noted, `/tmp/v19/shots/`, looked at): `today.png`, `today-land.png` (844x390), `diary.png` (chapter shelf, search, month tabs), `diary-older.png`, `chapter.png`, `doodle.png`, `cabin-jobs.png`, `cabin-job-card.png`, `keepsake-shelf.png`, `note-card.png`, `mocha-note.png`, `sit-bench.png` and `sit-bench-land.png` (the new bench frame), `viewfinder.png`, `postcard.png`, `opening-card.png`, `welcome-after-opening.png`. Also fixed from looking: "sitting on a bench in Lantern Square at Lantern Square" in Today's first line (P's `f6How` now skips the place when his activity already names it). Fixed from looking: the bench frame (first tries were blocked by the mailbox and lamp post, then by the lantern by the steps once that job is built), Today at 844x390 (the third button was cut off; scrollHeight 411 in a 362 px card; now 352 in 352, `today-land.png`); `today-desktop.png` (1280x760, beside the open side panel), text under 13 px (four labels). (A seat-12 sit-view shot taken after a scripted panel close stayed in the normal seat view because the script left the page busy; it was removed. The sit-a-while view of seat 12 is covered by test-F9 in both orientations, and `sit-bench*.png` show the sit-a-while view itself.)

## Not done / partly done / known issues

- Today's "something for the cabin" points at the job in the you tab rather than starting it (starting pays the coins up front, which a one-tap card should not do silently).
- The bench frame is close in (dist 3) because wider angles are blocked by the porch roof, fence or the lantern job; it is clear and centered but tight on 390x844.
- R's known: a few seat frames are only adequate (cafe 23, firepit 35), no frames for the Needle deck or indoor seats (they keep the room camera), the Share path is untested headless.
- P's known: catch-up replays days after a restore; the page archive is per device (IndexedDB, not synced; the starred pages are synced).
- Q's handoff file (`/tmp/v19/handoff-Q.md`) was not present; Q was reviewed from its code and `/tmp/v19/trackQ/PROGRESS.md`.
- The harness's `lib.open` holds a browser slot until the process exits; a test that opens more than 3 browsers must free its own slot (`test-INT-smoke.js` does).
- Per-frame allocation is shown by code reading and a coarse heap check, not by a precise allocation profile.

Harness smokes (`smoke.js`, 390x844, new save) at 15, 21 and 1 on the final file: `errs []` each.
