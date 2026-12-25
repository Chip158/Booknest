# python3 -I edits.py IN OUT : repairs of the area "ui" on the joined town (before the speed patch and the people go in)
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:100]);s=s.replace(a,b)
# the empty album named buttons that are no longer there on a phone
one("'<p class=\"muted\">Walk around and tap 😊 then 📸 to take a photo with you in it.</p>'","'<p class=\"muted\">Walk around, then '+(F2U.on?'open the bag and tap Photo':'tap 😊 and then 📸')+'. You will be in the picture.</p>'")
# a cabin stands there now: the card, the photo and "Today" still called it a lot
one("{id:'cabin',name:'Your Cabin Lot',","{id:'cabin',name:'Your Cabin',")
B=open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'block.js'),encoding='utf8').read().strip('\n')+'\n'
one("BOOT.done();// V20 speed: all is built, the clock may run",B+"BOOT.done();// V20 speed: all is built, the clock may run")
open(sys.argv[2],'w',encoding='utf8').write(s);print('ui edits ok')
