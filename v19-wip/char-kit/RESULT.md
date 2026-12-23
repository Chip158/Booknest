# THE PEOPLE OF THE TOWN: assembled (39 townsfolk, the guy, the crowd)

Playable copy: `out/all/index.html` (untouched base game + everything in `src/`). Pictures: `out/TOWN-1.png`, `out/TOWN-2.png`, `out/TOWN-sil.png`, `out/TOWN-70px.png`, `out/GUY.png`.

## 1. Rebuild on a newer game file
```
cd /tmp/claude-0/s/506499491324/scratchpad/b/char
node integrate.js --base <the newest game file> --out <a new folder>        writes <folder>/index.html and three.min.js
```
- Every change to game code is one exact text replacement in `integrate.js`. If an anchor is missing or stands there twice, the script prints it and writes NOTHING. `opt(...)` lines are for code that only some versions have; they stay silent when the code is not there.
- It was tried on the base file, the current builds of all seven other tracks, thirteen snapshots and the merged files up to `m3/t/t5.html`: every anchor fits everywhere. The merged file `t5.html` was also started once with the build of 14:37 (25 s, no page errors), and two of the four rows of people were looked at in it.
- `--test` adds `window.__ev` for the test scripts. NEVER ship a build made with it. `--mocha` also lays the quiet craft on Mocha (off by default, see notes-k.md).
- `src/` is the only truth. Do not run any `put.sh` in `out/` again: those work copies are behind.
- `node join.js` says whether every file parses. `node nk.js`, `node posecheck.js`, `node farcheck.js` check the people in seconds without a browser. Looking at people without a browser: `SRC=1 COLS=4 node out/asm/ras.js 480x700 name '[{"id":"jot","ry":0.4,"w":0.9,"at":[0,1.6,0]}]'` (writes out/asm/name.png).
- After a change of the drawn sheets (k1 cloth, k2 faces): `node out/asm/dump.js` and turn atlasR.png / faceR.png into atlas.raw / face.raw (4 bytes a pixel), else ras.js shows the old drawings.

