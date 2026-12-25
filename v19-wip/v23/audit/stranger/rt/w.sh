#!/bin/bash
cd "$(dirname $0)"; for i in $(seq 1 100); do [ -f done.txt ] && { cat done.txt; exit; }; sleep 1; done; echo STILL RUNNING; tail -4 run.log
