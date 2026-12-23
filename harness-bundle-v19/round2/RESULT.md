# v19 round 2: LIFE-3 and FEEL-3 (second machine)

Both files start from `ghost-town/index.html` of fa24af7, and each was built on its own copy. They are NOT merged into each other.

| File | Track | Block |
|---|---|---|
| `life3.html` | LIFE-3 rooms, items 1, 3, 4, 5 (item 2 is built elsewhere) | `rm` block after `Q19 BLOCK END`, plus one inline recipe block next to `RS` |
| `feel3.html` | FEEL-3 items 1-7, F2, and its share of F15 | `// ==== FEEL-3 (v20)` ... `FEEL-3 END`, after `INT19-END`, prefix `fm` |

Each track had one builder and then a fresh critic who played it, looked at the pictures at full size and fixed what they found.

## Write-ups
- Full reports: `LIFE3-REPORT.md` and `LIFE3-CRITIC.md`, `FEEL3-REPORT.md` and `FEEL3-CRITIC.md`.
- Tests: `tests/life3/` and `tests/feel3/`. The two-week save is `tests/feel3/save14.json`, with the player's name and hometown made up.
- Before/after sheets: `sheets/life3/` (day and night, 13 rooms plus home and cabin, and the window in 4 weathers) and `sheets/feel3/` (before | builder | critic, at 390x844, 844x390 and 1280x760).
- `wip/` holds old checkpoints only and can be ignored.

## Checks run on both final files
- Smoke at 9, 15, 21 and 1 on 390x844: `errs []` every time.
- `save60.json` and the v18 save (f48c589) load with no errors and nothing lost.
- 0 new shader programs.

## LIFE-3: Accept lines
- **Trim on hidden walls:** 0 (was 20 of 20 views on the bookstore's right wall).
- **Glows outside the room at 19:00:** the starter home has 0. **Wendell's still has 3 and FAILS, as before; this is item 2, built elsewhere.**
- **Bedroom window at 13 clear, 18 rain, 21 snow, 23 clear:** four clearly different pictures. The floor light patch is visible in 4 of 4.
- **Red clipping at 13:00:** grocery 1.1% (was 22.5%), pet shop 3.7% (was 25.9%).
- **Bare walls:** none over 2.5 units in the 13 named rooms. The empty starter home, which is not in the list, still has 5.5 units, as before.
- **Budgets:**
  - Room draws: worst median 73 (pet shop), limit 80.
  - Shader programs: +0.
  - Texture: +0.05 MB.
  - Window redraw: at most 0.2 ms.
  - layoutLint: clean.
- **The critic fixed:**
  - Rust walls in all 8 dressed rooms; each now has its own upper colour.
  - Hanging lamps that read as switched off; they now use a lit material that is not dimmed, prewarmed as `rm.lit`.
  - A basket hiding the pet-shop cat.
  - The record disc from the shop roof showing inside the shop.
  - Side-wall sconce halos that did not hide with their wall.
  - The home lamp, now in `p.pend`.
- **Still weak:**
  - The record shop is dark by day.
  - The honey floors are a strong orange.
  - The cabin fire is small in its firebox.
  - The bedroom window is small on its wall.

## FEEL-3: Accept lines
- **Map:**
  - Every known place is named: 32 of 32 on day one, 37 of 37 on the two-week save.
  - 0 labels overlap and 0 are cut, also with secrets hidden.
  - A tap on empty ground moves him 0 units.
  - "Take me there" lands at most 4.0 units from the right door (limit 6), never in water or a wall.
  - Checked at all three sizes.
  - The F2 chips fit one row at 390 and don't cover the map.
- **Contrast:** 0 of 1110 text elements below 4.5:1.
- **Moving Day:**
  - paint, customize, done goes to step 3.
  - "Show me": he now really reaches the spot; all 3 boxes are clear after 2.4-2.8 s and still clear at 5 s.
- **The six questions:** each gets its own answer 5 of 5. The suggestions were true 12 of 12.
- **Text search on the two-week save:** no "1 chats", "1 texts", "-> home", "kept 0" or 24-hour times.
- **Book:**
  - All tabs, sub-pages, month tabs, search, stars and "restore a day" work with real taps.
  - One "restore a day" line at 1280 failed once and passed 30 of 30 on rerun.
- **Settings:**
  - Five groups with a single Battery saver row.
  - Text size and calm motion checked at "biggest".
  - Decorate's "put it all back" asks once, and a real restore was checked.
- **Budgets:** 0 programs, 0 textures and meshes, draws 125 → 125, map redraw at most 0.2 ms.
- **Edits outside the block:** only the ones the spec names, which are the line-9 colour tokens, `MD.next=3` in `mdClick`, and `!YL.on&&!popBusy()` in the auto-open.
  - New save field `S.you.pv`: at most 12 entries, about 68 B, filled by `fmFix`.
  - `#resetBtn`, `#freshBtn` and `#b28fr` are untouched.
- **Not done:**
  - Moving Day step memory, which is on the built-elsewhere list.
  - `#resetBtn` is 34 px tall; left as asked.
  - Shop card wording, the dividend toast and the Field Notes silhouettes.
- **Still weak:**
  - The porch roof fills the top of the "Show me" view. Fading it would be 3D look work.
  - At 844x390 a porch post half-hides box 3, though it still passes.

## Notes for merging
- Both files keep every existing line apart from the named edits. The blocks sit at different insertion points, so a 3-way merge against fa24af7 should be clean. A trial merge3.py of base + life3 + feel3 gave 0 conflicts, and the merged file smoked `errs []` at 15:00 (not committed; the main session does the real merge).
- The two tracks were not merged here.
- LIFE has test hooks: `life3()` and `life3.haloFlip()`.

Nothing was published, and branch `ghost-town` was not touched.