## 2. All text replacements (function in the game : beginning of the anchor)
1. `chibiAnim (its end; the whole kit goes in behind it)` : `setFaceB18(g,{eye,mouth})} `
2. `castBuild` : `function castBuild(c){const L=c.look;let g;if(c.kind==='ghost')`
3. `castReg` : `if(u.pv){r.full=[u.pv];`
4. `CHARLOD.tick` : `if(dc<=this.d0&&r.two)C.push(r);`
5. `tamBuild` : `function tamBuild(c){`
6. `CHARLOD.set` : `set(r,l){if(r.lvl===l)return;r.lvl=l;`
7. `b19Frame` : `if(r.rig){if(r.lvl===0){chibiAnim(r.obj,dt,t);if(r.post)r.post(r,dt,t)}else r.`
8. `b19Frame` : `function b19Frame(dt,t){if((CHARLOD.acc-=dt)<=0){`
9. `wDrive` : `st.pose=W.sit&&!W.path.length?(W.spot==='bed'?'nap':'seat'):null;`
10. `tDrive` : `r.mv=n.walk?1:0;st.mv=r.mv;const sv=`
11. `tDrive` : `st.look=sv?Math.sin(t*.8)*.15:n.chat?0:`
12. `kDrive` : `r.sv=sv&&G.act.fx==='ask';st.mv=0;`
13. `tDrive` : `function tDrive(r,dt,t){`
14. `cPost` : `else if(p==='fish'){u.arms[1].rotation.x=`
15. `fsKeepers` : `for(const k of KEEPERS){if(!k.obj.visible)continue;const u=k.obj.userData,serv`
16. `updateW` : `const ph=t*8;   u.legs.forEach((l,i)=>l.rotation.x=mv?`
17. `updateW` : `*.6:W.sit&&W.spot!=='bed'?-1.2:0);u.arms.forEach((a,i)=>`
18. `updateW` : `u.tail.rotation.y=Math.sin(t*1.8)*.35;u.head.rotation.y=W.cw?`
19. `b23Frame` : `pv=u&&u.pv;if(pv)pv.rotation.z=f.t<3.2`
20. `tProps` : `if(best){const a=best.c.obj.userData.arms[1];if(pm.parent!==a)a.add(pm);pm.pos`
21. `tProps` : `U.forEach((m,i)=>{const T=L[i];if(T){const g=T.c.obj;if(m.parent!==g)g.add(m);`
22. `tProps` : `if(hm.parent!==hd)hd.add(hm);hm.position.set(.05,.98,0);`
23. `youUmbShow` : `const sc=v.scale.y||1;m.position.set(.22/sc,2.25/sc,0);`
24. `tMesh` : `TPROP.umb=[0,1,2,3].map(()=>tMesh([{g:'k',c:'#3a6fb0',p:[0,.15,0],s:[.85,.32,.`
25. `youUmbShow` : `transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}),dome=new `
26. `youUmbShow` : `stick=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1.05,6),new THREE.Me`
27. `youUmbShow` : `m.userData.mat.opacity=/clear/i.test(vr.nm||'')?.45:.85}`
28. `youUmbShow` : `let m=u.umb;if(!on){if(m)m.visible=false;return}`
29. `pAnim` : `function pAnim(r,dt,t){`
30. `b36CarrySync` : `C.env.visible=k==='env';`
31. `potShow` : `wObj.add(WP.pot)}WP.pot.visible=!!on}`
32. `w4Mat` : `if(on&&!F.m){F.m=CHIBI_MAT.clone();`
33. `w4Op` : `F.m.opacity=k;F.m.color.copy(CHIBI_MAT.color);F.m.emissive.copy(CHIBI_MAT.emis`
34. `b40GhostInit` : `const m=M.material.clone();m.transparent=true;m.opacity=.78;`
35. `makeVisitor, applyLook` : `function makeVisitor(){return makeYou()}`
36. `youDress` : `function youDress(){const u=visitor&&visitor.userData;`
37. `b18Frame` : `lanternUV(lit);u.lglow.visible=lit}`
38. `b18Frame` : `if((Y18.t4-=dt)<=0){Y18.t4=.25;`
39. `youTick` : `visitor.rotation.y=Y.yaw;     v.legs.forEach(l=>l.rotation.x=-1.4);v.arms.forE`
40. `updateYou` : `navFloor(YOU.x,YOU.z)+(YOU.moving?Math.abs(`
41. `updateYou after the feel track` : `navFloor(YOU.x,YOU.z)+flBob(dt,t)` (optional, not in the base)
42. `youState` : `vcol:(()=>{const c=u.M.BODY.geometry.attributes.color.array;`
43. `LOOKP` : `tp:['rain jacket','knit-cuff jacket','zip hoodie']`
44. `lookOpen` : `d=por?5.6:3.2;`
45. `lookOpen` : `CAM.push('look',{prio:3,target:visitor,tx:0,ty:.05,`
46. `ylRowsFor` : `function ylRowsFor(k){`
47. `ylRender` : `if(nb)nb.scrollTop=sc;try{thFill(YL.el)}catch(e){}`
48. `style sheet of the Look page` : `.ylTx.on{background:#2b2433;color:#fff;border-color:#2b2433}`
49. `tkShot` : `TKH[0].set(YOU.x,navFloor(YOU.x,YOU.z)+1.5,YOU.z);`
50. `tkShot` : `Math.max(navFloor(TKW.x,TKW.z),TKW.y)+1.4,TKW.z);`
51. `tkMid` : `TKV.y=navFloor(TKV.x,TKV.z)+(TK.id==='mocha'?.75:.35);return TKV}`
52. `tkShot` : `mm.y=navFloor(mm.x,mm.z)+(TK.id==='mocha'?.75:.35)}`
53. `start queue (PREWARM)` : `PREWARM.add('i5:b40',()=>{`
54. `floorAt` : `if(q.interior&&q.kind!=='home'&&inBuilding(q,x,z))return .3;return .12}`
55. `updateMocha` : `shadowBlob.position.set(G.x,.12,G.z);`
56. `owBuild` : `OW.dbg={};OW.pts.forEach((s,j)=>{const L=rainyLook(OWL[j],LOOK_D),pal=owPal(L)`
57. `owBuild` : `OW.hats.forEach((h,j)=>{const L=rainyLook(h[3],LOOK_D),pal=Object.assign(owPal`
58. `owBuild` : `{const s=OW.pts[1],parts=owSatchel();`
59. `moYou of the life track` : `if(!u||!u.you||!u.pv)return;const ps=v.visible?u.st.pose:null,` (optional, not in the base)

