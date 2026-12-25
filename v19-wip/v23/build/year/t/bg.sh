#!/bin/bash
# bg.sh LOG cmd... : in the background, with its log
l=$1;shift;(timeout 900 "$@" > $l 2>&1; echo END >> $l) &
