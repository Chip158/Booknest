# SAVE SAFETY - result
File: b/save/index.html (it did not exist when I started, so I made it from base/index.html, the same as b/perf and b/sys). 32 diff hunks, 42 old lines replaced, one new block of 181 lines marked V19 SAVE. build.py rebuilds it from base + block.js.

One idea: every save carries S.sv (revision, time, and which device's touches it already contains). Before each write the page looks at what is there. Newer: it takes that in by a reload, or steps aside with one line. Both moved on: the two are joined.

| id | status | before (base) | after |
|---|---|---|---|
| code-2 | fixed | phone 900 coins + gift, then the open computer hides: account 100, 0 items | account stays 900 + gift; phone reopened 900 |
| code-3 | fixed | tab B 777 coins + item, closed: storage back to 100, 0 items | stays 777 + item, also after a reload |
| code-4 | fixed | cut-off save + good copy: new ghost, old text overwritten; one wrong field: dead page | same Mocha, text set aside; 100 fields x 5 kinds of damage all boot and every tab opens |
| code-5 | fixed | photo id on the computer, no picture | picture uploaded and shown |
| code-6 | fixed | 43 photos kept, save stuck at 4321 coins | save written (5555), 37 photos, pinned ones stay |
| code-14 | fixed | diary in 2027, trips refused | dates moved back, trips open |
| menus-2 | fixed | after 'done': step 1, moved 0 | step 3, moved 1 |
| menus-7 | fixed | typed text sent after 2.3 s | stays; only a spoken message goes by itself |
| menus-8 | fixed | two taps, 180 ms: everything gone | eight quick taps: nothing; held button in another place; back within 30 days |

Tests: ./all.sh (about 30 minutes on a busy machine). Every line should say ALL PASS.

Left / not certain
- Moving Day now waits until another open card (such as Today) is closed; the old page stacked the two.
- The account was faked in every test. The real one has not been tried.
- iPhone dictation and swipe typing were imitated with events, not tried on a phone. If his iPhone delivers dictation one word at a time with no dictation event, the message waits for him to press send.
- A save whose birth date itself was made under a wrong clock keeps that date (changing it would cut him off from his older diary pages).
- When two devices were both played offline, lists and coins are joined, but the cabin layout and clothes come from the device he touched last. The other whole copy stays in '-bak'.
- The account is read more often than before (same document, same calls): before each write, when he comes back, and after a minute's pause.
- Photos still sit in database documents, as before. The database holds 100 MB in all.
- The last edit (one line in takeSelfie) came while the suite was running: tabs, turns, conflict, mixed, late, late2 and part of broken ran just before it; the rest and all three smokes ran after it.
