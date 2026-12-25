p='/tmp/claude-0/s/506499491324/scratchpad/v23/build/sound/RESULT.md';s=open(p,encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
one("@@TESTS@@","""- Joined game with every card (rooms and air final, the others from `start`): nine starts, Dec 28, Dec 31 23:58, Jan 6 rain, Jan 12, Oct 20, Apr 20, Jul 20 new game, B12 save, Dec 30 new game: 0 errors, 77 to 82 programs.
- The week by the clock (Jan 4 to 17): every evening tonight, shop, host, people right; seven arrivals by touch on "Take me there" looked at (`w/pic/go.jpg`).
- By real touch from the fogged window: bag, map, Open Mic, "Sing something", he sings. The quiz question itself did not come up in my runs (test machine too slow); the code of it is untouched.
- No draw, triangle, program or save field added. Page +17 KB raw over the start files.""")
one("- Mocha's own chance is lower than I wanted while corner's \"being the lamp\" is running (70 % of his choices).","- Mocha comes by himself in 3 to 12 % of his decisions, less in rain, and nearly never when he has promised a visit. The lamp must bring him.")
one("- Krampus's card lay over the quiz in my run (`lamp` 6).","- Krampus's card and the Today card open over the evening just as he arrives (`lamp` 6, `join` 6).\n- By my mistake `v22/join/tools/rt/sheet.py` was empty for about a minute (14:53). Restored, checksum equal to two other copies.")
one("three spots in `fmGround`.","three spots in `fmGround`. By the map out of a hug: the hug ends (`fmTele`).")
open(p,'w',encoding='utf8').write(s)
