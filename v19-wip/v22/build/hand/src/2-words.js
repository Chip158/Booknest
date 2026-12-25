// ==== V22 HAND 2 ==== WORDS. What he says when your hand is in his. Small letters, short, true to him; nothing longer than 60 letters
const HHL={go:['okay! this way','oh! your hand is so warm','hold on tight. i drift','best way to go anywhere','i was hoping you\'d say that. you didn\'t say it. still','good. i only know half the way'],
 way:['i usually do this street by myself','you walk, i float. it evens out','if you swing it a little… yes. like that','i know a shortcut. it isn\'t shorter','look, our shadow has three legs','everybody is looking at us. good','my hand doesn\'t get cold. it just is cold. sorry','left foot, right foot. i\'m only guessing','we could go slower. i\'d like slower','one, two, three… whee. you have to say it too','i like this part of the pavement. it\'s flat','we make a good shape, you and me'],
 silly:['i always thought people do this so nobody blows away','if i sneeze, hold on','technically you are carrying me','i counted your fingers. all there','do you think lamps get lonely by day?','i practiced this with a coat rack','moss is just a very small forest. think about it','if i were a bus i\'d stop here','i\'d wear shoes, but where would they go','that pigeon owes me an apology','what if fog is just shy rain','i\'m naming your left hand Gerald'],
 rain:['there\'s room for two under here','i like the sound it makes on the top','it\'s raining everywhere except on us','you\'re getting your shoulder wet for me. i saw that','puddle. puddle. big puddle. sorry','rain is just the sky saying hi a lot'],
 snow:['listen. nothing. that\'s what snow sounds like','you make two footprints. i make none. share?','one landed on my face and stayed. i don\'t melt things','the whole town is wearing my color','if you squint i\'m a very slow snowflake','snow makes everything sound like a secret'],
 win:['i can see your breath. i can\'t see mine. rude','the bare trees look like they\'re thinking','short days. so we walk a bit slower, okay?'],
 spr:['smell that? something green is starting','the moss got up early this year','i said hi to a bud. it\'s very new here'],
 sum:['your hand is all warm. mine is free ice','the sun is still up. nobody told it','everything smells like fountain and toast'],
 fal:['that leaf waited for us. i\'m sure of it','crunch for me too, please. i can\'t','everything is going orange except me'],
 night:['i can be the lamp, you be the feet','the windows are all warm. can you see somebody\'s soup?','it\'s darker than it was. good thing we\'re two','ghosts are supposed to like this part. i do now','shh. the street is asleep','that star is following us. let it','if anything goes boo, it was me','i glow a bit. you\'re welcome','somebody left their kitchen light on for the moon','i used to hurry in the dark. not today','night smells like cold stones and bakery','the lamps go on one by one. like yawning','are you scared? me neither. squeeze if you are'],
 cross:['don\'t let go at the crossing. that\'s the rule','look left, look right, look at me','stripes! only the white ones. go','after you. no, with you','nobody\'s coming. we wait anyway. we\'re polite','big step. well. big float'],
 ppl:['they waved! wave back, i\'ve got your other hand','did you see their face? they saw our hands','nod. just nod. that\'s what neighbors do','i think that one thinks i\'m a balloon','hello! we\'re busy walking!','everyone\'s nicer when you\'re holding somebody'],
 umbY:['you brought it! it\'s big enough, i measured','your red umbrella! i knew it was for this','red looks good on us'],
 umbM:['wait. i have a thing for this. ta-da','umbrella! room for two, i checked','come under. closer. there'],
 wait:['come on, slow feet!','i\'m waiting! it\'s okay. take your time','i\'ll be right here. see? here'],
 flip:['other hand! this one was getting jealous','switch! now my left side is warm too','oh, a new hand. hello, new hand'],
 sq:['oh! *squeeze*','squeezed back. did you feel it?','that\'s hand language for hi','two squeezes means soup'],
 end:['we\'re here! that was a good walk','here it is. thank you for walking me','oh, already? i\'d have gone around the block','that was the nicest way to get here'],
 endIn:['we made it. inside voices now','thank you for bringing me. look around!'],
 shut:['this door only knows me. thank you for the walk!','they\'re closed for feet. i\'ll wave from the window'],
 up:['this part goes up. wave at me from down here!','i have to go up now. watch for a small white dot'],
 rest:['okay. i need both hands for this part','my hand is going back to work now. it had a nice time'],
 drop:['oh. okay! i\'m still right here','go on, look around. i\'m not far','i\'ll keep it out, in case'],
 bye:['okay! see you there, maybe','that\'s all right. next time!','i\'ll tell you all about it','okay. i\'ll go ahead and warm it up'],
 byeP:['i\'m off to {p}. bye, {me}!','{p}! back in a bit','okay, i go that way now. see you!','i\'ll be at {p} if you need a ghost','bye! don\'t do anything fun without me','one quick thing at {p}. wave!','see you later. i\'m looking back, see?'],
 byeS:['i have a small errand. don\'t look at what i\'m holding','bye! it\'s nothing. i\'m carrying nothing. bye!','i\'m going somewhere i can\'t tell you. it\'s a nice somewhere'],
 byeH:['i\'m going home. come knock whenever','home time. bye, {me}!','i left the light on at home. i think. bye!']};
