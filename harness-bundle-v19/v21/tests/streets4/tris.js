// tris.js : triangles of the town's own tree and bush shapes (node, no browser)
const THREE=require('/tmp/v21/base/three.min.js');const s=require('fs').readFileSync('/tmp/v21/town3/index.html','utf8');const AUTG={};const cut=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
eval(cut('function autGeo','\n// ')+cut('function leafTierG','// tiered fir')+cut('function firTierG','// short thick')+';globalThis.L=leafTierG;globalThis.F=firTierG');
for(const [n,r] of [[9,4],[7,3],[7,2],[8,3],[6,3],[6,2]])console.log('leafTier',n,r,L(n,r).index.count/3);for(const f of [7,8,9])console.log('fir',f,F(f).index.count/3);console.log('sphere 8x6',new THREE.SphereGeometry(1,8,6).index.count/3)
