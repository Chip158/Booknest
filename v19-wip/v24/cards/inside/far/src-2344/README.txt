How this card is built (for whoever changes it next)
- Edit src/1-kit.js ... 8-when.js. src/mk.sh puts them together (far/new.js) and checks them. src/try.sh DIR makes a joined build with the newest version for me alone. src/promote.sh makes it the version everybody builds with (far/inside.js).
- Tests: t/open.sh opens a page, t/f1.js loads the newest files into the running page, t/nat.sh plays a visit that nobody has prepared.