// the places on the way: one line of his own for each street corner
const HHP={cafe:['i can smell the cinnamon from here. can you?','Juniper draws hearts in the foam. she says they\'re blobs'],market:['last time a fish flew past my ear. on purpose','the market sign hums. put your ear up. hear it?'],gumwall:['somebody chewed every one of those. every one','the gum wall. i still have questions'],
 bookstore:['that window knows what i want to read next','my favorite chair is in there. i\'ll show you'],library:['the library has a chair that sighs when you sit','shh. sorry. habit. it\'s the library'],cinema:['the popcorn machine says pop in capital letters','if the film is sad we\'ll sit in the back'],needle:['the needle is just the town standing on tiptoe','up there you can see your own house. i waved at it'],
 wheel:['the wheel goes nowhere and nobody minds','from the top you can see both of our roofs'],lantern:['number 13 up there says hello when i look away','the lanterns were lit for somebody. tonight it\'s us'],park:['the ducks know my name. they won\'t say it','the lake is thinking. look, rings'],square:['wish something at the fountain. i\'ll look away','Wendell once lost a button in this square. still looking'],
 station:['if you listen you can hear a train being late','platform one smells of going somewhere'],bakery:['the bakery door is always warm. feel','if they have the round ones i\'m stopping'],records:['someone in there hums louder than the records','i can feel the bass in my hem']};
