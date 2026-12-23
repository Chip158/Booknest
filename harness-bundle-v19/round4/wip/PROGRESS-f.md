# Job F progress
- 16:14 start: read briefs, got v18.html from git (read-only).
- 16:19 per-sound offline renderer (tests/page_render.js, render.js) runs on base4 and v18
- 16:28 scene recorder (page_rec.js AudioWorklet on master, scene.js, sc_ana.py) works; scenes now use the real walker+camera as listener
- 16:41 per-sound table done (recipes identical to v18 except wdoff). Edits: audStk same-name guard in audShot, audFeet/audFoot townsfolk steps (stepN), SFXN.wdoff .5, landing chime g.6, sit-while bird g.5, calm-screen amb floor only when am>0. Running scenes round 3 + checks.
- 17:00 sliders2.js: every slider, master, quiet and off do what they say (tone test). Hidden tab: context suspended, 0 timers. Round 4 runs (new build) started.
- 17:17 voices measured (vox.js, 43 speakers x3 lines): square/sine voices 5-10 dB over Wendell/Mocha -> VWT trim. Rain steps back 3 dB at the lit pit. Final 'after' round running.
- 17:36 final: check ok, smoke 1/9/15/21 errs [], saves ok, tour 390 ALL errs [], programs 49/79 both. REPORT.md written. WAVs in wav/, dumps moved to scratchpad.
- 18:20 critic pass: audStk rhythm fix + no double recipe, feet off on LOW and never steal a voice, glass squeak g.2, babble ref 2.5; final checks green (CRITIC.md)
