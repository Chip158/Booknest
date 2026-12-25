const YL_T0=performance.now();
// ---- YULE 0: it snows on Christmas Eve from four o'clock on, and on Christmas morning from six to eleven. Every year, on every phone (the almanac itself is asked, so the forecast says so too)
function ylWx(D){const m=D.key%1e4;if(D.yl||m!==1224&&m!==1225)return D;D.yl=1;const S0=D.sp.slice(),at=h=>{let k=S0[0][1];for(const q of S0)if(q[0]<=h)k=q[1];return k},dry=k=>k==='rain'||k==='drizzle'||k==='fog'?'cloudy':k;
 if(m===1224)D.sp=S0.filter(q=>q[0]<16).concat([[16,'snow']]);
 else D.sp=S0.filter(q=>q[0]<6).map(q=>[q[0],dry(q[1])]).concat([[6,'snow'],[11,dry(at(11))==='snow'?'cloudy':dry(at(11))]],S0.filter(q=>q[0]>11).map(q=>[q[0],dry(q[1])]));
 D.snow=true;D.rainy=true;return D}