// ---- forty questions. He asks, two paper tags lie at the bottom of the picture, and he has an answer to either. [question, tag, his answer, tag, his answer]. The first ten are for walking
const HQL=[
['are we fast or slow today?','slow','good. i was going to float slowly anyway','fast','okay! hold my hand and my hat'],
['when you walk, do you count steps?','always','what are we at? i\'ll keep the number','never','me neither. i only have the one'],
['left street or right street, if you could pick?','left','left is where the cats are. good','right','right has better windows. good'],
['do you ever walk without going anywhere?','a lot','that\'s my favorite place to go','not really','want to? we\'re nearly not going anywhere now'],
['what does your hand usually hold?','a phone','is it warm? does it swing?','a cup','lucky cup'],
['should we wave at that house?','wave!','it blinked. i saw it','no, look away','too late. it noticed'],
['is my hand too cold?','it\'s fine','it\'s trying very hard','a bit','give it a minute. it\'s learning from yours'],
['who walked you to school?','somebody','they did a good job. you got here','just me','then we\'re making up for it'],
['if this street had a smell, what is it?','rain','rain and somebody\'s toast. yes','coffee','coffee and wet dog. a nice one'],
['do you want the wall side or the street side?','street side','brave. i\'ll keep the wall company','wall side','good. i\'ll be the fence'],
['soup or toast?','soup','correct. there was a wrong one and it wasn\'t that','toast','toast is a plate you can eat. respect'],
['are you more of a window or a door?','a window','you let the light in. i thought so','a door','you let people in. i thought so'],
['how did you sleep?','like a log','i slept like a sock. it\'s similar','not much','then we\'ll be slow today. slow is good'],
['do you like rain?','i love it','then you moved to the right town','not so much','i\'ll like it for you. twice'],
['what\'s the best button color?','brown','a serious button. okay','red','red! the fire engine of buttons'],
['would you be a ghost for a day?','yes!','you\'d be good. you already say hi first','no thanks','that\'s fair. the pockets are bad'],
['do you hum when nobody\'s there?','yes','me too. maybe we did a duet','no','i\'ll hum yours then. hm hm hmm'],
['do you save the best bite for last?','of course','a patient one. i knew it','i eat it first','so nobody can steal it. smart'],
['tea or cocoa?','tea','with the little bag boat. yes','cocoa','with a moustache after. yes'],
['are you a morning person?','yes','good, somebody has to wake the lamps down','no','me neither. i\'m a person-ish'],
['did you eat something today?','i did','good. i\'d ask the soup, but it\'s gone','not yet','then go. i\'ll be here when you\'re back'],
['what do you do with odd socks?','wear them','two friends on one trip. nice','keep waiting','they appreciate it. i\'m sure'],
['is it okay if i just float here?','stay','staying. i\'m very good at it','sure','i\'ll be quiet. mostly'],
['do you think fish know it\'s raining?','yes','then they\'re polite not to say it','no','somebody should tell them'],
['big party or small table?','small table','two chairs, one lamp. perfect','big party','i\'ll hold your coat'],
['do i look different today?','a little','i brushed my hem. thank you for seeing','the same','oh good. i was worried'],
['what should i dream about?','the sea','okay. i\'ll bring a towel','cake','that\'s how i wake up hungry. worth it'],
['do you talk to plants?','sure','what do they say back? mine say \"more\"','no','they won\'t mind. they\'re good listeners'],
['is today a good one?','yes','i\'m writing that down','it\'s so-so','then we\'ll put something small and nice in it'],
['what\'s your favorite sound?','rain on a roof','that\'s two of us under it','a kettle','the bit just before it whistles, right?'],
['should i get a cat?','yes','i\'ll ask one. politely','maybe not','okay. i\'ll keep borrowing Wendell\'s stories'],
['do you ever miss somebody?','yes','me too. i think it means the love still fits','not today','that\'s a good kind of day'],
['would you rather have a boat or a bell?','a boat','i\'ll be the flag','a bell','you ring, i\'ll come'],
['are you good at waiting?','pretty good','i\'m very good. i once waited for a pie','terrible','then i\'ll wait for both of us'],
['do you read the last page first?','never','you have nerves like string cheese','sometimes','i won\'t tell the book'],
['what\'s the nicest thing you saw today?','you','oh. oh! i\'ll need a minute','the sky','it does try. every single day'],
['mountains or sea?','mountains','they never leave. i like that','the sea','it always comes back. i like that'],
['do you think lamps know when we\'re sad?','yes','that\'s why they lean','no','then we\'ll have to tell each other'],
['can i keep a secret for you?','yes please','it\'s in the pocket i don\'t have. very safe','i\'m fine','okay. the pocket stays empty. it\'s fine too'],
['what would you name a star?','Mocha','that\'s… i\'m not crying. it\'s dew','Gerald','a strong name. it\'ll hold the sky up']];
const HQ={on:null,t:0,last:-1e9,used:[],el:null,n:0};
// the two tags: paper, side by side, above the thumbs. They go by themselves after nine seconds and nothing happens then
{const st=document.createElement('style');st.textContent='#hhQ{position:fixed;left:0;right:0;bottom:calc(134px + env(safe-area-inset-bottom));z-index:3;display:none;justify-content:center;gap:12px;pointer-events:none}#hhQ button{pointer-events:auto;border:0;margin:0;min-height:46px;min-width:84px;max-width:44vw;padding:10px 18px;border-radius:14px;background:#FFF8EC;color:#3A2420;font:800 15px/22px ui-rounded,system-ui,sans-serif;box-shadow:0 2px 0 rgba(58,36,32,.2),0 5px 14px rgba(40,24,16,.22);opacity:0;transform:translateY(10px) rotate(-1.2deg);transition:opacity .25s,transform .25s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#hhQ button+button{transform:translateY(10px) rotate(1.2deg)}#hhQ.on button{opacity:1;transform:rotate(-1.2deg)}#hhQ.on button+button{transform:rotate(1.2deg)}#hhQ button:active{background:#F6E3C8}body.talking #hhQ,body.krcine #hhQ,body.decoOn #hhQ,body.skon #hhQ{display:none!important}@media(max-height:520px){#hhQ{bottom:calc(74px + env(safe-area-inset-bottom))}}';document.head.appendChild(st);
 const d=HQ.el=document.createElement('div');d.id='hhQ';d.setAttribute('role','group');d.setAttribute('aria-label','answer Mocha');for(let i=0;i<2;i++){const b=document.createElement('button');b.type='button';b.addEventListener('click',e=>{e.stopPropagation();hqGo(i)});d.appendChild(b)}document.body.appendChild(d)}
