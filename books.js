// 书架目录。新增一本小说：在 books/ 下建文件夹（复制 rats-in-the-walls 的引擎），再在这里加一条。
window.BOOKS = [
  {
    path: 'rats-in-the-walls/',
    title: '墙中之鼠',
    en: 'The Rats in the Walls',
    author: 'H. P. 洛夫克拉夫特',
    year: 1924,
    from: '选自《克苏鲁神话 Ⅱ》',
    blurb: '一个美国老人买回祖上的英格兰隐修院。入住第七天，他的猫开始盯着墙看。墙里有老鼠在跑，可除了他和猫，谁也听不见。',
    tags: ['恐怖', '克苏鲁', '约 40 分钟', '2 个结局'],
    sky: ['#08121a', '#3a4945'],
    cover: '<circle cx="150" cy="70" r="22" fill="#efe8cc"/><path d="M0 250L30 214L110 206L180 210L196 232L186 300H0Z" fill="#0c1110"/><path d="M40 214V176h70v30zM96 176V96h22v80z" fill="#0c1110"/><path d="M93 96L107 70L121 96Z" fill="#0c1110"/><rect x="102" y="116" width="5" height="12" fill="#e2bd62"/><rect x="60" y="186" width="5" height="10" fill="#e2bd62"/><g fill="#c2352b"><circle cx="40" cy="272" r="2.4"/><circle cx="48" cy="272" r="2.4"/><circle cx="150" cy="284" r="2"/><circle cx="157" cy="284" r="2"/></g>'
  },
  {
    path: 'sound-and-the-fury/',
    title: '喧哗与骚动',
    en: 'The Sound and the Fury',
    author: '威廉·福克纳',
    year: 1929,
    from: '全四章 · 班吉 / 昆丁 / 杰生 / 迪尔西',
    blurb: '康普生家的四天，四个讲述者。班吉分不清过去和现在；昆丁在哈佛的最后一天扭掉了表的指针；杰生一边记账一边骗钱；复活节早晨，迪尔西说她“见过起初，也见过末了”。每条时间线一种颜色，读完可以按时间重排。',
    tags: ['意识流', '经典', '四章 · 约 3 小时', '可按时间重排'],
    sky: ['#9aa4a6', '#d9a441'],
    cover: '<path d="M0 210H200V300H0Z" fill="#5d7449"/>' + Array.from({length: 9}, (_, i) => `<rect x="${i * 24}" y="170" width="5" height="80" fill="#3a3024"/>`).join('') + '<path d="M0 190H200M0 225H200" stroke="#3a3024" stroke-width="3"/><circle cx="40" cy="186" r="6" fill="#f0e4d0"/><circle cx="96" cy="196" r="5" fill="#d9a7b8"/><circle cx="150" cy="184" r="6" fill="#f0e4d0"/><rect x="150" y="90" width="2" height="60" fill="#e8e2d0"/><path d="M152 92l20 7-20 7z" fill="#c2352b"/>'
  },
  {
    path: 'dubliners/',
    title: '都柏林人',
    en: 'Dubliners',
    author: '詹姆斯·乔伊斯',
    year: 1914,
    from: '全十五篇 · 从《姐妹们》到《死者》',
    blurb: '都柏林的十五个故事：男孩、恋人、职员、醉汉、拉票员、母亲。每一篇都停在一个突然看清自己的瞬间。最后一篇，雪落在全爱尔兰，落在所有生者和死者身上。',
    tags: ['短篇集', '经典', '十五篇 · 约 3 小时', '每篇一页'],
    sky: ['#1a2236', '#6a6a7c'],
    cover: '<rect y="230" width="200" height="70" fill="#d8dce4"/>' + [0, 1, 2, 3].map(i => `<rect x="${i * 52}" y="${120 + (i % 2) * 20}" width="48" height="${110 - (i % 2) * 20}" fill="#2a2a36"/><rect x="${i * 52 + 12}" y="${150 + (i % 2) * 20}" width="10" height="14" fill="#f1c96b"/>`).join('') + Array.from({length: 40}, (_, i) => `<circle cx="${(i * 47) % 200}" cy="${(i * 83) % 300}" r="${1 + i % 3}" fill="#fff" opacity=".8"/>`).join('')
  }
];
