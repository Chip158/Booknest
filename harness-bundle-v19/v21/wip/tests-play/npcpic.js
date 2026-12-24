const S='/tmp/v21/play/shots/';
module.exports=[{js:"fmGoPlace(byId.market,'quiet');const d=inDoorOf('market');inStart('market','you',d,'in');'in'",wait:7000},
{js:"(()=>{const c=CASTB.gus;c.obj.getWorldPosition(TKW);YOU.x=TKW.x+Math.sin(c.obj.rotation.y)*2.4;YOU.z=TKW.z+Math.cos(c.obj.rotation.y)*2.4;YOU.yaw=Math.atan2(TKW.x-YOU.x,TKW.z-YOU.z);return JSON.stringify({vis:tkVis(c),p:[TKW.x,TKW.z]})})()",wait:2000},
{js:"talkOpen('gus');JSON.stringify({open:TK.open,id:TK.id})",wait:2500},
{js:"tkAsk('gus','story');TK.full",wait:3500,snap:S+'npc-gus-1.png'},{js:"tkAsk('gus','story');TK.full",wait:3500,snap:S+'npc-gus-2.png'},
{js:"(()=>{TK.page=1;tkChipsRender();return [...document.querySelectorAll('#tkChips button, .tkChips button')].map(b=>b.textContent).join(' | ')})()"},{js:"tkAsk('gus','about');TK.full",wait:3500,snap:S+'npc-gus-3.png'}];
