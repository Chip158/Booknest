# v21 audit: PLAY, FEEL AND WONDER

Played on the test copy (`m7/test`, same as v20b) at 390x844 with real touches: a new game from 9:12 AM, Dec 22 (about half an hour) and the two-week save from 6:36 PM the same day (about 25 minutes). Pictures in `v21/pics-play/` (P = that folder; `s-*.png` are contact sheets, read left to right).

**What this test cannot judge:** the machine draws in software (slow, jagged edges at pixel ratio 1), so I say nothing about frame rate or jaggies. I did not hear anything; I only logged which sound cues were fired. Claude's mind was off (it is off in the test copy, and off by default in every new game: `mind:false`, line 2312), so all talk below is the built-in brain. To save time I sometimes placed the walker by script; where that could colour a finding I say so. `m7/test/index.html` line numbers are given as L1234.

## The short verdict
The writing in the diary and the idea of Mocha are lovely. The rest of the game does not live up to them. Three things break the spell every few minutes: **the talk** (townsfolk recite database fields, Mocha answers "i had a rough day" with "that's so interesting"), **the arrivals** ("Take me there" drops you inside a table or with your back to the thing you came for), and **the verbs** (you may sit, enter, shop, talk; the wheel, the arcade machines and the cinema are scenery, and the paid jobs are brown screens with rectangles).

## What do I do for ten minutes, a week, a month?
- **Ten minutes:** watch him walk to the grocery, get a job advert I did not ask for, find that he has no phone, teleport about, buy a pie I cannot eat, give it to him and get one heart. In the evening save he did ONE thing ("making cold-brew tea on the moving box") from 6:36 to 6:53, most of it behind fog.
- **A week:** one gift per person, three paid shifts (8, 14 or 20 coins each), ten fish and 8 to 14 finds a day. All four shift games are seen on day one; 19 shopkeepers share them.
- **A month:** save. The loft costs 600 and the game itself tells me "about 43 shifts at 14 each, roughly 15 days" (P/s-w11.png). All five cabin upgrades cost 6,700 coins, about 160 days at three 14-coin shifts a day. There is no story, person or friendship that opens because of what I did.

## Moments that made me smile (keep and build on these)
1. He sees my purchase: "ooh, you went shopping! marionberry pie? good pick" (P/s-n22.png, 2nd).
2. Walking in on Mocha and Wendell flipping a pancake; tap him and he turns round with the pan (P/s-w21.png, P/w22-0.png).
3. Sitting on his step: "Nothing in particular happens, and it is lovely." (P/n23-0.png)
4. He draws back on the fogged glass, a ghost and a fish (P/s-n5.png). Right idea, wrong moment, see 6.
5. "is it true kansas city is called the city of fountains?" (P/s-w18.png)
6. "come in, come in! it's open" (P/s-n25.png). The parcel from Mom & Dad, "do not open until Christmas!" (P/s-g.png).
7. The town from high up on a wet winter night (P/s-w15.png, 1st).
8. The diary. "Me. I do." "One present is mostly tape now."

---

# THE TEN CHANGES THAT WOULD MAKE THE BIGGEST DIFFERENCE

