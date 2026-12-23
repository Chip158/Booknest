# Job C (FEEL-3B): critic pass

I played the build at 390x844 (touch), 844x390 and 1280x760 using the two-week save. I looked at every builder sheet and every new frame at full size, fixed what I found, and ran every test again on the final file.

**Files**
- Source: /tmp/r3/c/src/fmb.js. The builder's version is kept as src/fmb.builder.js.
- Build: /tmp/r3/c/index.html, made by build.py.
- Backup: backup-critic.html.
- Untouched: builder-final.html is still byte-identical to the builder's backup-final.html.

**Diff against before.html:** still only the one inserted block, which now opens with the exact line `// ==== FEEL-3B ====` and ends with `// ==== FEEL-3B END ====`. It is 197 lines. 0 lines of before.html were changed or removed. The builder's two small table tweaks (one `FMW.push` rule and `LEDN.div`) are made at run time from inside the block, so no existing line was edited.

## What I checked
- **Catalog pictures:**
  - Categories viewed: seating, rugs, wall, lighting, clothing, toys, kitchen and records, on fresh and part-found catalogs.
  - Fast scroll: all 19 categories, each chip clicked, then jumped to the bottom and back, at about 370 ms per category.
  - Stuck blanks: checked after settling, then each category visited again slowly.
  - Close and reopen the book: files, buffers and programs.
- **Early boot:** the book opened before the year-long shelf scan had run.
- **Unknown-item hints:**
  - The short lines, and the sentence a tap gives.
  - Where that sentence appears on a phone.
- **Field Notes:**
  - All 46 silhouettes, in the Shore, Pier and Sky sections.
  - Every hint checked against `natPool`, `critPool`, `fishPick`, `crabPull` and `crowGift`.
- **Shop card wording, Gazette and ledger:**
  - The shop card meta line.
  - The Gazette toast. I waited until other toasts had cleared; the builder's toast sheet had caught a catalog toast instead.
  - The Today card and the ledger.
  - Whether "Neighbor Dividend" appears anywhere on the page.
- **Black game view:** several "after" frames have a black game view. I checked that this is not a regression from the picture renderer: it is the game's indoor follow fade (`inFade` reaches opacity 1 while Mocha walks into a shop). After heavy catalog use, the town draws normally (shots/raw/black-index.png).
- **The rest:** contrast, tap targets and text size at 3 sizes, the 3 saves, and smoke at 9, 15, 21 and 1.

