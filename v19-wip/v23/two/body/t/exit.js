for(const id of K.ex){await room(id,60);let i=0;for(;i<60;i++){await stick(0,-1,4);if(await ev('IN.on?1:0')===0||await ev('IN.ph')!=='idle')break}log(id,'out after',i,await ev('IN.ph+" "+(IN.on?1:0)'));for(let k=0;k<(K.nk||8);k++){await stick(K.dx||0,-1,6);await shot('e-'+id+k)}await up()}
sheet('exit',K.nk||8,240)
