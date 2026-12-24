// BA: the same action and moment, before and after. env ID (place or 'mocha'), OUT, RAIN=1
const id=process.env.ID,out=process.env.OUT;
module.exports=[{js:(process.env.RAIN?"WEATHER.kind='rain';WEATHER.t=1e7;":"")+"'ok'",wait:3000},
 {js:id==='mocha'?"fmGoMocha();'m'":`fmGoPlace(byId.${id},'card');'${id}'`,wait:1400,snap:out}];