## Findings and fixes
| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | **Major (phone UX)** | Tapping a silhouette (or a found thing) wrote its sentence into `#catInfo`. That line sits **below the whole grid**, so on a 390 px phone it was usually off screen, and a tap looked like it did nothing. | The tap now also opens the same text in a soft card that spans the grid, **right under the row you tapped**. It scrolls into view only if it would be cut off. A second tap closes it, and tapping another cell moves it. It is `role=status`, 13 px, #3A2420 on #F6EAD2. The old line still updates. Frames: final-p-tap, final-l-tap. |
| 2 | Minor | For about 25 s after boot (until the shelf scan) every silhouette read "…", and a tap said "Looking through the shelves of the coming year…". | The short line now reads "still to find". A tap says "It turns up on shop shelves around town; give the book a moment to check which ones." The real hints fill in as soon as the scan finishes (checked: "at Evergreen Home", "at the café"). |
| 3 | Minor | Field Notes: 7 shore entries said "on the beach, any day", 3 forest ones "under the trees, any day", all 4 crow gifts "leave peanuts out for the crows overnight", and 4 fish "off the pier, any time". The Chinook line said "June to Sept or Jan and Feb". | The lines now vary and are still true to the rules. Some lines carry new facts: <br>- sand dollar: "on the beach, or now and then in the crab pot" (`crabPull`'s surprise) <br>- white glass: "the most common color" (weight 7 against 6) <br>- coho: "rain helps" <br>- Chinook: "summer and midwinter; dawn and dusk help" <br>- pile perch: "a common bite" <br>- quillback: "now and then" <br>- red rock crab: "less often" (35%) <br>- otter: "near the west shore" <br>- slug: "while you walk" <br>- crows: 4 different true phrasings. <br>No line names its entry (test-hints PASS). |
| 4 | Minor | The Field Notes sea-glass entries (white, green, brown and the crow's bit) were a tiny 🔹 diamond. The 7 🐟 fish shared one identical shape, and the two crabs too. | The sea glass entries now get a drawn, tumbled pebble shape, at a different size and turn each. The fish, crabs and otter get their own build: long salmon and lingcod, a flat flounder, a small herring, a deep perch, and some facing the other way. The cache is now per entry (46 small data URLs at most), and it is still dropped when the sticker book closes. Frames: final-p-fn, final-p-fn-pier, final-p-fn-sky. |
| 5 | Minor | Records, wall art and wallpaper were framed edge to edge. Their square corners and the record disc stuck out past the round plate. | Flat front-on kinds get a wider fit (1.30 instead of 1.16), so they sit inside the plate. Frames: final-p-cat-rec, final-p-cat-wall. |
| 6 | Cosmetic | The block opened with `// ==== FEEL-3B (round 3): …` rather than the exact marker from the brief. | It now opens with the exact line `// ==== FEEL-3B ====`, and the comment follows it. |
| 7 | Info | The builder's toast sheet showed "catalog: records 50% found!", not the Gazette. | I made a new sheet (final-p-toast), which shows "📰 the Gazette came, with 20 coins inside". |

**What reads well and was left alone:**
- **The catalog pictures** are clearly better than before: recognisable, lit consistently, and none black, empty or cut off. They sit on warm plates with a soft ground shadow, and the silhouettes are soft warm taupe, not grey blobs.
- **The single row of category chips** brings the grid above the fold on a phone.
- **The shop card line** reads naturally: "a floor for your cabin · Gothic Parlor set".
- **The Gazette** wording is used in the toast, the Today card and the ledger.

## Measured results (critic runs: tests/out-critic-*.txt, then the builder's tests again)
- **Fast scroll through all 19 categories (SwiftShader):** frames had a median of 133 ms, p95 183 ms and max 200 ms. The idle baseline was a median of 133 ms, p95 200 ms and max 200 ms, so there was no hitch above idle on the final file. An earlier run, before my fixes, showed a single 267 ms frame against a 183 ms idle maximum, which is one slow SwiftShader frame. Every visible picture landed (0 blank), with 150 files (1.03 MB) and 0 errors. Visiting each category again slowly found 0 blank cells.
- **Close and reopen:**
  - Programs went 67 → 67 → 67.
  - Closed: 0 files, 0 bytes, read-back buffer, pixel buffer and scratch all freed.
  - Reopened: 9 of 9 visible pictures back.
- **test-pictures:** PASS on all 14 lines. Picture files total 1,097 KB, and main-thread work is a median of 2.8 ms per picture, one picture per frame.
- **test-hints:** 15/15 PASS, including the new Field Notes lines: 46 of 46 have a hint, none names its entry, 46 silhouettes are drawn on a fresh save, and they are dropped when the book closes.
- **test-words:** 9/9 PASS.
- **test-access:** at 390x844, 844x390 and 1280x760, 491 texts were checked for contrast (≥4.5:1) and 0 failed. It now also covers the new tap card. 0 tap targets are under 44 px, and 345 texts were checked for size, 0 under 12.5 px.
- **Saves:** save60, save14 and save-v18 all keep every key, lose nothing, and show no hook or page errors.
- **Smoke** at 390x844 at 9, 15, 21 and 1: `errs []` at every hour.

## Still weak / not done
- **Record silhouettes:** the 3 unknown records all read "at the record shop" and look like the same lumpy square (sleeve plus disc). They are honest, but the least inviting silhouettes in the catalog.
- **Emoji font:** Field Notes silhouettes (other than the sea glass) still come from emoji glyphs, so their shape depends on the device's emoji font. Modern phones are fine; a device with no colour emoji would show its fallback glyph tinted taupe.
- **Identical shore lines:** a few entries that the rules treat identically still share wording (green and brown sea glass: "on the beach, fairly common"). No true detail tells them apart.
- **First open on a slow device:** pictures still appear a few frames after their cell scrolls in, with a soft pulse meanwhile. I could not measure this on a real phone GPU.
- **Not tested:**
  - The synchronous WebGL1 read-back (SwiftShader is WebGL2).
  - Map "?" circles, which were left alone on purpose (only Mocha discovers secret places).
- **Pre-existing:** the found-item text also shows a price ("120 coins") in the catalog. It was always there, and the no-price-band rule applies to the shop card, which passes.

## Accept checklist (BRIEF.md, Job C, and every-job lines)
| Line | Result |
|---|---|
| Catalog shows a small picture of each thing: from the real model, cached, lazy while scrolling, no jank, at most a few MB, freed when the book closes | **PASS**: 150 of 150 pictured; lazy (6 of 14, then 14 of 14); 1.1 MB; no hitch above idle on the final run (one slow frame on an earlier run); 0 bytes after close |
| No new shader programs on book open or close | **PASS**: 67 → 67 → 67 |
| Every unknown (question mark) gets a soft silhouette and one short plain hint that helps find it, never a spoiler | **PASS**: 50 catalog silhouettes and 46 Field Notes silhouettes; hints are exact to the shelf scan or the rules; none names its item; a tap now shows the sentence where you tapped |
| Field Notes silhouettes | **PASS**: 46 stickers, sea glass, fish and crabs told apart |
| Shop card wording (no sizes or price bands) | **PASS**: "a floor for your cabin · Gothic Parlor set"; 19 of 19 kinds clean |
| Dividend toast, Today card and ledger; 0 "Neighbor Dividend" | **PASS** |
| Your Look, outfits, character code and faces untouched | **PASS**: diff is the block only; the block has no character code |
| Nothing from input writes G.act, G.target or G.mode | **PASS**: no writes in the block |
| Contrast ≥4.5:1, targets ≥44 px, text ≥12.5 px at 390, 844 and 1280 | **PASS**: 0 failures at all 3 sizes |
| Smoke at 9, 15, 21 and 1: `errs []` | **PASS** |
| save60, save14 and save-v18 load with nothing lost | **PASS** |
| 390x844 first, then 844x390 and 1280x760 | **PASS**: shots and access checks at all three |
| Before/after sheets, and a report with real numbers and an honest still-weak list | **PASS**: shots/final-*.png, this file, REPORT.md |
| No personal details, nothing published, no git | **PASS**: no new saves were created; nothing published; git not touched |

## Pictures (/tmp/r3/c/shots/final-*.png, before | after the critic)
- **390x844:**
  - final-p-sil
  - catalog: final-p-cat-seat, -rug, -wall, -lite, -clo, -toy, -kit, -rec
  - final-p-tap (the new tap card)
  - Field Notes: final-p-fn, -fn-pier, -fn-sky, -fn2
  - final-p-shop, final-p-toast
- **844x390:** final-l-sil, -cat-seat, -cat-lite, -cat-wall, -fn, plus final-l-tap and final-l-fn-pier (after only).
- **1280x760:** final-w-sil, -cat-seat, -cat-lite, -cat-wall, -fn.
- **About the before and after halves:**
  - Before frames are before.html. For the l- and w- sheets they are the builder's raw frames from the same save, hour and view.
  - Before and after are separate runs, so the town behind the book differs. A black game view is the indoor follow fade, not a bug.

**Scripts:**
- tests/critic.js (probe and shots)
- tests/blackprobe.js
- tests/run-critic.sh (every test and smoke)
- tests/sheet-final.py
