"""《都柏林人》：为每个 chunk 生成台本起草 prompt（work/dub/sNN/script/NN.prompt.md），并导出各篇配置 dub_config.json。"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
tpl = (root / 'tools/prompts/script-dub.md').read_text(encoding='utf-8')

BG = {
 'shopfront': '小布店门面（橱窗贴着讣告）', 'deathroom': '停灵的卧室（烛光、棺材）', 'parlour': '小客厅（壁炉、雪利酒）',
 'quay': '码头和河岸（利菲河、桅杆）', 'field': '河边荒地/田野', 'northst': '死胡同里的街道（傍晚，路灯）', 'bazaar': '夜里快打烊的集市大厅',
 'window': '临街窗边（黄昏，窗帘）', 'docks': '北墙码头（汽船、人群）', 'road': '城外大路（赛车）', 'yacht': '游艇船舱（牌桌、灯）',
 'nightstreet': '都柏林夜街（雨后、路灯、广场）', 'eatinghouse': '廉价小饭馆', 'bedroom': '卧室', 'office': '律师事务所/办公室（高桌、账簿）',
 'pub': '酒馆（吧台、酒瓶）', 'home': '小户人家的屋子（灯、摇篮或炉子）', 'laundry': '洗衣房（蒸汽、长桌）', 'tram': '有轨电车车厢',
 'room': '朴素的单身房间（书架、铁床）', 'concert': '音乐厅/礼堂（舞台、座位）', 'park': '夜里的公园（山坡、树、远处灯火）',
 'committee': '委员会办公室（炉火、蜡烛、雨夜）', 'church': '教堂（长椅、祭坛、烛光）', 'stair': '莫肯家门厅和楼梯',
 'drawing': '客厅舞会（钢琴、跳舞）', 'supper': '晚宴长桌（烤鹅、火腿、布丁）', 'snowstreet': '下雪的街道（马车、路灯）', 'hotel': '旅馆房间（窗外下雪）'
}
S = [
 ('姐妹们', 'The Sisters', 'shopfront deathroom parlour home northst', {'cotter': '老科特', 'aunt': '婶婶', 'uncle': '叔叔', 'eliza': '伊莉莎', 'nannie': '南妮', 'flynn': '弗林神父'}, 1),
 ('偶遇', 'An Encounter', 'northst quay field home', {'mahony': '马奥尼', 'oldman': '古怪的老人', 'dillon': '利奥·狄龙'}, 1),
 ('阿拉比', 'Araby', 'northst window home bazaar tram', {'mangansister': '曼根的姐姐', 'uncle': '叔叔', 'aunt': '婶婶'}, 1),
 ('伊芙琳', 'Eveline', 'window home docks', {'eveline': '伊芙琳', 'frank': '弗兰克', 'efather': '父亲'}, 0),
 ('赛车之后', 'After the Race', 'road nightstreet yacht', {'jimmy': '吉米', 'segouin': '塞古安', 'villona': '维洛纳', 'routh': '劳思', 'farley': '法利'}, 0),
 ('两个浪子', 'Two Gallants', 'nightstreet eatinghouse', {'lenehan': '莱内汉', 'corley': '科利', 'slavey': '女仆'}, 0),
 ('寄宿舍', 'The Boarding House', 'parlour bedroom home', {'mooney': '穆尼太太', 'polly': '波莉', 'doran': '多兰先生', 'jackmooney': '杰克·穆尼'}, 0),
 ('一小片云', 'A Little Cloud', 'office nightstreet pub home', {'chandler': '小钱德勒', 'gallaher': '加拉赫', 'annie': '安妮'}, 0),
 ('对手', 'Counterparts', 'office pub nightstreet home', {'farrington': '法林顿', 'alleyne': '阿莱恩先生', 'weathers': '韦瑟斯', 'tom': '小汤姆'}, 0),
 ('泥土', 'Clay', 'laundry tram home', {'maria': '玛丽亚', 'joe': '乔', 'mrsdonnelly': '唐纳利太太'}, 0),
 ('悲痛的往事', 'A Painful Case', 'room concert park pub nightstreet', {'duffy': '达菲先生', 'sinico': '西尼科太太'}, 0),
 ('委员会办公室里的常春藤日', 'Ivy Day in the Committee Room', 'committee', {'oconnor': '奥康纳先生', 'jack': '老杰克', 'hynes': '海因斯', 'henchy': '亨奇先生', 'crofton': '克罗夫顿'}, 0),
 ('母亲', 'A Mother', 'concert parlour', {'kearney': '卡尼太太', 'kathleen': '凯瑟琳', 'holohan': '霍洛汉', 'fitzpatrick': '菲茨帕特里克先生'}, 0),
 ('圣恩', 'Grace', 'pub bedroom church nightstreet', {'kernan': '克南先生', 'mrskernan': '克南太太', 'power': '鲍尔先生', 'cunningham': '坎宁安先生', 'mccoy': '麦科伊先生', 'purdon': '珀登神父'}, 0),
 ('死者', 'The Dead', 'stair drawing supper snowstreet hotel', {'gabriel': '加布里埃尔', 'gretta': '格莉塔', 'kate': '凯特姨妈', 'julia': '朱莉娅姨妈', 'maryjane': '玛丽·简', 'lily': '莉莉', 'ivors': '艾弗斯小姐', 'browne': '布朗先生', 'freddy': '弗雷迪·马林斯', 'darcy': '达西先生'}, 0),
]
cfg = []
for i, (zh, en, bgs, chars, first) in enumerate(S, 1):
    d = root / f'work/dub/s{i:02d}'
    chunks = sorted((d / 'chunks').glob('*.txt'))
    (d / 'script').mkdir(exist_ok=True)
    cfg.append({'num': i, 'zh': zh, 'en': en, 'bgs': bgs.split(), 'chars': chars, 'first': bool(first)})
    for k, c in enumerate(chunks, 1):
        p = tpl
        part = f'这是全篇 {len(chunks)} 段里的第 {k} 段。' if len(chunks) > 1 else '这是全篇。'
        if k == len(chunks): part += '最后一个节点之后不要写结束标记。'
        rep = dict(NUM=str(i), TITLE=zh, EN=en, PART=part, FILE=f'chunks/{c.name}', SAMPLE='../../../tools/prompts/_style_sample.js',
                   BGS='、'.join(f'{b}（{BG[b]}）' for b in bgs.split()) + '；其他可用：' + '、'.join(b for b in BG if b not in bgs.split()),
                   CHARS='、'.join(f'{k2}（{v}）' for k2, v in chars.items()),
                   NARRATOR='这一篇是第一人称，叙述者是个男孩，他的台词 s 写“我”，不要 show 他。' if first else '这一篇是第三人称，没有“我”。')
        for a, b in rep.items(): p = p.replace('{' + a + '}', b)
        (d / 'script' / f'{c.stem}.prompt.md').write_text(p, encoding='utf-8')
(root / 'work/dub/dub_config.json').write_text(json.dumps(cfg, ensure_ascii=False, indent=1), encoding='utf-8')
print(len(cfg), 'stories')
