// node htmlshot.js <file.html> <out.png> [width] : full-page picture of a local HTML sheet (one browser, the shared slot)
const {slot}=require('./simlib');const {chromium}=require('playwright');
(async()=>{await slot();const b=await chromium.launch();const p=await b.newPage({viewport:{width:+(process.argv[4]||1500),height:900}});await p.goto('file://'+process.argv[2]);await p.screenshot({path:process.argv[3],fullPage:true});await b.close();process.exit(0)})();
