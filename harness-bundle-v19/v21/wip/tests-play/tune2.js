const L=['market','gumwall','needle','wheel','ferry','lighthouse','troll','hill','conservatory','park','square','station','library','home','cafe','records'];
module.exports=L.map(id=>({js:`fmGoPlace(byId.${id},'card');JSON.stringify({k:'${id}',you:[V21P.arv.yx,V21P.arv.yz].map(v=>+v.toFixed(1))})`,wait:+process.env.WT||1800,snap:`/tmp/v21/play/shots/tune-${id}.png`}));
