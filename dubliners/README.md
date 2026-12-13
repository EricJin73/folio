# 都柏林人

改编自 James Joyce《Dubliners》（1914）全十五篇。英文原著在美国和中国均为公有领域；中文为重新改写的台本，部分台词下方附英文原句（已逐字核对原文）。

- `index.html`（第一篇）和 `2.html`～`15.html`，每篇一页，标题页可以跳到任意一篇
- 台本 `story-1.js`～`story-15.js` 由 `tools/make_dub_prompts.py` → `tools/run_dub_scripts.sh`（agy 起草）→ `tools/assemble_dub.py` 生成
- 引擎与《喧哗与骚动》相同，另加：`BOOK.unit`（卡片显示“第 N 篇”）、`BOOK.noReorder`、`BOOK.statText`，以及 `snow` 音乐情绪
- 时间线只有 `now` 和 `past`（回忆）；`now` 不显示标签
