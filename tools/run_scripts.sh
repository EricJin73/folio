#!/bin/sh
# 并行起草台本：work/sf/chN/script/NN.prompt.md → NN.raw.json
cd /e/AppProj/proj-read/work/sf
for ch in ch2 ch3 ch4; do
  for p in $ch/script/*.prompt.md; do
    n=$(basename "$p" .prompt.md)
    ( cd $ch && timeout 1200 agy -p "$(cat script/$n.prompt.md)" --model "Gemini 4 Hydrogen (Medium)" --output-format json > "script/$n.raw.json" 2> "script/$n.err"; echo "$ch/$n exit=$?" ) &
  done
done
wait
echo ALL SCRIPTS DONE
