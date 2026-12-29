How this card is built (for whoever changes it next)
- 0-page.js goes into the page: three appointments (star, claw, hic), their place in HAP.SEQ, what is kept (S.x24.nx: s star, c smallest ghost, h books). Everything else is the second file.
- src/1-kit.js (stage, Mocha's body and eyes, the guy, one lamp, touch, thumb), 2-star.js, 3-claw.js, 4-hic.js, 5-after.js (what stays and the days after). src/mk.sh puts them together (far/new.js) and makes all.js for a running page; src/try.sh DIR = joined build with far/new.js only for me; src/promote.sh = the version everybody builds with (far/next.js, the one before beside it).
- Tests in t/: open.js opens a page, ld.js loads all.js into it, ps.js star, pc.js claw, ph.js hiccups, nat.js a visit nobody has prepared (saves x12 January, xap April: the first eleven are over), lv2.js he leaves in the middle, aft.js and kid.js the days after.
- S.x24.nx: s=[day, direction, height, 1 thrown back | 2 on his window sill for one night | 3 taken up again], c=[day, how often], h=[day, how it ended, how often, 1 one book is outside].
- Words in a second file: every name of another card needs window. in front.
- IDEAS.md: the twelve ideas, why nine were killed, and "Somebody" written down whole.

08:20 UTC: the grey shape on his sheet was his own halo (mGlow) in the wrong place; 1-kit.js (moX) puts it behind him in the moment it is drawn. His light is his own, nothing else is changed on him.
In "Pick a friend" he has nothing before his eyes (glasses are not shown there), in the library he keeps them.
Measured on the test machine (no phone): draws 81 at rest in the street, star 89 to 118, box 111 to 118, hiccups 122 in the street and 49 to 57 in the library; programs 82 (83 once).
