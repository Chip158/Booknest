# CRITIC: job `play` (v21), critic pass, Dec 24

Everything below was done on the running game at 390x844 (then 844x390 and with reduced motion) with real touches where it says so. Scripts and outputs: `tests/crit/` (`repl.js` holds one browser, `q.py` drives it). `landmarks/index.html` was only read: I spliced the PLAY block into a throwaway copy of it to see arrivals and rides on the real landmarks, then deleted that copy.

## Done first, as decided: his plan is his
- `p21Listen` with `G.timer=Math.min(G.timer,2.5)` is gone. Grep of src/b1..b8: no write to G.act, target, mode, timer, route, navFor, ride or sleep, and no startAct, nextThing or finishAct. The only G write left is `G.talk` (his mouth).
- Tested as well (`auto.js`): 398 inputs (106 sentences spoken and as text, "go to", arrivals, rides, giving, eating, photo, all 20 touches, 38 neighbours). Mode, timer, act, target, route, ride, sleep, goal, needs and interests read before and after each: **0 changed**.
- **At once, whatever he is doing:** answer and body start 0.9 to 1.1 s after Enter on this slow machine (0.5 to 0.9 s of it is the game's own pause). If he is outside the picture the camera turns softly to him (a finger ends it, off with reduced motion). He turns to you, leans, drifts closer for 9 s. Up to two small look-ups while he finishes ("almost done here. are you okay?").
- **The offer:** open for 6 minutes, closed once he has come. Weight = his own sociability and how well he knows you, much lower when he is worn out or hungry.

| Coming to you | Result |
|---|---|
| One free choice of his, no words from you | 0 % |
| One free choice, after "i had a rough day" | 58 to 64 % |
| The same, very tired / hungry | 33 to 35 % / 19 to 22 % |
| The same without the `v21care` userBias term | 58 to 60 % |
| Within 6 minutes, you on a bench near him (20 trials) | 75 % (another run: 81 % of 16) |
| Within 6 minutes, you standing (40 trials) | 48 % |
| Same bench, no words (21 trials) | 0 % |
| How soon, when he comes | median about 3.5 min, 80 % within 5 min; 4 of 20 within 2 min |

**Judgement:** he can decline and does. But the pull is his candidate's own weight (`hw` about 17), not userBias: that term is at its clamp and changes nothing measurable. If "only through userBias" is meant literally, `p21Pull` is the one number to lower; at the first value I tried (about 12) he came 31 % of the time. He is also clearly slower than with the timer line. That is the price of the rule.

## Findings
| # | Severity | What was wrong | Now |
|---|---|---|---|
| 1 | critical | Someone writing "i want to die" got "tell me more" or a joke; asleep he answered "raincloud pancakes" | `p21Dis`/`p21Help`: warm plain answer plus a card (someone you trust, 988 call or text, 911, a hotline for violence, findahelpline.com outside the US). Works in person, asleep, by text at once, with his Claude mind on (code path only, not run), and with neighbours. Not quoted in his diary |
| 2 | critical | At the foot of the Needle the button said "Sit": it took the deck bench 41 units up and put you inside the roof, head out | Benches far above you are ignored; rides come before "Sit" |
| 3 | high | Needle ride: up through a brick house, deck camera inside the saucer (white bands), "There's his house!" while showing the cinema | Up outside the shaft, then wheel, streets, his house, mountain; print shows the wheel |
| 4 | high | Ferry ride: an empty sea with a green slab, you not in it; boardable 11 s in 90; at the real dock in `landmarks` its button could never appear | You stand at the rail, the town shrinks and returns. "Wait for the ferry: 48 s" boards you when she is in |
| 5 | high | Sitting down there was no way to speak to him at all; builder's tests typed into a hidden box | "Talk" button while seated and he is near; your own line stays visible above the bar. This was the "chat log hidden" note, and it was in this area |
| 6 | high | Builder's fog pictures showed no fog (the ferry, a dry room); the wipe had never worked by touch | See the checks below |
| 7 | high | "i won't..." and "i got in a fight" were celebrated; "not a good day" was happy; "my dog died" unknown; "guess what" got "so proud" before the news | Typo and filler cleaning; new kinds: loss, hard news, hard on yourself, anger, missing, help, fine, one-word, morning, night, hungry/cold, news |
| 8 | medium | Buying with too few coins: nothing happened, no word | The keeper says how many are missing |
| 9 | medium | Arrivals: you cut off or under the edge, signs cropped, wrong name card (a candle stall at the square), "Go to Mocha" hid him behind you, the closing tap sent you walking | Lens widens for tall places, feet kept in, right card, he stands beside you waving, the tap is swallowed |
| 10 | medium | Voice habits on every line ("gg", "darling", "Cut to: between us") | About one line in three |
| 11 | medium | After a hard sentence he went on about a log bed and the weather | Quiet for 8 s, and while he sits with you |
| 12 | medium | Gift too small to see; he "ate" a cookie jar | About 1.7 times larger, in front of his hands; jars go to the shelf |
| 13 | low | "right now he's the library", "come here" over the phone, "Spent the afternoon", eating in a shop gave no answer, buttons of 40 px | Fixed |
| 14 | low | Notes and job offers could open in the middle of a ride | They wait until it ends |

## The other checks
- **Words:** 106 sentences (the 60 plus 46 of mine): none gets "that's so interesting" or "what's your name". A few still get a vague old-brain line ("i won't make it to the party", "he beat me at chess").
- **Neighbours:** 16 of the 26 short sets have 6 more lines each, story endings included. 684 replies: no brackets or work codes; 9 to 15 repeats within ten questions (was 29). Ten small ones keep short sets.
- **Fog, real swipes:** edge to edge clears; from the clear middle to the rim clears; a short look-around stays; a slow drawn line stays. Cover 26 % (target 25). A stroke that starts on the Mocha pill does not count.
- **Interrupting:** double tap on start, taps during a ride, step off, map during a ride, watch mode, three arrivals in a row, a ride started inside an arrival, reload mid-ride: always on free ground, no errors.
- **Small answers:** 5 of 5 kinds that I got into the picture answered a real touch (tree, lamp, shop bell, mailbox, bike bell); the scripted call answered for 16 of 18. Not touched for real: the rest.
- **Giving:** pie and cookie jar looked at in pictures; the other kinds not.
- **Landscape and reduced motion:** four arrivals, seated talk, help card, Needle, photo looked at.
- **Per frame:** new per-frame code reuses vectors by reading; not profiled.
- **Memory:** JS heap plus buffers after a forced collection, same save:

| | 20 s after the start | later |
|---|---|---|
| base2 | 85.4 + 106.3 MB | 87.1 + 110.0 (65 s, idle) |
| play | 84.8 + 105.3 MB | 89.5 + 109.2 (three rounds of arrivals, rides, gifts, talk) |

  So PLAY does not explain the 290 MB of the joined town. It keeps no canvases; the held gift is freed, prints leave the page (their pictures stay in the game's own album, cap 30).
- **Final run:** node --check ok; smoke 1/9/15/21 errs []; three saves load, lost 0, errs 0; tour 390x844 ALL errs []; programs 83 (base 83); no `__ev`. Outside the PLAY block exactly four lines differ (giftMocha x2, flPrompt, the big-button click), all from splice.py. The saves tool lists `f8q 2>0` (also in base) and in some of my runs one letter fewer in `mbox`; base did not show that in three runs. PLAY never touches `mbox`, and he does check his mail, but I did not trace it.

## The card's list (PLAN 10)
| Check | Result |
|---|---|
| 60 tired sentences answered in sense, with a body move | pass |
| All 38 dumped: no brackets, no work codes | pass |
| No line twice in ten questions | fail (9 to 15 of 684) |
| About 25 lines for each of 38 | fail (12 full, 16 about 18, 10 about 12) |
| Every arrival by day and night | pass for 16 places; not every shop. Needle top and wheel edge are cut at 390 wide |
| Landmark in the upper two thirds, you whole | partial: Lookout Hill shows you from the waist |
| Nothing writes G.act, target, mode (now timer too) | pass |
| Fog: his house, once a day, about 25 %, wipe | pass (evening frequency not measured) |
| Honest button, coins ask, room = speak | pass; "ask" for the Hearth Jar by code reading |
| Buy and give are felt | pass |
| Wheel, Needle, ferry end to end | pass, on base and on the real landmarks |
| 20 small answers, real touch | partial (5 seen) |
| Size: 60 KB code + 60 KB text | **fail: 144 KB** (about 70 + 74), see below |

## What remains
- **Over the size budget by about 24 KB.** It went into the serious-message answer, the new feelings, neighbour lines, seated talk and the ferry. Comments are already stripped from the page (they stay in src). First to cut: the added neighbour lines (9 KB).
- He comes later than before (median 3.5 min). In a short visit you may only see the look and the words.
- Market, café and other shop arrivals are stand-ins until `market` and `fronts` fill V21.arrive. The reader takes both forms plus optional `top` and `fov`.
- "Closed" shows twice on arrival (card and notice).
- Distress is found by word patterns: it will miss some phrasings and catch some harmless ones. `tel:` and `sms:` links may be blocked where the page is embedded; the numbers are also in the text.
- Outside my area: `youPhoto` and other base lines fall back to a fixed first name when none is set.
