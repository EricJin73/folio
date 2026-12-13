# 背景音乐

用 Google Lyria（Gemini API）生成，脚本见 `tools/run_lyria.sh`，原始文件在本地 `work/lyria/`（不进仓库）。
每首截取中段 60 秒循环播放（播放器交叉淡化衔接），统一响度，56 kbps 单声道 MP3。

| 文件 | 风格 | 用在 |
|---|---|---|
| warm.mp3 | 温暖钢琴、木吉他，午后 | 白天 |
| soft.mp3 | 柔和钢琴，治愈 | 平静（风、溪水） |
| nostal.mp3 | 怀旧 lo-fi，古典吉他 | 平静，与 soft 轮流 |
| night.mp3 | 深夜 lo-fi，电钢琴 | 夜晚、雨 |
| kitchen.mp3 | 木吉他、钟琴，居家 | 屋里 |
| snow.mp3 | 钢琴、弦乐、八音盒，雪夜 | 雪 |
| party.mp3 | 三拍子钢琴圆舞曲 | 聚会 |

想换曲子：改 `tools/run_lyria.sh` 里的描述重新生成，或把新的 MP3 用同样的文件名放进来。
