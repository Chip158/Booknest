import json,subprocess
for b in ['base','new']:
    R=json.load(open('/tmp/r4/f/wav/chk-%s.json'%b));json.dump({'b64':R['synthWav'],'sr':R.get('doorSr',44100),'log':R['synthLog'],'scene':'door storm: 8 shop doors open 2-6 m around you in 0.8 s','beds':[]},open('/tmp/r4/f/wav/storm-%s.json'%b,'w'))
subprocess.run(['python3','/tmp/r4/f/tests/plot.py','/tmp/r4/f/shots/door-storm.png','door storm (creak + shop bell x8 in 0.8 s): base4 | after','/tmp/r4/f/wav/storm-base.json','/tmp/r4/f/wav/storm-new.json'])
