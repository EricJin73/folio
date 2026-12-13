#!/bin/sh
cd /e/AppProj/proj-read
P=/e/AppProj/proj-read/tools/prompts
sed "s#{CHAPTER}#第三章（杰生，1928 年 4 月 6 日，第一人称）#" $P/beats-scenes.md > $P/_ch3.md
sed "s#{CHAPTER}#第四章（1928 年 4 月 8 日复活节，第三人称，以迪尔西为中心）#" $P/beats-scenes.md > $P/_ch4.md
sh tools/run_beats.sh work/sf/ch2 $P/beats-quentin.md
sh tools/run_beats.sh work/sf/ch3 $P/_ch3.md
sh tools/run_beats.sh work/sf/ch4 $P/_ch4.md
echo ALL CHAPTERS DONE
