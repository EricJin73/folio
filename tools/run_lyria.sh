#!/bin/sh
# 依次生成 7 首背景音乐到 work/lyria/（已存在的跳过）
# 风格：简单、安静的印象派钢琴独奏（提示词里不能写作曲家名字，会被拦截）
cd "$(dirname "$0")/.."
S="Solo acoustic piano only, no other instruments, no drums, no vocals. Very simple and sparse, few notes, slow and calm, soft touch with gentle sustain pedal, early 20th century French impressionist piano style, dreamy arpeggios and floating chords, minimalist and contemplative. Relaxing, meditative, not cheerful, not busy, steady quiet volume throughout. Background music for reading."
gen() { [ -f "work/lyria/$1.mp3" ] && { echo "skip $1"; return; }; python -I tools/lyria.py "$1" "$2 $S" "${MODEL:-lyria-3-pro-preview}" 2>&1 | grep -v '^\[\[' | sed "s/AIza[0-9A-Za-z_-]*/<key>/g"; }
gen warm    "Mood: a quiet sunlit afternoon, peaceful and warm. Major key, around 60 bpm."
gen soft    "Mood: early morning mist over a garden, tender and airy. Original melody, lots of space between notes. Around 58 bpm."
gen nostal  "Mood: a faint memory of childhood, wistful but soft. Around 58 bpm."
gen night   "Mood: a quiet starry night by an open window, hushed and drowsy. Original melody. Around 54 bpm."
gen kitchen "Mood: a warm room by the fireside, homely and calm. Around 62 bpm."
gen snow    "Mood: snow falling softly at night, delicate and serene, slightly melancholic. Around 50 bpm, high register."
gen party   "Mood: a slow gentle waltz heard from another room, 3/4 time, graceful and quiet. Around 66 bpm."
echo ALL DONE
