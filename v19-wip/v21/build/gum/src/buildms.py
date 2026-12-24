# times the job's builders inside the page
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
s=open(p+'index.html',encoding='utf8').read()
i=s.index("// ==== V21 STAND-INS ==== drawn only")
s=s[:i]+"""{const L=window.__tm={},W=(o,k)=>{const f=o[k];if(!f)return;o[k]=function(){const a=performance.now(),r=f.apply(this,arguments);L[k]=+((L[k]||0)+performance.now()-a).toFixed(1);return r}};for(const k of ['make','build','floor','posters','court','shed','lights'])W(GUM,k);W(V21.build,'gumwall');W(V21.build,'ghostlight')}\n"""+s[i:]
i=s.rfind('\n})();\n</script>');open(p+'ti/index.html','w',encoding='utf8').write(s[:i]+'\nwindow.__ev=x=>eval(x);'+s[i:])
