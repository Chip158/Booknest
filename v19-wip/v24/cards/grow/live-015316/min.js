// node min.js FILE : shorter local names, same words outwards (terser)
const fs=require('fs'),T=require('/tmp/claude-0/s/506499491324/scratchpad/v22/audit/speed/tools/node_modules/terser');const f=process.argv[2];
T.minify(fs.readFileSync(f,'utf8'),{parse:{bare_returns:true},compress:{passes:1,unused:false,toplevel:false,reduce_vars:false,inline:false,sequences:false,hoist_funs:false},mangle:{toplevel:false},format:{max_line_len:4000}}).then(r=>{if(r.error)throw r.error;fs.writeFileSync(f,r.code)}).catch(e=>{console.error(e);process.exit(1)});