Most likely to move in a newer file: 7, 9, 11, 12 (the drives), 20 to 28 (things in the hand, umbrellas), 39, 40 (sitting and walking of the guy), 54, 55 (height of the ground), 56 to 58 (outfit wall). The list can be printed again: `node out/asm/anchors.js`.

Things a merger must know:
- 54 corrects the height of the ground for everybody (road .30, pavement .14, promenade .12, square .06, sea wall .50, lawn 0). A track that added its own offset for the old error must take it out.
- Only `wkLight` sets the colours of the people's materials. By day outdoors both are exactly 1, 1, 1.
- Five start jobs `wk:wall0..4` build the outfit wall, one job `wk:people` warms the kit up.
- The old kit (chibiParts, faceAtlas, faceAtlasGuy, makeYou, youParts, lod1Geo, castParts) can be removed now that everybody in the cast list has a new body. Not done here: it is a clean-up of its own and should follow the merge. The outfit wall falls back to it only if the guy's look were missing.

## 3. Who has a new look
All 39 in the cast list and the guy (checked in the running game: no old body left). Pepper and the three little ghosts have their own builders. The plain crowd (test hook) has 6 builds with 4 colour sets each.

## 4. What the assembler changed
- Jot: blue-black feathers with a lighter sheen on brow and cheek, larger pale eyes, pale brow, lighter beak edge. Odalie: feathered thighs, thin dark shanks with a knee. Honey: long ears that fall on both sides, so she reads as a rabbit. Vesper: pinstripe cloth. Monty: gathered cuffs, hoofs of his size. Kip: the grease is on the thigh. Hollis: no zigzag at the hip. Morel from afar: no gap above the shoes. Luma: chin and ruff belong together.
- Men have plain eyelids; the lash corner is an own small patch for the ladies.
- Trousers of everybody: the seat has the same weave as the legs, no panel between the legs, no thin line beside the leg.
- The guy: lower shoulders, sleeves 12 percent slimmer, shorter and rounder chin, hair reaches lower at the nape, a fist with visible fingers, pack straps that run under the arm to the pack. No outfit is over 8,000 triangles any more: a heavy one is drawn once more, a little coarser (`cap`).
- Waving: the hand is beside the head, not in front of the cheek. Umbrellas: held so far out that the stick passes beside head and hat, and new umbrellas with cloth panels, ribs and a thin wooden stick.
- Eyes in dark coats keep a little light of their own at night. White coats are a step darker, so noon sun does not burn them out.
- Far versions: sleeves, boots, ears, horns and octopus arms with fewer points.

## 5. Numbers
Triangles near (limit 7,000, guy 8,000), points near, triangles far (limit 900):

| who | near | points | far |
|---|---|---|---|
| wendell | 6928 | 4942 | 869 |
| juniper | 6828 | 5085 | 877 |
| gus | 6949 | 5168 | 804 |
| rosalind | 6795 | 5033 | 755 |
| sol | 6374 | 5318 | 882 |
| guy | 7505 | 5660 | 836 |
| basil | 6842 | 5177 | 860 |
| bea | 6444 | 4979 | 835 |
| pearl | 6763 | 4840 | 802 |
| tabitha | 6970 | 5168 | 869 |
| honey | 6914 | 5218 | 876 |
| hank | 6974 | 5199 | 845 |
| dale | 6675 | 5202 | 794 |
| birch | 6842 | 5077 | 889 |
| chip | 6966 | 5019 | 827 |
| rowan | 6896 | 5050 | 871 |
| otis | 6675 | 5023 | 753 |
| pippin | 6994 | 5222 | 872 |
| kip | 6923 | 5145 | 892 |
| monty | 6674 | 4867 | 860 |
| wren | 6650 | 4587 | 871 |
| reed | 6887 | 5497 | 895 |
| mabel | 6925 | 5186 | 850 |
| marigold | 6928 | 5331 | 874 |
| jot | 6932 | 5349 | 902 |
| odalie | 6276 | 4673 | 818 |
| barnaby | 6994 | 5194 | 878 |
| willa | 6852 | 5093 | 890 |
| morel | 6965 | 4851 | 978 |
| vesper | 6766 | 4977 | 849 |
| clem | 6994 | 5670 | 859 |
| hollis | 6919 | 5441 | 878 |
| luma | 6836 | 4860 | 895 |
| dot | 6869 | 5050 | 902 |
| ambrose | 6738 | 4586 | 865 |
| tamarack | 6951 | 5080 | 964 |

