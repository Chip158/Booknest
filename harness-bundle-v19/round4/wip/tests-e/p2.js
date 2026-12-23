module.exports=[
"(()=>{const out=[];let t0=new Date(2026,11,1).getTime();let prev=null;for(let h=0;h<24*120;h++){const t=t0+h*36e5,k=WX.at(t);if((k==='snow')!==(prev==='snow')){out.push(new Date(t).toString().slice(4,21)+' '+k)}prev=k}return out.join(' | ')})()",
"JSON.stringify({w1:typeof w1Win, win:w1Win(Date.now()), snowy:SEASON.snowy, key:SEASON_KEY})",
"JSON.stringify(CAST.slice(0,3).map(c=>Object.keys(c)))+' n='+CAST.length",
"JSON.stringify(Object.keys(CAST.find(c=>c.id==='jot')||{}))+JSON.stringify((CAST.find(c=>c.id==='jot')||{}).species)",
"JSON.stringify(CAST.map(c=>c.id+':'+c.species))",
];
