// his places, in the TSP shape [x,z,axis,name] and the way he faces there
const KRSP={krsq:[-37.6,30.2,'Lantern Square',1.22],kryard:[138.6,25.2,'the red caboose',-1.9],krice:[-53.4,12.2,'the promenade',-1.57],krplat:[147.6,12,'the platform',1.57],
 krwood:[34,92,'the birches behind Maple Row',2.4],krmeet:[42.9,55.9,'Maple Row',-.35],krpeek:[45.9,55.6,"Mocha's mailbox",2.98]};
// ten doors with a stove behind them: [place id, x, z, the way he faces, how he says it]. The spot is beside the door, never in front of it
const KRD=[['bakery',-19.9,33.5,1.57,'the bakery'],['cafe',-28.5,7.1,0,'the caf\u00e9'],['bookstore',13.5,8.1,0,'the bookshop'],['thrift',-22.5,-42.4,0,'the thrift shop'],['library',24.5,-12.8,3.14,'the library'],
 ['neighbor',14.5,46.9,3.14,"Wendell's house"],['evergreen',47.5,-9.1,3.14,'the furniture shop'],['studio',47.5,-42.9,0,'the studio'],['station',133.1,-1.5,1.57,'the station'],['willa',121.6,60.5,1.57,"Willa's cottage"]];
// the twelve smoky nights, Dec 25 .. Jan 5
const KRN12T=[['home',42.4,55.9,3.14,"Mocha's gate"],['neighbor',14.5,46.9,3.14,"Wendell's door"],['pink',18,64,0,'the pink house'],['blue',80,52,3.14,'the blue house'],['willa',121.6,60.5,1.57,"Willa's cottage"],['station',133.1,-1.5,1.57,'the station'],
 ['fogwell',28.5,-53.1,3.14,'the Fogwell'],['cafe',-28.5,7.1,0,'the caf\u00e9'],['library',24.5,-12.8,3.14,'the library'],['market',-37,2,3.14,'the market corner'],['townhall',-39.8,34.6,-1.57,'the Town Hall'],['cabin',41.5,62.1,0,'your cabin']];
function krSeason(t){return['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][new Date(t).getMonth()]}
// he waits on Maple Row until you two have met: from K.wt on (an old save: at once; a new game: three minutes after "Into town"), three days at most
function krWaits(t){const K=S&&S.kr;return!!K&&!K.met&&K.wt>0&&t>=K.wt&&t-K.wt<3*864e5}
function krRound(dk,h0,len,n,v){const R=seeded(wxHash('krd'+dk+h0)),A=KRD.map((_,i)=>i),o=[];for(let k=0;k<n&&A.length;k++){const i=A.splice(Math.floor(R()*A.length),1)[0];o.push(`${hm4(h0+k*len)}-${hm4(h0+(k+1)*len)} krd${i} ${v}`)}return o.join(';')}
// one day in the small plan language of parsePlan(). A later block wins (blockAt). No gaps between the blocks of a day: a gap is sleep in the caboose, and he would walk home for it
function krDay(t){const D=new Date(t),md=(D.getMonth()+1)*100+D.getDate(),dk=dkey(t),b='0000-2400 caboose.home rest;',r=(h,l,n,v)=>krRound(dk,h,l,n,v);
 if(krWaits(t))return b+'0000-0200 krmeet krmeet;0600-2400 krmeet krmeet';
 if(md===1205)return b+'0600-0930 kryard krsplit;0930-1715 krsq krlist;1715-1810 krplat krwait;1810-1915 krsq krrun;1915-2200 krsq krcake';
 if(md===1206)return b+'0800-1030 krsq krsweep;1030-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-2100 krsq krlurk';
 if(md===1224)return b+'0700-0930 kryard krsplit;0930-2100 krsq krlist;'+r(21,.75,3,'krcoal')+';2315-2400 krpeek krpeek';
 if(md===1225)return b+'0600-1200 krpeek krpeek;1200-1730 krsq krlist;1730-1945 krn0 krsmoke;1945-2130 krsq krlurk';
 if(md===106)return b+'0800-1000 kryard krsplit;1000-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-1735 krsq krlurk;1735-1845 krplat krwait;1845-2100 krsq krcake';
 const sm=md>=1226?md-1225:md<=105?D.getDate()+6:0;// 1..11: tonight's door of the twelve
 const s=krSeason(t),q=s==='winter'?'0600-0730 kryard krsplit;'+r(7.5,.875,4,'krcoal')+';1100-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-1545 library.table krread;1545-2115 krsq krlurk'
  :s==='spring'?r(7.5,1.5,3,'krsweep')+';1200-1245 cafe.seat6 krcocoa;'+r(12.75,1.5,2,'krsweep')+';1545-1830 krsq krlist;1830-2100 kryard krmend'
  :s==='summer'?'0600-0930 kryard krsplit;0930-1730 krice krice;1730-1900 krsq krlist;1900-2045 lake krlake;2045-2230 kryard krsit'
  :'0700-1000 krwood krwood;1000-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;'+r(13.75,1,3,'krcoal')+';1645-2100 krsq krlurk';
 return b+q+(sm?`;1730-1945 krn${sm} krsmoke`:'')}
{const p0=tPlan;tPlan=function(id,date=Date.now()){const v=p0.apply(this,arguments);if(id!=='krampus'||v.kr)return v;v.kr=1;v.length=0;for(const x of parsePlan(krDay(+date)))v.push(x);return v}}
TXC.krampus='1100-1300 krsq krlist;1600-2100 krsq krlurk';// only so that townInit() adopts him; the wrapper above writes the real day
TSPD.krampus=2.8;// caboose to the square is 207 m = 74 s; townTick() snaps anybody after 90 s
for(const k in KRSP)TSP[k]=[KRSP[k][0],KRSP[k][1],0,KRSP[k][2]];KRD.forEach((q,i)=>{TSP['krd'+i]=[q[1],q[2],0,q[4]]});KRN12T.forEach((q,i)=>{TSP['krn'+i]=[q[1],q[2],0,q[4]]});
{const w0=tWhere;tWhere=function(T,b){const o=w0.apply(this,arguments);if(T.c.id==='krampus'&&b){const k=b[3],q=KRSP[k]?KRSP[k][3]:/^krd/.test(k)?KRD[+k.slice(3)][3]:/^krn/.test(k)?KRN12T[+k.slice(3)][3]:null;if(q!=null)o.ry=q}return o}}
Object.assign(THV,{krlist:'read',krread:'read',krsplit:'wipe',krcoal:'carry',krsweep:'sweep',krice:'reach',krwood:'reach',krsmoke:'carry',krcake:'stir',krcocoa:'sit',krmend:'wipe',krlurk:null,krwait:null,krrun:null,krpeek:null,krmeet:'read',krlake:null,krsit:null});
Object.assign(VDESC,{krlist:'keeping the List on Lantern Square',krread:'reading at the library, behind a cover that says Tax Law',krsplit:'splitting kindling at the red caboose',krcoal:'carrying warm coal to a cold stove',krsweep:'sweeping a chimney',
 krice:'selling ice on the promenade',krwood:'asking a birch tree for twigs',krsmoke:'walking the smoke past a door',krcake:'having cake by the fountain',krcocoa:'having cocoa with his back to the window',krmend:'mending his basket',krlurk:'lurking on Lantern Square',
 krwait:'waiting for a train. so he says',krrun:'running after everybody',krpeek:'hiding behind a mailbox',krmeet:'standing on Maple Row with a big book',krlake:'standing in Cedar Lake up to the knees',krsit:'sitting on his step with the door open'});
