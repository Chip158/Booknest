// node bra.js DIR hour date NAME x z yaw : who draws what (tools/br.js with a free place)
const fs=require('fs');let s=fs.readFileSync('/tmp/claude-0/s/506499491324/scratchpad/v21/tools/br.js','utf8');s=s.replace("const V={","const V={at:process.argv.slice(6,9).map(Number),").replace("process.argv.slice(5)","['at']");fs.writeFileSync(__dirname+'/_bra.js',s);require('./_bra.js');
