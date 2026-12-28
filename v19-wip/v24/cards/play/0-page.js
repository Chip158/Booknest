// The snow under his thumb lives in the second file. It is fetched when there is snow and he stands outside, four seconds after the picture has come
{let t=0,w=0;V21.tick.push(dt=>{if(w||(t+=Math.min(.1,dt||0))<4||BOOT.el||!SEASON.snowy&&!(B41.W>.3))return;if(document.hidden||IN.on)return;w=1;ACR.load('play').catch(()=>{w=0;t=-40})})}
