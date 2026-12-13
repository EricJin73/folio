# 喧哗与骚动

改编自 William Faulkner《The Sound and the Fury》（1929）全四章。英文原著在美国和中国均为公有领域；中文为重新改写的台本，部分台词下方附英文原句。

- 每条时间线一种色调，左上角标出年份；跳转前会闪现触发这段回忆的事物
- 读完后可以“按时间重排”，把 48 个记忆块按年份重新排序再读一遍
- 台本格式与 `rats-in-the-walls` 相同，另外新增：`{mem: '时间线id', cue: '触发物'}`，以及台词的 `en` 字段

## 四章

| 页面 | 章 | 日期 | 特点 |
|---|---|---|---|
| `index.html` + `story.js` | 班吉 | 1928-04-07 | 14 条时间线，48 个记忆块 |
| `2.html` + `story-2.js` | 昆丁 | 1910-06-02 | 约 840 节点，8 条时间线；右上角时钟（`{clock}`） |
| `3.html` + `story-3.js` | 杰生 | 1928-04-06 | 约 700 节点，现在/1912 两条线；右上角账本（`{money, why}`，`BOOK.ledger`） |
| `4.html` + `story-4.js` | 迪尔西 | 1928-04-08 | 约 490 节点，康普生家、教堂、同一时刻的杰生 |

`2.html`～`4.html` 由 `make_pages.py` 从 `index.html` 生成，改了 `index.html` 之后重新运行一次即可。

## 二到四章的制作方式

不删减，和第一章同一个节奏：`tools/make_script_prompts.py` 为每段原文（约 2500 词）生成起草 prompt，`tools/run_scripts.sh` 让 agy 并行起草，`tools/assemble_story.py` 拼装成 `story-N.js`（统一人名，英文原句逐字核对原文，不符的自动去掉），最后人工通读修改。

背景音是程序生成的柔和 BGM（`MOODS`：warm / soft / night），按场景的 `amb` 选情绪，情绪不变时音乐不重启。
