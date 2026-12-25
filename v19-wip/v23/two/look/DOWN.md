# The way down on a slow phone (card look)
`LKX.down` is a list. Hang a step in, in your own block, at run time:

    try{const f=v=>{ MY.less=v?1:0 };f.at=3;LKX.down.push(f)}catch(e){}

- `f(1)` is called once when the phone is too slow and your thing has to give something up, `f(0)` when it may come back. Set a flag, nothing heavy.
- `f.at` = place in the order. Taken: 2 grass to half (look), 3 fireworks to 60 % (year), 4 leaves and frost only within 26 units (look), 5 people beyond 9 units every second picture (body). Without `at` you come last (6).
- When: phone level only, below 23 pictures a second for 3.4 s, one step at a time, 2.5 s of rest between. Before it the glow goes (LUM.ad, unchanged), after it the old steps (coarser picture, then LOW). After about 45 good seconds the last step comes back, at most twice a visit.
- To test without a slow phone: `LKX.give()` takes the next step, `LKX.back()` gives the last one back, `LKX.dn` = how many are taken, `LKX.ad.log` = what happened.
- Never put a step on something he has in his hand (rod, snowball, stick).
