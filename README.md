# Folio

用 AI 把纯文学作品改编成网页上的互动视觉小说。

**在线书架：https://ericjin73.github.io/folio/**

## 书目

| 作品 | 原著 | 篇幅 | 目录 |
|---|---|---|---|
| 墙中之鼠 | H. P. 洛夫克拉夫特，1924 | 约 30 分钟 | [rats-in-the-walls/](rats-in-the-walls/) |
| 喧哗与骚动（全四章） | 威廉·福克纳，1929 | 约 3 小时 | [sound-and-the-fury/](sound-and-the-fury/) |
| 都柏林人（全十五篇） | 詹姆斯·乔伊斯，1914 | 约 3 小时 | [dubliners/](dubliners/) |

计划中：撒旦探戈、万延元年的足球队。

## 怎么读

点击画面或按空格推进；"自动"自动播放，"回顾"看读过的台词。进度自动保存在浏览器里。

## 开发

纯 HTML / CSS / JavaScript，不需要构建，打开 `index.html` 就能运行，由 GitHub Pages 托管。

```
index.html    书架首页
books.js      书目数据
<书名>/       阅读页、engine.js（引擎）、art.js（SVG 美术）、story*.js（台本）、README.md（台本格式）
music/        背景音乐
tools/        改编流水线脚本和 prompt
```

- 台本是节点数组：字符串是旁白，对象是台词或指令（换背景、角色上场、选择、结局等），格式见各书的 `README.md`
- 背景和立绘是程序绘制的 SVG，把同名图片放进 `<书名>/assets/bg/<id>.jpg`、`assets/char/<id>.png` 即可替换
- 改编流程：`tools/` 里的脚本把原著拆章、切块、生成 prompt，交给 AI 并行起草台本，再拼装并核对英文引文

## 添加一本新书

1. 复制一本现有的书作为模板（单篇用 `rats-in-the-walls/`，多章节用 `sound-and-the-fury/`）
2. 生成 `story*.js`，在 `art.js` 里补上需要的背景和角色
3. 在根目录 `books.js` 里加一条书目
