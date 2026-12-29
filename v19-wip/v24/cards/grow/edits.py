# card grow: the version that counts lies in live/ (a link, turned by rel.sh); work goes on in w/
import os,sys
H=os.path.dirname(os.path.abspath(sys.argv[0]));L=os.path.realpath(os.path.join(H,'live'));os.execv(sys.executable,[sys.executable,'-I',os.path.join(L,'edits.py')]+sys.argv[1:])
