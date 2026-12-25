log(await P().evaluate(()=>{const e=document.elementFromPoint(313,800);return [e&&e.tagName,e&&e.id,e&&e.className,e&&getComputedStyle(e).pointerEvents,window.__ev('SNW.ed&&SNW.ed.pt')]}));
await P().evaluate(()=>{window.EV=[];for(const n of ['pointerdown','pointerup','click','touchstart','touchend'])document.addEventListener(n,e=>EV.push([n,e.target.tagName,e.defaultPrevented]),true)});
await tap(313,800);await sim(.3);log(await P().evaluate(()=>EV));log(await ev('!!SNW.ed'));
await P().evaluate(()=>document.querySelector('#snwE button').click());await sim(.3);log(await ev('[!!SNW.ed,SNW.err,JSON.stringify(S.you.snw)]'));