### 1. Townsfolk speak their own words, not their data sheet  (matters 5, work M)
**See:** "About you…" on Captain Barnaby: *"i'm the retired tugboat captain (tells sea stories; never ferries or sings). my usual: sea stories on the promenade bench. i love sea stories and herring."* I dumped all of them: all 19 shopkeepers say "i'm the keeper (coffee and tea)", "i'm the keeper (history and how to find things out)"; Reed: "i'm the fishes off the pier"; Honey: "i'm beekeeper (Willa's housemate)"; **Dale and Birch: "my usual: waits on B38 blueprints"**, an internal work code. "What's new?" to the sea-story man: "oh, you know. right now: telling sea stories." He never tells one. The chips stay the same after every answer and the topic chip is an encyclopedia fact. P/s-n20.png.
**Should be:** no role text ever printed. Per person: a first hello, 3 "about me" steps (stranger, neighbour, friend), 6 small daily lines, 4 weather/season lines, 3 about Mocha, 2 about another neighbour, 1 running story in 5 parts (Barnaby's storm, bigger every time; Gus against the one big salmon; Chip against BOB). About 25 short lines x 38 people. After a chip is used it is replaced by a follow-up ("what was the storm called?"). Facts only from Rosalind and only as her habit.
**Code:** `npcReply` L13304 (cases about, new, topic, rec, pal), `BIBLE` L749 to 763 (Dale/Birch L763), `npcChips` L13258, `CAST[].role`.

### 2. Mocha really answers you  (matters 5, work M)
**See:** in person, "i had a rough day" gives **"that's so interesting"** (P/n28-2.png). By text in the two-week save, "hey, i had a rough day today" gives **"hi!! i'm mocha 👻 what's your name?"** (P/w1-1.png), although he had just called me Sam. Two questions 20 minutes apart both got "that's a big question for a small ghost". Tried on the built-in brain: "my dog is sick" -> "mhm! tell me more"; "i love you" -> "ooh, you. i'll keep an eye out"; "want to be friends?" -> "hehe, you're funny"; "what is your dream?" -> "Your Cabin Lot? ooh, maybe i'll float over there"; "who is wendell?" -> "i like Wendell's House! i'll see how i feel".
**Should be:** one name (use `S.you.name`, never ask again). A feelings layer before anything else: sad, tired, sick, scared, lonely, proud, bored, thanks, sorry, love, miss, joke, plans, "come here", "who is X", "what did you do today" (read from his diary), each with 6 or more lines and a body reaction (comes closer, leans, sits down next to you, brings tea). Never repeat a line within a day; when he truly does not understand, he says so in a ghost way and asks one real question. If Claude is available, he asks once, in character, on the first evening ("can i think harder about what you say?"), instead of a hidden setting.
**Code:** `localReply` L11967, `txGeneral` L~6295 to 6318, `txLocalReply` L6319, `ubPlace`, `youName` L13131 against `S.mem.userName`, `mind:false` L2312.

### 3. Every arrival is a picture  (matters 5, work M)
**See:** "Take me there" to the market puts me **waist-deep inside the produce table**, by day (P/s-n11.png) and by night (P/t-market.png); leaving the shop puts me back in the table (P/s-n18.png). For the other sights I keep whatever direction I faced: at the Needle no needle, at the troll no troll but a **flat bright blue rectangle** at my feet, at the wheel only water, at the conservatory and lighthouse bare snow, at the ferry I stand inside a see-through building (P/s-t.png, ten places, called through the same function as the button; the market and Mocha with the real button). "Go to Mocha" dropped me inside a fir tree (P/s-n10.png).
**Should be:** each place owns an arrival spot: where you stand, where you look, camera height and distance, checked free of props. Landmark in the upper two thirds, you in the lower third, name card for 2 s, one sound of the place (gulls and shouts, wheel creak, foghorn). A short walk-in of three steps instead of a cut. Mocha: arrive 4 units in front of him, on open ground, facing him; he turns and waves.
**Code:** `fmGoPlace` L22468, `fmGoMocha` L22473, `mapDoorstep` L11487, `market` L4564 (tables stand on the doorstep), `troll` L4599 (creek plane 10x60, plain #4f8fb0).

### 4. Do things WITH Mocha  (matters 5, work L)
**See:** "Wanna hang out sometime?" -> "maybe! no promises, i'm a busy ghost" / "hmm! i'll think about it", and nothing visible happens. There is no walk together, no sitting down together that he answers, no shared cocoa, no wheel ride. The two of us never do one thing in an hour, except talk side by side.
**Should be:** six shared things he can say yes to, right now or at a time ("seven, at the wheel?"): walk with me (he floats beside you and points things out), sit together, share food, ride the wheel, watch a film, throw snowballs. He still decides (mood, tiredness, other plans), but a no comes with a counter-offer. It ends in a photo of the two of you and a diary page about it.
**Code:** `mochaReply('hang')` L13395 (`S.mem.hangAsk`, `userBias`), `mochaChips` L13264.

### 5. Turn the big toys on  (matters 5, work L)
**See:** all things I can do in the world: sit, enter, shop, talk, knock, fish, fire, telescope, jar, decorate. In the arcade, four glowing cabinets; the only button is "Shop" (P/g-arcade-c.png). In the cinema, seats, no film in sight, "Go outside" (P/g-cinema-b.png). At the wheel: "Talk to Reed" (P/s-g.png). In the café you can shop for a table but not drink a coffee at one.
**Should be:** wheel: board a gondola, 60 seconds, the town turns below you, stops at the top for a photo. Arcade: two real little games on a cabinet with Chip's BOB scores. Cinema: buy popcorn, sit, a 40-second silent shadow film in paper cut-outs, Monty cries. Café: order at the counter, the cup is in your hand, steam, warm hands, two gulps. Ferry: stand at the rail there and back.
**Code:** prompt list `flPrompt` L20858 / `popPrompt` L13519 (add actions), shop interiors `LAYOUTS` L~4190 on.

### 6. The fogged window: a gift, not a curtain  (matters 5, work S)
**See:** whenever it is wet from October to March and you watch him indoors, the **whole upper half of the screen turns to grey soup**, about ten seconds after you enter, and stays. It happened in the first minute of a new game under the welcome card (P/s-open.png), in the grocery with "**his window** fogged up" (P/s-n4.png), and for all the minutes I watched him at home in the evening (P/s-w12.png). In rainy Seattle that is most of the winter. It hides the room, takes away drag-to-look, and there is no way to wipe it.
**Should be:** only in his house, only once a day at most, not in the first two days, never while a card or the talk box is open. A strip of real window in the scene, or fog that creeps in from the edges to 25 % of the screen, stays 60 to 90 s, clears with a palm swipe (squeak). He looks up at your drawing before he answers. First time: he taps on the glass from his side.
**Code:** `wdFWant` L23181 (the test), `wdFDens` L23094 (.15 to .81 thick), `wdFTick` L23182, tag `wdFTell` L23200.

### 7. Jobs that take place in the shop  (matters 4, work L)
**See:** a shift is a dark brown full screen with an emoji cup, a ring and a trapezium (P/s-n33.png), flat boxes for books, three coloured squares for wrapping paper, and the **customer's sentence cut off at both sides** (P/n34-3.png). One game for 5 to 6 different shops: Gus the fishmonger, Willa the witch, Kip's bikes, Chip's arcade and the pet shop all drop **apples** into a crate; the station master and the cinema sort books. By the code a finished shift with score 0 still gets a star and pay (`tier` returns 1 at least), so doing it well hardly matters.
**Should be:** stay in the room. Camera moves to the counter, your guy puts the apron on, neighbours come in one after the other with a wish in a bubble, you tap real things on the counter. Gus: catch the thrown salmon (the famous throw) and wrap it. Café: pour, draw a leaf. Books: put the book where the gap is. 60 to 90 s, three customers, one of them sometimes Mocha. Stars change the pay and the goodbye line.
**Code:** `MGAMES`, `mgLatte/mgShelf/mgStack/mgWrap`, `mgEl` L18258 to 18315, `SHG` map, `shiftDo` L18253.

### 8. A first quarter of an hour that is directed  (matters 5, work M)
**See:** an almost empty, dark room; he says hi; a card covers half the screen while he walks out behind it; the card says **"Text him any time"** but he has no phone and the text screen says so (P/s-n22.png, 1st). Twenty seconds later a **job advert** from a baker I have never met darkens the screen: "welcome to the neighborhood, Jesse! welcome! the morning rush needs someone on coffee. 8 to 20 coins a shift" (P/n1-d.png). Then nothing: no next step, and I was named without being asked. My first line to him ("want to be friends?") had no visible answer in four pictures over ten seconds; my own words sat behind the "walk around" button (P/s-n2.png).
**Should be:** open outside in the light on the two houses, his lamp on, moving box on the step. He carries it in, drops it, sees YOU, comes close. He asks your name (type or skip). You carry the second box in together, he shows his one lamp, you say goodnight or go into town. He asks for one small thing ("could you find me something soft?"), which leads to the market, your first buy, the first hand-over. The job note comes the next day, by Jot, on foot.
**Code:** card L19091, `q12Welcome` L19667 (20 s timer), `showUserMsg` L11966, new-game spot.

### 9. Giving and buying must be felt  (matters 4, work M)
**See:** buying: the button turns into a pink "SOLD · restocks tomorrow", which looks like an error; Gus says nothing on screen, nothing flies into the bag; the note "Marionberry Pie -> your pockets" comes after you leave (P/s-n15.png, s-n16.png). In the pockets the pie cannot be tapped: no eat, no look (P/n17-1.png). Giving: no pie is seen in anyone's hands; a heart; and Mocha says of a **marionberry** pie: "oh! it's very... **apple**. thank you!" (P/n30-2.png).
**Should be:** buy: the thing hops from the shelf into a paper bag, coins ring one by one, the keeper's own line (they exist: "built to outlast us both. good pick.") in a bubble, "eat it now / keep it / it's for Mocha". Give: you hold it out, he floats up, takes it in both hands, sniffs, reacts with his whole body, eats it (crumbs) or puts it on his shelf, where it stays. Food can be eaten on any bench, halved with whoever sits there.
**Code:** `buySlot` L15222 (`said` is returned but not shown in the test), pockets tab, `giveTo` L12575, the "liked less" line L12591 uses the colour name `vn`.

### 10. Fishing with a rod  (matters 4, work M)
**See:** no rod in his hands, no line, no splash, no fish. A red dot sits **on his head**, three grey shadows "swim" over the wall of the arcade, because the "fish here" chip works although the camera looks at a building (P/s-n38.png). The catch is an emoji in a card. The chip hangs under the status pill at the top, far from the thumb, while every other action is bottom right (P/s-n37.png). (I gave myself the rod, stood on the arcade pier by script and forced the bite; the chip, the camera rule and the drawing are the game's own.)
**Should be:** press, the camera turns to the water, rod out, cast in an arc, bobber in the 3D water with rings. Shadows in the water. Bite: bobber dips, short buzz, the ring closes on the bobber. Landing: the fish swings up wriggling, he holds it up, weight and name, Reed nods from the pier. Fish models: five silhouettes with colour, not an emoji. If Mocha is near he comes to look.
**Code:** `fishCast` L15938, `fishOv` L15925, `fishEdge` L15929, `fishFrame` L15963, chip `natChipEl` L15994.

---

# THE TEN SMALLEST THINGS THAT FEEL CHEAP
1. **"(over his shoulder)"** is printed in front of what he says, in the bubble AND in the card, even when he faces you (P/s-n28.png, P/w22-0.png). Take the words out, let him turn his head. S. L13391.
2. **Door wreaths float in the open doorway**: the leaf swings, the ring stays in the air, on his, Wendell's and all shop doors (P/n22-1.png, P/s-w3.png, P/s-w20.png). Fix the wreath to the leaf. S. L7061, L5387.
3. **The big button lies:** right beside Mocha, but not facing him, it says "Go outside" (P/s-n24.png, s-n27.png); at the cabin the first offer is "Hearth Jar · drop 10 coins", and I lost ten coins trying to get in (P/s-w4.png). Order: person, then door, then things; anything that costs money asks. S. L20858.
4. **Percent for nothing:** the first step into a shop shouts "catalog: food 50% found! / plants 25% found!" and pays 2 to 3 coins each (P/s-n12.png). Once a day, in the book, quietly. S. L15117.
5. **String lights are flat octagons** the size of a head up close, in rows in the air, some straight across the lens (P/s-w20.png, P/w17-0.png). Round, small (.09), on a wire, faded within 3 units of the lens. S/M.
6. **He speaks in slices:** "the other day, i found somewhere new: Glass ›" ... "the other day, i think I have a new hobby: ›" (P/s-w13.png). Diary sentences pasted behind "the other day,". Write them as speech, break at commas, bubble up to three lines. S/M. L12431, bubble pages L13445 on.
7. **Cut words at the edge:** "i bet there's more city out p…", "goal: try two things I've nev…", "someone moved into the log…" next to the little ghost button; the rest cannot be read (P/s-n10.png, s-w2.png). Two lines, or a shorter line. S. edge label.
8. **You walk straight through him** (P/n27-0.png). He should squish aside with a small "oop". S.
9. **Photo from behind:** the camera button shoots at once, your back to the lens, no flash, no picture to look at, just "saved to your album (you tab)" (P/s-w23.png). Turn him round, count 3-2-1, show the print for two seconds. S. L11116.
10. **Wrong names and signs of life by emoji:** "Talk to Captain", "i'm Captain", "jesse from kansas city" in small letters (P/s-n20.png); the text screen shows the phone's stock tongue-out ghost instead of his face (P/s-w1.png). S. L13299, `tkName` L13150, #msgs head.

---

# OTHER FLAWS FOUND WHILE PLAYING

| # | What I saw | What it should be | Matters | Work | Code |
|---|---|---|---|---|---|
| 11 | **Market inside: a black beam covers the upper half and my head**; walking up to the fish counter is impossible to see (P/s-n13.png, n14-0.png) | Room camera must drop or fade the front valance/roof; counter in view with Gus behind it | 5 | S | room cam L13584 on, `market` L4564, `LAYOUTS.market` L4202 |
| 12 | **The fish market sells no fish.** "24 things": bread, seeds, pie, pots, each two or three times (P/n14-0.png). Inside: a bare tiled floor, a flat red sheet, eight pastel ovals on a white bar (P/s-n12.png) | Salmon, crab, oysters, smoked fish, flowers, honey, pepper jelly; no doubles on one page; ice, prices on paper flags | 5 | M | `stockFor` L15199, `DISPLAY.market`, L4202 |
| 13 | Decorating is fiddly: dragging from the tray does nothing (P/s-w7.png); two green ticks; the big "done" **throws away the piece you are holding** (P/s-w8.png); room fills a third of the screen, the rest is black; "Nothing here yet" although five wallpapers and floors are in storage (P/s-w9.png); a placed table lands with a "tok" and is a pale slab | Drag from tray straight into the room; done = place it; camera 1.6x closer; thump, dust, wobble; Mocha comments when he next visits; tab "walls & floors" shown when you own some | 4 | M | DECO L16237 to 16560 |
| 14 | First evening in your cabin you own nothing to place (P/w5-2.png) | Three starter pieces in a moving box | 3 | S | `CB`, `DECO`, fresh() |
| 15 | On the winter market the camera collapses into the back of my hood; I never saw the market (P/s-w10.png); garlands of green lumps and lamps cross in front of the lens (P/w17-0.png) | Keep at least 5 units; garlands and lamps above 4.5 units or faded; first entry gets a slow opening shot | 4 | M | boom L20281, WMK L21066 |
| 16 | Streets are empty: at 6:55 PM I listed where all 38 are: nearly everybody stands at a counter, at a stall or at home, a few at fixed spots on the waterfront, **none on the way anywhere**; from above every street is empty (P/s-w15.png) | Two to five people always on foot between places, with umbrellas, bags, a dog; they greet each other and you | 4 | M | `tPlan`/`townTick` L12973 |
| 17 | Nothing in the world answers a touch: `tap()` knows talk, Mocha, Wendell and walk-to only. Trees, lamps, bells, snowmen, puddles, cat, fountain are dead | 20 small answers: shake snow off a tree, ring the shop bell, lamp flickers, puddle plop, snowman's hat hops, gull takes off, chimes. Sound and 300 ms of movement each | 4 | M | `tap` L11547, `tapWorld` L11400 |
| 18 | One activity for 17 minutes in nearly the same pose; in the last minute and a half I timed he said two short lines; camera shows floorboards only (P/s-w12.png) | Every 40 to 90 s a small beat: sips, burns his tongue, looks out, hums, drops a biscuit. Room shot shows a wall, a window, a lamp | 4 | M | act beats L7479 on, room cam |
| 19 | After two weeks his house is still an empty dark room; the diary says he put up a little tree, strung lights over his bed and sat in an armchair (P/s-w3.png) | What he writes is in the room. First bed, lamp and rug within the first three days | 4 | M | nest/homeItems, holiday lines L6413 on |
| 20 | A tall night window stands alone in the middle of his floor when the wall is cut away (P/w3-3.png) | Window goes with its wall | 3 | S | living windows L3645, L19886 |
| 21 | Talk frames him half outside the picture, his bubble covers my face, and the same sentence is in bubble and card (P/s-n28.png, s-n30.png, s-w18.png) | Both faces whole; bubble OR card, not both | 3 | S | `tkShot`, `tkSay` |
| 22 | In the same room, watching him, the bar sends a **text message** (P/w22-3.png) | Within one room you speak | 3 | S | `chatMode` L11988 |
| 23 | Finds are picked up by walking over them: no bend, the thing is about 4 px and never shown, three lines of lecture on top (P/n40-1.png) | He crouches, holds it up for a second, name on a small tag; fact lives in the book | 3 | M | `natGather` L15897, `natGeo` L15875 |
| 24 | Notices lag: "Low Coffee Table -> your storage" a minute after I had placed it (P/w9-2.png; I bought six things at once) | Drop stale notices; group buys into one | 2 | S | notice lane L13445 on |
| 25 | Opening the evening save: Today card on grey fog, "While you were away: made a little drawing" (P/s-w0.png) | Him first, clear picture, he tells you himself; then the card as a small paper you may tap | 4 | S | Today card, `wdFWant` |
| 26 | The hood hides hair and rim from behind; wet or at night the player is a grey egg (P/s-n10.png, s-t.png) | For the character team: coloured hood with a seam and a rim | 3 | S | wardrobe hood |
| 27 | The "Mocha's" sign and house number plate look like interface pills, half cut by the screen; gate lamps are a yellow box and a ball (P/s-n24.png, s-w18.png) | Wooden board, painted letters, real lantern with frame | 3 | S | house gate |
| 28 | Coins: 43 shifts for a loft; the ledger and "catalog milestone +2" lists feel like bookkeeping (P/s-w11.png) | Loft 250 plus two favours (Dale needs planks, Birch needs a drawing); upgrades you see being built over two days | 3 | M | `CABUP` L15415, `SHPAY` L18251 |
| 29 | Map: every place, also the market and the Needle, is the same little house with an emoji; "Cemet…" is cut (P/n9-map.png) | Drawn silhouettes for the eight landmarks | 3 | M | paper map L22455 on |
| 30 | Status "baking cookies" while they flip a pancake (P/s-w21.png); "listening to records" in a room with only a radio (P/s-n23.png) | Words follow the prop | 2 | S | act names |

## Sound cues (from the log, not by ear)
Fired: page, tok, rustle, coin, talk, pop, open/shut, buy, chickadee, strike, catch, pickup. In the log "coin" once fired four times in the same instant (it should be a little run), and page/tok/rustle carry almost all of the interface. Missing from the log during play: any sound for giving a gift, for a photo, for arriving at a landmark, for him taking or eating something. Give those five a voice first.

## Order I would build in
Week one, small and felt at once: 6 (fog), 11 (black beam), 3 (arrivals), cheap list 1 to 4 and 8, 13's "done", 25. Then the words: 1 and 2 (no engine risk, the largest gain per hour). Then 9, 10, 8. Then the long ones: 4, 5, 7.