function hqAsk(walk){if(HQ.on||G.sleep||T<HH.min+30||!hhFree()||!hhCan()||T-HQ.last<(walk?30:45))return 0;const n=HQL.length,L=[];for(let i=walk?0:10;i<(walk?16:n);i++)if(!HQ.used.includes(i))L.push(i);if(!L.length){HQ.used.splice(0,HQ.used.length-8);return 0}
  const h=hhS(),i=pick(L);let q=HQL[i][0];
  // once: he remembers what you said the last time
  if(h.q&&!HQ.rem&&Math.random()<.5){HQ.rem=1;const j=(h.q-1)>>1,c=HQL[j];if(c){const a=c[(h.q-1)&1?3:1];HQ.last=T;hhTell('you said "'+a+'" the other day. i told everybody',4.5);return 1}}
  HQ.used.push(i);if(HQ.used.length>30)HQ.used.shift();HQ.on=HQL[i];HQ.i=i;HQ.t=0;HQ.last=T;HQ.n++;if(walk)HH.asked=1;hhTell(q,9.5);const B=HQ.el.children;B[0].textContent=HQL[i][1];B[1].textContent=HQL[i][3];HQ.el.style.display='flex';HQ.h=0;setTimeout(()=>HQ.on&&HQ.el.classList.add('on'),30);return 1}
function hqOff(){if(!HQ.on)return;HQ.on=null;HQ.el.classList.remove('on');HQ.h=.35}
function hqGo(i){const c=HQ.on;if(!c)return;const h=hhS();h.q=HQ.i*2+i+1;hqOff();HQ.rem=1;try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}hhTell(c[i?4:2],4.4);moV.sv-=1.2;try{B29V.bl=Math.max(B29V.bl,.8);emote(mocha,'heart',1.6);bondAdd('you',.5,'talk');youExpr('happy',2.4);sfx('tok')}catch(e){}HH.talk=Math.max(HH.talk,9)}
function hqTick(dt){if(!HQ.on){if(HQ.h>0&&(HQ.h-=dt)<=0)HQ.el.style.display='none';return}HQ.t+=dt;if(HQ.t>9.5||!hhCan()||hhD()>(HH.on?6:9)||TK.open||popBusy())hqOff()}
