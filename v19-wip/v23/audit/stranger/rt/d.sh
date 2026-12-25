#!/bin/bash
# d.sh [PORT] < js
curl -s -m 115 --data-binary @- http://127.0.0.1:${1:-9620}/
