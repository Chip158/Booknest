const S='/tmp/v21/play/shots/';
module.exports=[{js:"fmGoPlace(byId.cafe,'quiet');const d=inDoorOf('cafe');inStart('cafe','you',d,'in');'in'",wait:7000},
{js:"(()=>{const c=CASTB.juniper;c.obj.getWorldPosition(TKW);YOU.x=TKW.x+Math.sin(c.obj.rotation.y)*2.4;YOU.z=TKW.z+Math.cos(c.obj.rotation.y)*2.4;YOU.yaw=Math.atan2(TKW.x-YOU.x,TKW.z-YOU.z);return JSON.stringify({vis:tkVis(c),p:[TKW.x,TKW.z]})})()",wait:2000},
{js:"talkOpen('juniper');JSON.stringify({open:TK.open,id:TK.id})",wait:2500},
{js:"tkAsk('juniper','story');TK.full",wait:3500,snap:S+'npc-juniper-1.png'},{js:"tkAsk('juniper','story');TK.full",wait:3500,snap:S+'npc-juniper-2.png'},
{js:"(()=>{TK.page=1;tkChipsRender();return [...document.querySelectorAll('#tkChips button, .tkChips button')].map(b=>b.textContent).join(' | ')})()"},{js:"tkAsk('juniper','about');TK.full",wait:3500,snap:S+'npc-juniper-3.png'}];
