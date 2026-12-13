#!/bin/sh
# 《都柏林人》并行起草台本：work/dub/sNN/script/*.prompt.md → *.raw.json（失败自动重试两次）
cd /e/AppProj/proj-read/work/dub
for p in s*/script/*.prompt.md; do
  d=${p%%/*}; n=$(basename "$p" .prompt.md)
  ( cd $d && for try in 1 2 3; do
      timeout 1200 agy -p "$(cat script/$n.prompt.md)" --model "Gemini 4 Hydrogen (Medium)" --output-format json > "script/$n.raw.json" 2> "script/$n.err"
      grep -q '"status":"ERROR"' "script/$n.raw.json" || [ ! -s "script/$n.raw.json" ] || break
      sleep 10
    done; echo "$d/$n done" ) &
  sleep 2
done
wait
echo ALL DUB SCRIPTS DONE
