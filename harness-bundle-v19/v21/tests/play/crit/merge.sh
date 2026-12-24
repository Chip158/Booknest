#!/bin/bash
# merge.sh : a throwaway test page = landmarks/index.html + this PLAY block (never shipped), into tests/tm
cd /tmp/v21/play/tests/crit; sed -e "s#^F=.*#F='/tmp/v21/play/tests/crit/merged.html'#" -e "s#/tmp/v21/play/before.html#/tmp/v21/landmarks/index.html#" ../../src/splice.py > splice-m.py; python3 splice-m.py
