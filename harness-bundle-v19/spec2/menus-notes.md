# menus: MENUS, TEXT, FIRST TEN MINUTES (v19) - builder notes

All screenshots: (first machine) shots/menus-*.png . Line numbers = v19/index.html.
Working prototypes (inject with page.evaluate, they do not touch v19):
- look/menus/proto_map.js   -> PMAP.open()   -> shots/menus-p2-b-map.png   (36 places, 3 label overlaps left on a full save; before = menus-mp-a-map.png)
- look/menus/proto_hud.js   -> PHUD(0|1)     -> shots/menus-p2-d-walk1.png, menus-p2-e-walk2.png (before = menus-p2-c-walk0.png, menus-md-a-go.png)
- look/menus/proto_book.js  -> PBOOK()       -> shots/menus-pb-b-book.png (before = menus-pb-a-now.png)
Two-week test saves: look/menus/save14a.json (double catch-up), save_10/13/16.json (honest chain of real boots). Runner: run.js <prefix> '<opts>' <steps.js>.

## Colour tokens (one line, line 9)
--mut #9a958c (2.87:1 on paper, 2.6:1 on --soft) -> #6b655b (5.56 / 5.04)
--teal #3f8f8a (3.67:1) -> #2c736e (5.34)
--accent buttons: white on #e9886b = 2.56:1 -> #B4482E behind white text (5.37). Keep #e9886b for fills without text.
Paper book: page #F7EBD3, card #fffaf2, tab strip #EAD9B8, edge #E7D3AF, ink #3A2420, soft ink #5E4A3C (7.05 on page). Headings Georgia / Iowan Old Style 700, body ui-rounded.

## Map warp (portrait)
KX=[-108,-62,-52,58,72,158] -> FX=[0,.105,.15,.76,.815,.985];  KZ=[-122,-82,-66,56,70,112] -> FZ=[.035,.085,.13,.80,.865,.955] (piecewise linear per axis: streets stay straight, inverse is the same table read backwards)
NUDGE px table + SHORT names are in proto_map.js. Remaining 3 overlaps: treehouse/lighthouse, bikes/lantern, cafe/records: 1-3 px each, nudge cafe -11, lantern -11, treehouse +38.
Landscape / desktop: swap to plain fit (scale both axes equally inside a wide sheet) with the same glyphs.
Draw the ground once to an offscreen canvas (on open, on season change); only the pins redraw at 4 Hz.

## First evening note (first ten minutes)
Paper sticky, 5 rows, S.you.flags.fe bitmask, never touches Mocha:
 1 tap Mocha and hear what he says (f1Poke)
 2 walk to his porch (walker within 8 of home door)
 3 open your three moving boxes (flags.box===7)
 4 look at the town map (toggleMap)
 5 say hi to one neighbour (talkOpen on anyone but mocha)
Each tick: pencil check + soft 'page' sound. All five: +20 coins and a "first evening in Rain City" photo in the album. "tuck it away" closes it for good; it lives on in the Diary page.
Old saves: set the bits already true at migration so the owner never sees chores he has done; if born > 1 day ago, set all.

## Local reply table (no mind / budget used up)
how do i play | what do i do | help        -> "there's no winning! watch me, walk around, tap people. the map is in your bag 🗺"
what can i do | i'm bored                  -> pick a true suggestion from: open event now (tevOn), a shop open now, fish at the pier, peanuts for the crows, his saved stories
who are you | what are you                 -> "i'm mocha! i'm a ghost. a small one. i live at 13 maple row"
where am i | where are we                  -> "rain city! {nearPlace name}, if you want to be exact"
where are you                              -> statusText in words
Then the current filler lines.

## Wrong or raw text (exact places)
8160 "${n} texts so far", 8174 "${v} chats", 8185 "${m.chats} chats · n texts": add pl(n,'chat') helper -> "1 chat"
5988, 5989, 7086, 9028, 9040-9042: "a teal headphones / glasses / sunglasses / antlers" -> aThing(name): plural items get "some" or "a pair of" (seen: save_10 diary "Found a teal headphones at Rain City Records")
12051, 12082: 22:30 -> 10:30pm; 11758: "18-23" -> "6 to 11pm"; 14224 opens 10:00
8147 statusText: "→ home" -> "on his way home"; "floating" -> "drifting about"; status pill cut at 38vw: "having tea on the moving bo..."
8975 Dispatch: sh() cuts at 146 chars and ends "I have 150…"; on day one the headline is repeated as the only Moment
8216+10533: "around 11am · kept 0" -> "around 11am · hasn't happened yet"; plan line shows as a lone “Cookies!”
whyCard (8989): "you coming back", "needs all met", "loves people", "raining, so indoors" -> sentences
11726 shop card: "floors · Gothic Parlor · 0.5×0.5×0.1 m · furniture · 30-160" -> "a floor for your cabin · Gothic Parlor set"
People tab: "you ♡♡♡♡ 0/15 stranger 👻 stranger" -> "you haven't met yet · Mocha hasn't either"
News: five separate "Tamarack left a gingerbread heart on X's step" lines -> one line with the names
you tab: "your name: He doesn't know yet, tell him!" right under a card that says <his name>, while he already greets "<his name>"
Toast "Neighbor Dividend +21 🪙": say what it is: "📰 the Gazette came, with 21 coins inside"

## Smaller things
- "open the sticker book (0)" is an unstyled browser button (menus-wk-i-cat.png, 12462: .chip on a <button> has no border/background reset)
- "collect" in the Today card is 67x36 px (under 44)
- tabs are 40 px tall with 1-2 px between them; "you" is 37 px wide
- two things named Battery saver in Settings (toggle 8328 + Graphics choice 2483)
- radio chip is always cut: "Mocha · Drizzle FM 88.5 ..." and appears on every boot
- decorate toolbar ↶ ↷ ✨ ⟲ 📷: ⟲ puts the whole room back with no confirm and no words
- Field Notes: 46 identical "?" boxes. Use the silhouettes the catalog already uses plus a hint ("low tide, winter")
- hudMore "…" button has no hint of what is inside
