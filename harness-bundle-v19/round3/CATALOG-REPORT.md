# Round 3, Job C: pictures and hints in the book (menus-15 and the FEEL-3 leftovers)

File: /tmp/r3/c/index.html. It is built by /tmp/r3/c/build.py from before.html (base3) plus /tmp/r3/c/src/fmb.js.

## What was built and where
There is one block, `// ==== FEEL-3B (round 3): ... ====` to `// ==== FEEL-3B END ====`. It is 188 lines and sits directly after `// ==== FEEL-3 END ====`.
- Prefix `fmb`. The state object is `FMB`, and the tables are `FMBSH`, `FMBF`, `FMBK`, `FMBSEA` and `FMBGZ`.
- **No line outside the block was changed.** `diff before.html index.html` shows only the inserted block.
- Every hook is a wrapper that calls the previous version inside try/catch. The wrapped functions are `catPage`, `fnOpen`, `natCardClose`, `shRender`, `toast` and `thPrefetch`.
- It adds two pushes to tables that already exist: one rule on FEEL-3's `FMW` display-word list, and `LEDN.div`.
- Timers: `GOV.every('fmb')` and `GOV.every('fmbScan')` run every frame only while they have work. `GOV.every('fmbBoot')` runs at 0.2 Hz.
- Your Look, outfits, characters and faces, `#resetBtn`, `#freshBtn` and `#b28fr` were not touched.
- It adds no save fields, no materials, meshes or lights, and no network use.

