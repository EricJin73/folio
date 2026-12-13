# 墙中之鼠 · 互动视觉小说

改编自《克苏鲁神话 Ⅱ》中的《墙中之鼠》（H. P. 洛夫克拉夫特，1924）。文字是重新改写的视觉小说台本，不是译本原文。

直接用浏览器打开 `index.html` 就能玩，不需要构建。

## 文件

| 文件 | 作用 |
|---|---|
| `story.js` | 剧本：台词、选项、调查点、线索、结局 |
| `engine.js` | 引擎：打字机效果、选择、调查、理智值、存档、手记、回顾、自动播放、程序化音效 |
| `art.js` | 占位美术（SVG 生成） |
| `style.css` | 界面 |

## 玩法

- 点击或按空格推进
- 关键处有选项
- 第五章的洞窟可以自由调查，至少查看 3 处
- 理智值随所见之物下降；最后时刻理智低于 35 时，无法选择逃离
- 两个结局：原著结局「墙中之鼠」，以及改编结局「沉默的继承人」

## 剧本指令（story.js）

```js
'旁白文字'                                    // 纯字符串 = 旁白
{s: '诺里斯', t: '台词'}                       // 角色台词；mad: 1|2 为疯狂文字效果
{chapter: '一', title: '标题', sub: '日期'}     // 章节卡
{bg: 'cellar'}                                 // 换背景
{show: 'norrys', at: 'l|c|r', v: 'alert'}      // 显示立绘（v 为差分，如 cat-alert）
{hide: 'norrys' | 'all'}
{amb: 'wind' | 'drone' | 'none'}               // 环境音
{sfx: 'rats', v: 0~1} / {sfx: 'sting'} / {sfx: 'thud'}
{fx: 'shake' | 'flash' | 'tremble' | 'glitch'}
{dream: true|false}                            // 梦境滤色
{san: -5}  {clue: 'ring'}
{choice: [{t: '选项', go: 'label', san: -2}]}
{label: 'x'}  {go: 'x'}  {if: {san: '<', v: 35}, go: 'x'}
{explore: {min: 3, then: 'label', spots: [{id, label, x: %, y: %, go}]}}  // 每个调查分支以 {ret: 1} 结尾
{end: 'madness'}
```

## 换成 AI 生成的图

引擎启动时会自动检测下列文件，存在就替换对应的 SVG 占位图，不用改代码：

- 背景：`assets/bg/<id>.jpg`（16:9，建议 1920×1080）
  id：`priory` `study` `bedroom` `cellar` `stairs` `grotto` `dream` `london` `dark` `asylum`
- 立绘：`assets/char/<id>.png`（透明背景，1:2 竖幅，人物脚底贴底边）
  id：`norrys` `william` `thornton` `trask` `servant` `cat` `cat-alert`

统一画风的前缀（每张都加上）：

> 1920s gothic horror, muted painterly illustration, low-key lighting, desaturated greens and umber, film grain, visual novel art

| id | 描述 |
|---|---|
| priory | restored medieval priory with gothic tower on a limestone cliff, desolate valley, moonlit night, mist |
| study | gothic study with black oak panelling, triple lancet window overlooking a valley at night, lamp light |
| bedroom | round tower bedroom, large medieval tapestry on stone wall, narrow north window with faint glow, four-poster bed |
| cellar | Roman sub-cellar, low round arches, Latin inscriptions, large stone altar lit by a lantern |
| stairs | worn stone stairs descending into a tunnel, littered with gnawed bones, cool light from below |
| grotto | colossal underground cavern lit by light shafts from cliff cracks, ruins of megaliths, Roman temple, Saxon hall and Tudor timber house, a sea of bones |
| dream | nightmare: glowing cave seen from above, a white-bearded swineherd driving pale fungous beasts in filth, rats falling like rain |
| asylum | padded asylum cell with iron bars, cold window light, faded tapestry |

角色先各出一张定妆图，再用它作参考图生成其他差分，这样角色的脸能保持一致。

## 改编下一章

`resources/` 里的 epub 可以用任意解压工具展开；正文在 `OEBPS/Text/*.xhtml`，章节对应关系在 `toc.ncx`。把章节文本交给大模型，按上面的指令格式改写成新的 `story.js` 即可复用这套引擎。
