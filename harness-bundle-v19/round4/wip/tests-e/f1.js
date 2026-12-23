module.exports=[require('./shots.js'),
["JSON.stringify({err:wxF.err,reel:wxfReel(Date.now()),q:wxF.q,n:wxF.n})",8000],
["JSON.stringify({err:wxF.err,q:wxF.q,n:wxF.n,ms:wxF.ms,figs:Object.keys(wxF.fig).map(k=>k+':'+(wxF.fig[k].cv?wxF.fig[k].y0+'-'+wxF.fig[k].y1+'/'+(+wxF.fig[k].top).toFixed(2):'none')),progs:renderer.info.programs.length})",8000],
["JSON.stringify({err:wxF.err,q:wxF.q,n:wxF.n,ms:wxF.ms,figs:Object.keys(wxF.fig).map(k=>k+':'+(wxF.fig[k].cv?wxF.fig[k].y0+'-'+wxF.fig[k].y1+'/'+(+wxF.fig[k].top).toFixed(2):'none')),progs:renderer.info.programs.length})"],
["(()=>{const c=document.createElement('canvas');c.width=320*2;c.height=180*3;const g=c.getContext('2d');const r=wxF.reel;const sc={c:document.createElement('canvas'),t:{}};sc.c.width=320;sc.c.height=180;const els=[3,7+26*.1,7+26*.6,7+26+3,7+26*1+20,7+26*2+15,7+26*3+15,7+26*4+15,147];for(let i=0;i<6;i++){drawFilm({sc,film:r,el:els[i+(i>0?1:0)],len:150});g.drawImage(sc.c,(i%2)*320,Math.floor(i/2)*180)}return c.toDataURL()})()"],
];