### 1. Catalog pictures
**What was there before.** The catalog already showed 128 px renders from the old `THB` atlas, with hard grey (#4a4652) silhouettes and "???".
- The 19 category chips wrapped to 8 rows, so on a 390 px phone the grid started below the fold.
- The boot prefetch also drew all 150 things into 10 atlas pages of 1 MB each, which stayed in memory.

**The new pictures.**
- **Drawing:** each thing is drawn from its real model (`catTpl`) into the existing shared target `THB.rt`, using the existing `THB.mb` and `THB.md` MeshBasic materials, so there are 0 new programs.
- **Camera:** an orthographic camera fitted to the item's box, with a per-kind view:
  - rugs and floors from above (53°);
  - wall things, wallpaper and records almost from the front;
  - everything else at 24° from the front-right.
- **Light:** soft warm vertex light; emissive parts glow.
- **Size:** each picture is drawn at 512 px and kept at 256 px, which gives 2× anti-aliasing and stays sharp on 3× phones at 84 css px.
- **Read-back:** async, through a WebGL2 pixel buffer and a fence. WebGL1 falls back to a synchronous read.
- **Finish (2D):**
  - Found things get a soft ground shadow, a soft drop shadow and a thin warm-ink line. They sit on a warm paper plate.
  - Unknown things get a warm taupe silhouette with a soft edge.
- **Storage:** each picture is kept as a small webp file (median 7.5 KB) and shown with `<img>`.
- **Lazy:** an IntersectionObserver on the book's scroller (160 px margin) asks for pictures; the first visible cell is drawn first. At most one picture is landed and one drawn per frame, through GOV.
- **Freed when the book closes** (an observer on `#panel`'s class): every file is revoked, and the read-back buffer, the pixel buffer and the scratch canvases are dropped. When the book opens again, the cells ask again.
- **Scratch canvases** are also dropped whenever the queue runs empty.
- **The boot prefetch** (`thPrefetch` wrapper) no longer draws the 150 catalog things into the old atlas. With a two-week save the atlas now holds 4 pages instead of 12 or 13, about 9 MB less. Pockets, storage, wishlist and nearby-shop thumbnails stay as they were.
- **Category chips** are one horizontally scrolling row of 44 px chips with a fade at the edge. The active chip is kept in view.
- **Owned things** get a teal ✓ badge.
- **The shop card picture** now uses the same renderer, so a thing looks the same on the card and in the book.

### 2. Unknown things: soft silhouettes and one plain hint
**Catalog.** Each silhouette gets a short line such as "at Evergreen Home" or "at the market · fall". Tapping it gives the sentence:
> Not found yet. Look on the shelves at Evergreen Home & Hearth or Second Story Thrift. Shelves change every day.

- **The hints are exact, not guessed.** The block reads the game's own daily shelves (`stockFor`) for every shop over the coming 365 days. That is 6,205 look-ups and about 130 to 220 ms of work in total, done once a session.
  - It runs in 1.5 ms slices starting 25 s after boot, or in 3 ms slices while the book is open.
  - Stock that was not already cached is dropped again, so `SHOP.mem` does not grow (0 → 0 keys).
- **Months** are named only for things that really have a season.
- **Special cases:**
  - Library-only things say "the library, now and then".
  - The catalog bell says "a prize, not sold" ("a thank-you for finding everything else in the catalog").
  - Cozy-card specials add "It is the October prize on your cozy stamp card".
  - Rare things (fewer than 12 shelf-days a year) add "and this one is rare".
- No hint names its thing.

**Field Notes.** The 46 "?" boxes are now soft silhouette stickers: the entry's glyph in warm taupe on a dashed paper circle.
- Each has a hand-written hint that matches the game's rules (`natPool`, `critPool`, `fishPick`, `crabPull`, `crowGift`). Examples:
  - "on the beach, but rare"
  - "by Cedar Lake after fall rain"
  - "off the pier, July to November"
  - "the crab pot at the pier end"
  - "leave peanuts out for the crows overnight"
- A tip line under the intro says what the soft shapes are.
- The intro and the stickers' text are 12.5 px, and the 0.45 opacity is gone.
- The silhouettes, about 25 small data URLs, are dropped when the sticker book closes.
- All hints: tests/hints-catalog.txt and tests/hints-fn.txt.

### 3. Wording
- **Shop card:** "floors · Gothic Parlor · 0.5×0.5×0.1 m · furniture · 30-160" now reads "a floor for your cabin · Gothic Parlor set".
  - All 19 kinds have a phrase: "a seat for your cabin", "something to wear", "a record to play", "seeds for your garden" and so on.
  - Two sets read "… and … sets", and things over 200 coins add "· a rare one".
- **Gazette:** the toast is now "📰 the Gazette came, with 20 coins inside". The Today card uses the same words with its collect button, and the ledger line is "the Gazette came 📰". "Neighbor Dividend" no longer appears anywhere on the page.

## Checks (tests in /tmp/r3/c/tests, outputs out-*.txt). All PASS.
**test-pictures** (390x844, two-week save, two of three things marked as seen):
- 150 of 150 cells pictured in 19 categories: 50 silhouettes and 0 "???".
- Lazy: on the clothing page before scrolling, 6 of 14 pictures were made; after scrolling, 14 of 14.
- **Time per picture** (SwiftShader, so a real GPU is faster):
  - Main-thread work: the render plus issuing the read-back has a median of 0.6 ms (max 16.7). Landing (flip, compose, encode call) has a median of 1.3 ms (max 7). The total median is 1.9 ms.
  - From asking to the picture on screen: a median of 337 ms (max 449). That is a few frames at SwiftShader's frame rate. One picture lands per frame at most, so there is no burst.
- **Memory:**
  - All 150 picture files take 1,111 KB (median 7.5 KB, max 14.5 KB).
  - While drawing: 2.5 MB of scratch (1 MB read-back view, 1 MB 512 px canvas, two 256 px canvases), freed as soon as the queue is empty. The GPU read-back buffer (1 MB) is kept only while the book is open.
  - The old 128 px atlas gets nothing from the catalog. Before, the catalog alone filled 10 pages (about 10 MB) and kept them.
- **Programs:** 67 → 67, and 67 again after closing and reopening the book.
- **Geometries:** 215 picture geometries made and 215 disposed (224/224 after a close and open). The block makes no texture, material or light.
- **Book closed:** 0 files, 0 bytes, read-back buffer and scratch freed, 0 images holding a file. Opened again: 9 of 9 visible pictures back.

**test-hints:**
- All 150 things have a short hint (longest 28 characters, two lines) and a sentence, and none names its thing.
- The year scan leaves `SHOP.mem` as it was.
- Against an independent re-run of `stockFor` over the same 365 days:
  - every shop a hint names really shelves the thing (0 wrong);
  - no shop that shelves it is left out (0);
  - the named months are the only months it is shelved (0 wrong);
  - the one "no shop" thing (the bell) is never shelved.
- Field Notes: 46 of 46 have a hint, and none names its entry.
- On a fresh save: 46 silhouettes drawn and 0 bare "?". After 4 finds: 4 stickers and 42 silhouettes. Closing the sticker book drops its silhouettes.

**test-words:**
- The Herringbone Floor card reads exactly "a floor for your cabin · Gothic Parlor set".
- None of the 19 kinds shows a size or a price band.
- The Today card, the toast ("📰 the Gazette came, with 20 coins inside") and the ledger are as described above. "Neighbor Dividend" is gone from the page.
- The shop card shows the new picture.
- The first run of the toast line failed: the Gazette toast was queued behind catalog-milestone toasts, and the test waited only 10 s. With a 30 s wait it passes.

**test-access** at 390x844, 844x390 and 1280x760, on the catalog (6 kinds, plus the info line after tapping a silhouette), the sticker book (fresh and with finds), the Today card, the shop card line and the toast:
- Every text is at least 4.5:1: 467 or 468 elements checked, 0 below.
- Every button in the catalog and the sticker book is at least 44x44: 0 smaller.
- Every text in the cells, the sticker book and the shop card line is at least 12.5 px: 339 checked, 0 smaller. The card line had been 12 px; I fixed it.

**Saves** (test-saves): save60, save14 and save-v18 all load with no page errors and no hook errors. Every top-level key is kept and nothing is lost:
- save60: diary 160 → 160, bonds 13 → 17.
- save14: diary 73 → 90, mail 1 → 3.
- save-v18: diary 58 → 68, mail 0 → 2.

**Smoke** at 390x844 at 9, 15, 21 and 1 on the final file: `errs []` at every hour.

**Budgets:**
- 0 new programs and 0 new materials, textures, lights or meshes kept in the scene.
- Draws: generating a picture adds 1 to 3 offscreen draws, in that frame only, into the shared target. The game view's draws do not change.
- Save size: +0 (no new fields).
- Picture memory: about 1.1 MB for the whole catalog plus 2.5 MB of short-lived scratch, against about 10 MB of atlas pages before.

## Pictures (/tmp/r3/c/shots, before | after, same save and hour; raw frames in shots/raw)
- **390x844:**
  - p-sil (catalog on a fresh save, all unknown)
  - p-cat-seat, p-cat-lite, p-cat-rug, p-cat-wall, p-cat-clo, p-cat-toy (catalog with finds)
  - p-fn (Field Notes, nothing found) and p-fn2 (8 finds)
  - p-shop (shop card), p-today (Today card), p-toast (Gazette toast)
- **844x390:** l-sil, l-fn, l-cat-seat, l-cat-lite, l-cat-wall.
- **1280x760:** w-sil, w-fn, w-cat-seat, w-cat-lite, w-cat-wall.
- Before and after are separate runs, so the town behind the book differs. In l-sil the walker happens to be indoors and the pill is hidden; that is game state, not this block.
- Scripts: tests/shots.js, tests/sheet.py, tests/run-final.sh.

## Not done, or not sure
- **Map unknowns** (the "?" circles) were left as they are. Only Mocha discovers secret places, so a "where to look" hint for the player would mislead. FEEL-3's card already says "Somewhere he hasn't found yet".
- **First-open wait on a slow device:** a picture appears a few frames after its cell scrolls into view; a soft pulsing dot shows meanwhile (still under calm motion). In SwiftShader a page of 9 to 14 cells fills in 2 to 7 s. On a phone GPU it should be well under a second, but I could not measure that here.
- **Early hints:** the year scan starts 25 s after boot (or when the book opens). If the catalog is opened in the first seconds, the silhouettes show "…" for about 1 to 2 s on a phone (5 to 7 s in SwiftShader) before the hints fill in.
- **Field Notes silhouettes** come from emoji glyphs, so they depend on the device's emoji font. The seven fish share one shape and the sea glass is a small diamond. The hints tell them apart.
- **Hint scope:** the catalog hints cover shop shelves for the coming 365 days from the day the scan starts. Gifts from Mocha and the order desk are not mentioned.
- **WebGL1** uses a synchronous read-back (one 512x512 readPixels per picture), which may stall a frame on very old phones. It is not tested here, because SwiftShader is WebGL2.
- **Old atlas pages:** the 4 or so pages THB still holds for pockets and shops are not freed when the book closes. That is pre-existing behaviour, left alone.

## Critic pass (round 3; details in CRITIC.md)
**Fixes.** All of them are inside `// ==== FEEL-3B ====` … `// ==== FEEL-3B END ====` (src/fmb.js, rebuilt with build.py). The diff against before.html is still the one inserted block. The builder's version is kept as src/fmb.builder.js, and builder-final.html is untouched.
- **Tap text near the cell.** Tapping a catalog cell now opens its text in a soft card right under the tapped row. Before, the sentence went to the line below the whole grid, which is off screen on a phone, so a tap seemed to do nothing.
- **Early placeholder.** The short line is now "still to find" instead of "…", with a kinder sentence while the shelf scan runs.
- **Field Notes lines.** They vary more and are still true to the rules. Some carry new facts: the sand dollar also comes up in the crab pot, rain helps coho, Chinook come in summer and midwinter, and the 4 crow gifts have different phrasings.
- **Field Notes shapes.** Sea glass gets drawn pebble shapes instead of a tiny diamond. The fish, crabs and otter each have their own build and size.
- **Framing.** Wall art, wallpaper and records are framed to sit inside the round plate.
- **Marker.** The block now opens with the exact `// ==== FEEL-3B ====` line.

**Results on the final file:**
- **Builder tests:** every one passes again (pictures, hints, words, access at all 3 sizes, 3 saves).
- **Smoke** at 9, 15, 21 and 1: `errs []`.
- **Fast scroll** through all 19 categories: no hitch above idle and 0 blank cells.
- **Programs:** 67 → 67 → 67 across closing and reopening the book.
- **Freed on close:** 0 bytes.

**Final sheets:** shots/final-*.png.
- **Still weak:**
  - The record silhouettes all look alike.
  - Field Notes shapes still depend on the device's emoji font (except sea glass).
  - Green and brown sea glass still share a line.
- **Not tested:** the WebGL1 read-back path.
