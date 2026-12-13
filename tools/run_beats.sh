#!/bin/sh
# 用法: sh tools/run_beats.sh <章节工作目录> <prompt 文件>   （并行处理 chunks/*.txt → beats/NN.raw.json）
cd "$1" || exit 1
mkdir -p beats
PROMPT_FILE="$2"
for f in chunks/*.txt; do
  n=$(basename "$f" .txt)
  P=$(sed "s#{FILE}#$f#" "$PROMPT_FILE")
  ( timeout 900 agy -p "$P" --model "Gemini 4 Hydrogen (Medium)" --output-format json > "beats/$n.raw.json" 2> "beats/$n.err"; echo "$n exit=$?" ) &
done
wait
echo all done
