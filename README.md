# Folio

把小说改编成可以玩的书：用 AI 把小说转换成互动视觉小说。

在线书架：https://ericjin73.github.io/folio/

## 书目

| 作品 | 原著 | 目录 |
|---|---|---|
| 墙中之鼠 | H. P. 洛夫克拉夫特，1924 | [rats-in-the-walls/](rats-in-the-walls/) |
| 喧哗与骚动 · 第一章 班吉 | 威廉·福克纳，1929 | [sound-and-the-fury/](sound-and-the-fury/) |

## 添加一本新小说

1. 复制 `rats-in-the-walls/` 为新文件夹，保留 `engine.js`、`style.css`、`index.html`
2. 按 `rats-in-the-walls/README.md` 里的指令格式重写 `story.js`，并在 `art.js` 中添加场景和角色
3. 在根目录 `books.js` 里加一条书目

## 长篇改编流水线

长篇先交给 agy（Gemini 4 Hydrogen）整理情节卡，Claude 只读整理结果来写台本：

1. `tools/split_se.py`：把 Standard Ebooks 单页 HTML 按章节拆成文本，斜体保留为 `*...*`
2. `tools/chunk.py`：按段落切成约 2500 词的块
3. `tools/run_beats.sh` + `tools/prompts/*.md`：用 agy 并行把每块整理成 JSON 情节卡
4. `tools/merge_beats.py`：合并情节卡，逐字校验引文，生成按时间线分组的 `timeline.md`

原文和中间结果放在 `resources/`、`work/`，不进仓库。