Pepper about 1,600 (one version). Little ghosts about 2,700 to 2,900 near, 440 to 480 far. One draw a person, things in the hand included.
- The guy: default outfit 7,505; 400 random outfits: average about 7,530, highest 7,996, none over 8,000. Build of one outfit about 20 ms (node, this busy machine).
- Main Street, same place and camera, cloudy 13:00, untouched game against new (build of 14:18; the people have the same or fewer triangles since): as it is 207 draws and 259k triangles against 182 and 241k; with a crowd of 12: 187 and 254k against 154 to 158 and 234k to 241k; with 12 real people all close up (the worst case, all casting shadows): 318 and 348k against 201 and 359k. Textures 155 against 84, programs 70 against 71.
- Near against far: outlines at most .6 px apart at 70 px height, mean colour at most 2.9 percent.
- The kit is 624 KB of source inside the page.

## 6. Tests
- 4 poses and verbs: `posecheck.js` prints "all good" for everybody and every pose. In the game: walk, run, wave, read, inspect, hop, stir, wipe, reach, sweep, paint, carry, seven people each (pictures in out/asm/v).
- 6 light: noon sun, snow, evening clear, evening rain (street, most people standing away from a lamp), real rooms by lamplight at 17:30. Nobody black. Over L 248: 30 faces measured at noon, each under 2 percent of its area in the last measurement of that person (before that Pearl had 14, Odalie 8, Marigold 7, Otis 4 percent; their coats are darker now). In snow and at night fourteen people were measured. Basil, Dot, Vesper, Morel, Barnaby, Tamarack and the little ghosts were not measured.
- 8 counts: above. Real-time walks through the whole town with changing weather: 10.6 and 9.7 minutes over midnight (builds of 14:18 and 14:41) and, with the final build, 6 minutes over midnight and 6 minutes at noon with 30 people built: no page errors in any of them, 71 to 72 programs, textures rise while new places are visited (285 after 5.7 minutes by day). The untouched game on the same walk rises in the same way (265, and 887 geometries against 796), so most of it is the town; every new person has one tiny joint texture. At night most people are at home, so those walks only met three of them.
- 10 saves (build of 14:30; the code that reads and keeps the look was not touched after that): five real old saves and five made ones (12 numbers, 19 numbers with outfits, broken numbers, nothing at all) in the untouched game and in the new one: the look array, the three kept outfits and the name come out the same, and a save does not change them. Two saves showed other fields (`lastJob`, `askT`) in one of the two games: these come from what the ghost happens to do in those seconds.
- The Look page: opens, two outfits put on, the array kept in the save.
- `node --check` passes on the built page.

## 7. Not good enough yet, or not tested
- Nothing was measured on a real phone. Start time and frame rate there are unknown.
- Far versions over 900: Morel 978, Tamarack 964, Jot 902, Dot 902. Pepper is about 100 over her 1,500. Points near are over 5,300 for Clem, Reed, Hollis, Jot, Marigold, Sol and the guy (up to 5,670).
- With twelve people close up the street has 3 percent more triangles than before (in far fewer draws). Shadows drawn from the far version would save about 6,000 a person; not done.
- Dale and Birch wait on the same spot in the snow at 13:00 and stand inside each other until they walk. This is in the town's plan, not in their looks.
- At his market spot Hollis stands so close to the stall that parts of him come through the table.
- The council chairs in the town hall stand on a dais; the feet of Odalie and Marigold hang behind the desk when they sit.
- When Clem laughs, a bit of his vest shows under the jaw. Morel's staff goes 2 cm into the ground in a long step. A knee can come through Juniper's apron at the end of a stride.
- Townsfolk who read at a distance hold empty hands: the town has only one book to hand out and gives it to the nearest reader (as before).
- Very close up: brushed fur is a little busy on pale coats, and elbows and hat brims show straight edges.
- Not tested: train seat, going through doors, beds with everybody, a bike for the guy (the game has none).
- Umbrellas were looked at with the real umbrella mesh in a set-up scene, and in the walk only by the error count.
