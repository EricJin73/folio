#!/bin/sh
# 依次生成 7 首背景音乐到 work/lyria/
cd "$(dirname "$0")/.."
S="Instrumental only, no vocals. Japanese healing background music for reading a novel, soft and unobtrusive, gentle dynamics, seamless and calm, about 2 to 3 minutes."
gen() { [ -f "work/lyria/$1.mp3" ] && { echo "skip $1"; return; }; python -I tools/lyria.py "$1" "$2 $S" "${MODEL:-lyria-3-pro-preview}" 2>&1 | sed "s/AIza[0-9A-Za-z_-]*/<key>/g"; }
gen warm    "Warm solo piano with light acoustic guitar, sunny lazy afternoon, slow tempo around 75 bpm, major key, cozy and peaceful."
gen soft    "Soft felt piano, healing and tender, slow around 68 bpm, airy, like quiet morning light through curtains."
gen nostal  "Nostalgic lo-fi chill with mellow classical guitar and soft Rhodes, slow around 70 bpm, gentle, warm memories."
gen night   "Quiet late night lo-fi, mellow electric piano and soft brushed drums, slow around 66 bpm, relaxing, calm city night."
gen kitchen "Homely acoustic guitar and glockenspiel, light and warm, everyday life at home, cooking and chatting, around 90 bpm."
gen snow    "Delicate piano with soft strings and music box, winter night, falling snow, quiet and tender, slow around 60 bpm, slightly melancholic but comforting."
gen party   "Gentle piano waltz in 3/4 time with soft strings, elegant and warm, an evening party in a parlour, moderate tempo."
echo ALL DONE
