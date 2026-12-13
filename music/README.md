# 背景音乐

用 Google Lyria（Gemini API）生成，脚本见 `tools/run_lyria.sh`，原始文件在本地 `work/lyria/`（不进仓库）。
每首截取中段 60 秒循环播放（播放器交叉淡化衔接），统一响度，56 kbps 单声道 MP3。

| 文件 | 情绪 | 用在 |
|---|---|---|
| warm.mp3 | 安静的午后 | 白天 |
| soft.mp3 | 晨光，温柔 | 平静（风、溪水） |
| nostal.mp3 | 淡淡的回忆 | 平静，与 soft 轮流 |
| night.mp3 | 月光下的小镇 | 夜晚、雨 |
| kitchen.mp3 | 炉边 | 屋里 |
| snow.mp3 | 雪夜 | 雪 |
| party.mp3 | 隔壁传来的慢圆舞曲 | 聚会 |

全部是简单、缓慢的钢琴独奏，风格参考德彪西《月光》、萨蒂《裸体歌舞》。

想换曲子：改 `tools/run_lyria.sh` 里的描述重新生成，或把新的 MP3 用同样的文件名放进来。
