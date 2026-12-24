#!/usr/bin/env python3
# q.py 'JSON steps' | q.py -f steps.json : send steps to repl.js
import sys,urllib.request
b=open(sys.argv[2]).read() if sys.argv[1]=='-f' else sys.argv[1]
print(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:7790',data=b.encode()),timeout=590).read().decode())
