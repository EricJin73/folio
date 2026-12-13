"""为每个 chunk 生成台本起草 prompt：work/sf/chN/script/NN.prompt.md"""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
tpl = (root / 'tools/prompts/script-chunk.md').read_text(encoding='utf-8')
BGS = 'fence gate square branch barn house cabin ditch hall yard swing kitchen library dining bedroom dorm jeweler bridge bakery lane street store telegraph cemetery tent church monument（dorm=哈佛宿舍，jeweler=钟表店，bridge=河上的桥，bakery=面包店，lane=乡间土路，street=镇上街道，store=五金店，telegraph=电报局，tent=马戏帐篷/戏班，branch=小河边，ditch=沟，hall=家里客厅/门厅，library=书房，cabin=黑人小屋，square=镇广场，monument=广场纪念碑）'
C = {
 'ch2': dict(CHAPTER='第二章（昆丁，1910 年 6 月 2 日，第一人称）',
   STRANDS='q-now（1910 年 6 月 2 日当天）、q-father（父亲说过的话）、q-dalton（1909 夏，道尔顿·艾密司）、q-herbert（1910 春，赫伯特、婚前的凯蒂）、q-wedding（凯蒂的婚礼）、q-natalie（约 1906，娜塔莉和谷仓）、q-child（童年）、q-mother（母亲）。卡片里的 now/father/dalton/herbert/wedding/natalie/childhood/mother 分别对应；other 按内容归到最接近的一条。',
   CHARS='shreve（施里夫）、deacon（德康，黑人老头）、gerald（杰拉德·布兰德）、girl（意大利小女孩）、dalton（道尔顿·艾密司）、herbert（赫伯特）、natalie（娜塔莉）、caddy（童年凯蒂）、caddy-teen（少女凯蒂）、caddy-bride（新娘凯蒂）、father（父亲）、mother（母亲）、benjy（班吉）、jason（少年杰生）、dilsey、versh（威尔许）、tp、roskus',
   SPEAKERS='父亲→父亲，母亲→母亲，其余用人名',NARRATOR='昆丁是叙述者，他的台词 s 写“我”，不要 show quentin。', CLOCK='昆丁这一天的时间，听到钟声或看出时间时加', EXTRA=''),
 'ch3': dict(CHAPTER='第三章（杰生，1928 年 4 月 6 日，第一人称）',
   STRANDS='j-now（1928 年 4 月 6 日当天）、j-past（过去：1912 父亲葬礼、凯蒂看孩子、更早的往事、孟菲斯）。卡片 now→j-now，past→j-past。',
   CHARS='mq（小昆丁，17 岁）、mother（母亲）、dilsey、luster（勒斯特）、benjy（班吉）、earl（厄尔，五金店老板）、caddy-woman（成年凯蒂，黑斗篷）、showman（系红领带的戏班男人）、jason（少年杰生，仅回忆）、father（父亲，仅回忆）',
   SPEAKERS='母亲→母亲（杰生叫她母亲），小昆丁→小昆丁，凯蒂→凯蒂，其余用人名',NARRATOR='杰生是叙述者，他的台词 s 写“杰生”，不要 show 他自己。', CLOCK='他这一天的时间',
   EXTRA='- 杰生经手的钱：`{money: 50, why: \'凯蒂的汇票\'},`（进账为正，花出/亏损为负；只记真正经过杰生手的钱）'),
 'ch4': dict(CHAPTER='第四章（1928 年 4 月 8 日复活节，第三人称，以迪尔西为中心）',
   STRANDS='d-home（康普生家，迪尔西这边）、d-church（去教堂、教堂、回来的路）、d-jason（同一时刻的杰生：报案、追到莫特森）。按地点和人物归类。',
   CHARS='dilsey（迪尔西）、luster（勒斯特）、benjy（班吉）、mother（母亲）、jason28（杰生，成年）、frony（弗洛尼）、shegog（希戈格牧师）、showman（莫特森戏班的老厨子/班主）',
   SPEAKERS='康普生太太→康普生太太，杰生→杰生，其余用人名',NARRATOR='这一章是第三人称，没有“我”。', CLOCK='厨房那只钟敲的次数和真实时间不一样，可以写成“钟敲五下 · 八点”', EXTRA=''),
}
for ch, v in C.items():
    d = root / 'work/sf' / ch / 'script'
    for b in sorted(d.glob('*.beats.json')):
        n = b.name.split('.')[0]
        p = tpl
        for k, val in dict(v, BGS=BGS, FILE=f'chunks/{n}.txt', BEATS=f'script/{n}.beats.json', SAMPLE='../../../tools/prompts/_style_sample.js').items():
            p = p.replace('{' + k + '}', val)
        (d / f'{n}.prompt.md').write_text(p, encoding='utf-8')
    print(ch, 'ok')
