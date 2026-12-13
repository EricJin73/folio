// 《都柏林人》占位美术（SVG）。同名图片放进 assets/bg/<id>.jpg、assets/char/<id>.png 即可替换。
window.ART = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const R = (a, b) => (a + rnd() * (b - a)) | 0;
  const svg = (body, defs = '') => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
  const sky = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const glow = (id, c, o = .5) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const win = (x, y, w, h, lit, frame = '#2a2420') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? '#f1c96b' : '#1d2226'}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${frame}" stroke-width="5"/>`;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-14 0V-180h28V0z"/><circle cx="0" cy="-230" r="110"/><circle cx="-90" cy="-180" r="80"/><circle cx="90" cy="-190" r="85"/><circle cx="20" cy="-300" r="80"/></g>`;
  const lamp = (x, y, h = 300) => `<rect x="${x - 5}" y="${y - h}" width="10" height="${h}" fill="#1a1a1a"/><path d="M${x - 22} ${y - h}h44l-10-40h-24z" fill="#1a1a1a"/><rect x="${x - 14}" y="${y - h - 36}" width="28" height="30" fill="#ffd98a"/><circle cx="${x}" cy="${y - h - 20}" r="120" fill="url(#lampg)"/>`;
  const lampDef = glow('lampg', '#ffd98a', .35);
  const snowfall = (n, o = .8) => Array.from({length: n}, () => `<circle cx="${R(0, 1600)}" cy="${R(0, 900)}" r="${R(2, 6)}" fill="#fff" opacity="${(o * (.4 + rnd() * .6)).toFixed(2)}"/>`).join('');
  const rain = (n) => Array.from({length: n}, () => { const x = R(0, 1600), y = R(0, 900); return `<path d="M${x} ${y}l-8 34" stroke="#b8c8d8" stroke-width="2" opacity=".45"/>`; }).join('');
  const houses = (y, c1, c2, lit = .3) => { let s = '', x = -20; while (x < 1600) { const w = R(180, 280), h = R(260, 380); s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${rnd() < .5 ? c1 : c2}"/><path d="M${x} ${y - h}h${w}" stroke="#00000044" stroke-width="8"/>`; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) s += win(x + 30 + c * (w / 2), y - h + 40 + r * 90, 50, 64, rnd() < lit); x += w + 4; } return s; };
  const interior = (wall, floor, extra, defs = '') => svg(`<rect width="1600" height="900" fill="${wall}"/><rect y="700" width="1600" height="200" fill="${floor}"/><path d="M0 700H1600" stroke="#00000055" stroke-width="6"/>${extra}`, defs);
  const fireplace = (x, w = 420, lit = true) => `<rect x="${x}" y="380" width="${w}" height="320" fill="#4a3c34"/><rect x="${x - 20}" y="360" width="${w + 40}" height="30" fill="#5a4a40"/><rect x="${x + 60}" y="460" width="${w - 120}" height="240" fill="#120c08"/>${lit ? `<path d="M${x + 120} 700q40-110 70-50q20-80 60 0q30-60 50 50z" fill="#f08a2a"/><path d="M${x + 150} 700q30-60 50-30q20-40 40 30z" fill="#ffd36a"/>` : ''}`;
  const bg = {};

  // 1 姐妹们
  bg.shopfront = svg(`<rect width="1600" height="900" fill="url(#sf-s)"/>${houses(560, '#5a4a42', '#4e4440', .1)}
<rect x="420" y="180" width="760" height="520" fill="#3a2e28"/><rect x="420" y="150" width="760" height="50" fill="#2a201c"/>
<text x="800" y="186" text-anchor="middle" font-family="serif" font-size="30" fill="#d8c8a0" letter-spacing="6">DRAPERY</text>
<rect x="470" y="240" width="380" height="320" fill="#1e2428"/><rect x="900" y="240" width="230" height="460" fill="#16120f"/>
<rect x="560" y="300" width="200" height="140" fill="#e8e0cc"/><rect x="560" y="300" width="200" height="140" fill="none" stroke="#111" stroke-width="12"/>
${[0,1,2,3,4].map(i => `<path d="M585 ${335 + i * 20}h150" stroke="#444" stroke-width="4"/>`).join('')}
<rect y="700" width="1600" height="200" fill="#5c5650"/>${Array.from({length: 16}, (_, i) => `<path d="M${i * 100} 700l-40 200" stroke="#4a4540" stroke-width="3"/>`).join('')}`, sky('sf-s', '#8a9094', '#c0c0b8'));
  bg.deathroom = interior('#2a2220', '#1a1412', `
<rect x="1080" y="120" width="300" height="420" fill="#c7a26a" opacity=".2"/><path d="M1230 120v420M1080 330h300" stroke="#2a2220" stroke-width="12"/>
<rect x="420" y="520" width="760" height="140" fill="#3a2418"/><path d="M420 520l60-50h640l60 50" fill="#4a3020"/><rect x="480" y="490" width="640" height="40" fill="#e8e0d0"/>
<ellipse cx="560" cy="500" rx="50" ry="24" fill="#d8c8b0"/>
${[360, 1240].map(x => `<rect x="${x - 6}" y="400" width="12" height="300" fill="#2a1a10"/><rect x="${x - 8}" y="350" width="16" height="50" fill="#f3e9d2"/><path d="M${x} 350q-10-24 0-40q10 16 0 40" fill="#ffcc66"/><circle cx="${x}" cy="335" r="160" fill="url(#dr-g)"/>`).join('')}
<path d="M760 180v80M730 210h60" stroke="#8a7050" stroke-width="10"/>`, glow('dr-g', '#ffcc66', .35));
  bg.parlour = interior('#4a3a34', '#2a201a', `
${fireplace(560)}<rect x="680" y="180" width="240" height="160" fill="#bcae94" opacity=".35" stroke="#7a6040" stroke-width="10"/>
<rect x="160" y="200" width="220" height="300" fill="#202a34"/><path d="M270 200v300M160 350h220" stroke="#4a3a34" stroke-width="10"/><path d="M150 190q60 160 0 330M390 190q-60 160 0 330" stroke="#6a2a2a" stroke-width="30" fill="none"/>
<path d="M1150 700v-180q0-50 70-50h160q70 0 70 50v180z" fill="#5a3a30"/><rect x="1060" y="620" width="70" height="80" fill="#3a2a20"/>
<rect x="1080" y="590" width="14" height="30" fill="#e8d8b0" opacity=".8"/><rect x="1100" y="596" width="14" height="24" fill="#c08040" opacity=".9"/>
<circle cx="770" cy="600" r="420" fill="url(#pa-g)"/>`, glow('pa-g', '#f0a040', .28));
  bg.home = interior('#5a4c40', '#33291f', `
${fireplace(980, 360)}<rect x="160" y="170" width="240" height="280" fill="#9ab0b8" opacity=".45"/><path d="M280 170v280M160 310h240" stroke="#5a4c40" stroke-width="10"/>
<rect x="420" y="560" width="440" height="24" fill="#7a5f42"/><rect x="440" y="584" width="18" height="116" fill="#5a4430"/><rect x="822" y="584" width="18" height="116" fill="#5a4430"/>
<path d="M640 120v200" stroke="#222" stroke-width="4"/><path d="M600 320h80l-15-40h-50z" fill="#d9b25a"/><circle cx="640" cy="360" r="300" fill="url(#hm-g)"/>
<rect x="520" y="530" width="40" height="30" fill="#e8e0cc"/><rect x="700" y="520" width="60" height="40" rx="8" fill="#6a5040"/>`, glow('hm-g', '#f1c96b', .3));
  // 2 偶遇
  bg.quay = svg(`<rect width="1600" height="900" fill="url(#qy-s)"/>
${Array.from({length: 7}, (_, i) => `<path d="M${180 + i * 210} 520V${R(120, 220)}" stroke="#3a342e" stroke-width="8"/><path d="M${150 + i * 210} ${R(240, 300)}h60" stroke="#3a342e" stroke-width="5"/>`).join('')}
<path d="M0 470h1600v60H0z" fill="#4a4038"/>${[0,1,2].map(i => `<path d="M${120 + i * 520} 530h380l-30 40H150z" fill="#2a2420"/>`).join('')}
<rect y="560" width="1600" height="200" fill="url(#qy-w)"/>${Array.from({length: 24}, () => `<path d="M${R(0, 1500)} ${R(580, 740)}h${R(40, 120)}" stroke="#d8e0e0" stroke-width="3" opacity=".35"/>`).join('')}
<rect y="760" width="1600" height="140" fill="#6a6056"/>${Array.from({length: 12}, (_, i) => `<rect x="${i * 140}" y="760" width="130" height="14" fill="#5a5048"/>`).join('')}
<rect x="1180" y="690" width="40" height="70" fill="#2a2420"/><rect x="1240" y="700" width="70" height="60" fill="#4a3a2a"/>`, sky('qy-s', '#b4c4cc', '#e6e2d2') + sky('qy-w', '#6a8088', '#3e5058'));
  bg.field = svg(`<rect width="1600" height="900" fill="url(#fd-s)"/><circle cx="1300" cy="160" r="70" fill="#fff6d8" opacity=".8"/>
<path d="M0 480Q500 440 900 470T1600 450V900H0Z" fill="#9aa068"/><path d="M0 560Q600 520 1600 560V900H0Z" fill="#848a52"/>
<path d="M0 620Q500 600 900 640T1600 610V700Q1100 690 700 710T0 690Z" fill="#7a9aa0"/>
<rect x="900" y="400" width="500" height="10" fill="#5a4a38"/>${Array.from({length: 9}, (_, i) => `<rect x="${910 + i * 56}" y="380" width="8" height="100" fill="#5a4a38"/>`).join('')}
${Array.from({length: 60}, () => { const x = R(0, 1600), y = R(720, 900); return `<path d="M${x} ${y}q4-30 ${R(-12, 12)}-50" stroke="#6a7040" stroke-width="3" fill="none"/>`; }).join('')}
${tree(220, 500, .8, '#6a7050')}`, sky('fd-s', '#c8d4dc', '#efeadc'));
  // 3 阿拉比
  bg.northst = svg(`<rect width="1600" height="900" fill="url(#ns-s)"/>${houses(640, '#3a3036', '#33303a', .25)}
<rect x="1360" y="260" width="240" height="380" fill="#2a2a30"/><path d="M1360 260h240" stroke="#111" stroke-width="10"/>
<rect y="640" width="1600" height="260" fill="#2e2c30"/><path d="M0 660H1600" stroke="#1a1a1c" stroke-width="8"/>
${lamp(420, 650)}${lamp(1180, 650)}`, sky('ns-s', '#2a2c44', '#6a5a6a') + lampDef);
  bg.window = interior('#3e3632', '#251e1a', `
<rect x="460" y="120" width="680" height="500" fill="url(#wn-s)"/><path d="M800 120v500M460 370h680" stroke="#3e3632" stroke-width="16"/>
${[0,1,2].map(i => `<rect x="${500 + i * 230}" y="${360 + (i % 2) * 30}" width="${R(100, 160)}" height="${R(160, 240)}" fill="#2a2830" opacity=".8"/>`).join('')}
<path d="M420 100q90 260 30 560M1180 100q-90 260-30 560" stroke="#8a7a68" stroke-width="60" fill="none" opacity=".8"/>
<rect x="420" y="620" width="760" height="40" fill="#4a3e36"/><rect x="200" y="540" width="140" height="160" fill="#3a2e26"/>
<path d="M1300 260h120v120h-120z" fill="#6a5a3a" opacity=".6"/>`, sky('wn-s', '#7a6a7a', '#d8a880'));
  bg.bazaar = interior('#1e1a22', '#141016', `
<path d="M0 0H1600L1500 120H100Z" fill="#100c12"/>${Array.from({length: 9}, (_, i) => `<path d="M${100 + i * 175} 120l60 120h-120z" fill="${i % 2 ? '#6a2a3a' : '#2a3a5a'}" opacity=".6"/>`).join('')}
${[0,1,2,3].map(i => `<rect x="${120 + i * 380}" y="420" width="300" height="280" fill="#2a2228"/><rect x="${120 + i * 380}" y="400" width="300" height="30" fill="#3a2e34"/>`).join('')}
<rect x="500" y="420" width="300" height="280" fill="#3a2e28"/><rect x="510" y="440" width="280" height="150" fill="#6a4a2a"/>
${Array.from({length: 7}, (_, i) => `<rect x="${525 + i * 36}" y="${470 + (i % 3) * 30}" width="22" height="50" fill="${['#c8a060', '#8ab0c0', '#d8c8b0'][i % 3]}"/>`).join('')}
<circle cx="650" cy="380" r="260" fill="url(#bz-g)"/><rect x="630" y="330" width="40" height="40" fill="#ffd98a"/>
<text x="800" y="90" text-anchor="middle" font-family="serif" font-size="44" fill="#b08a5a" opacity=".6" letter-spacing="12">ARABY</text>`, glow('bz-g', '#ffd98a', .3));
  bg.tram = interior('#5a4632', '#2a2018', `
${[0,1,2,3].map(i => `<rect x="${120 + i * 360}" y="160" width="300" height="260" fill="url(#tr-s)"/>`).join('')}
${Array.from({length: 4}, (_, i) => `<path d="M${130 + i * 360} 300h280" stroke="#2a2018" stroke-width="10"/>`).join('')}
<rect y="460" width="1600" height="80" fill="#6a3424"/><rect y="440" width="1600" height="24" fill="#8a5a3a"/>
${Array.from({length: 10}, (_, i) => `<path d="M${80 + i * 160} 120v-40" stroke="#c9a24a" stroke-width="5"/><circle cx="${80 + i * 160}" cy="132" r="12" fill="none" stroke="#c9a24a" stroke-width="5"/>`).join('')}
<path d="M0 100H1600" stroke="#c9a24a" stroke-width="8"/>`, sky('tr-s', '#5a6a7a', '#8a9aa4'));
  // 4 伊芙琳
  bg.docks = svg(`<rect width="1600" height="900" fill="url(#dk-s)"/>
<path d="M700 520V300h700v220z" fill="#1e2226"/><rect x="900" y="180" width="80" height="140" fill="#2a1a1a"/><rect x="900" y="180" width="80" height="30" fill="#8a2a22"/>
<rect x="1100" y="200" width="80" height="120" fill="#2a1a1a"/><rect x="1100" y="200" width="80" height="30" fill="#8a2a22"/>
${Array.from({length: 10}, (_, i) => `<circle cx="${760 + i * 60}" cy="400" r="10" fill="#ffd98a" opacity=".7"/>`).join('')}
<path d="M700 520L620 560H1480L1400 520Z" fill="#14181c"/><path d="M500 640L800 470" stroke="#3a3430" stroke-width="12"/>
<rect y="560" width="1600" height="100" fill="#2a3a40"/><rect y="640" width="1600" height="260" fill="#4a4440"/>
${Array.from({length: 40}, () => { const x = R(0, 1600), y = R(660, 860); return `<ellipse cx="${x}" cy="${y}" rx="14" ry="18" fill="#1a1816"/><rect x="${x - 16}" y="${y + 10}" width="32" height="50" rx="10" fill="#22201e"/>`; }).join('')}
<path d="M1000 170q-30-80 40-140q-40 80 20 140" fill="#b8b8b8" opacity=".5"/>`, sky('dk-s', '#3a4454', '#8a8a90'));
  // 5 赛车之后
  bg.road = svg(`<rect width="1600" height="900" fill="url(#rd-s)"/><path d="M0 520Q800 480 1600 520V900H0Z" fill="#8a9a6a"/>
<path d="M620 520L0 900H1600L980 520Z" fill="#b0a690"/><path d="M800 520v380" stroke="#e8e0cc" stroke-width="6" stroke-dasharray="40 40"/>
${Array.from({length: 20}, (_, i) => `<g transform="translate(${i < 10 ? 40 + i * 50 : 1100 + (i - 10) * 50} ${560 + (i % 3) * 14})"><ellipse cx="0" cy="0" rx="12" ry="15" fill="#2a2420"/><rect x="-14" y="10" width="28" height="44" rx="8" fill="${['#3a3a4a', '#5a3a2a', '#2a3a2a'][i % 3]}"/></g>`).join('')}
<g transform="translate(700 650)"><rect x="0" y="0" width="300" height="70" rx="20" fill="#2a4a8a"/><rect x="80" y="-30" width="120" height="40" rx="10" fill="#1a2a4a"/><circle cx="60" cy="80" r="36" fill="#111"/><circle cx="240" cy="80" r="36" fill="#111"/></g>
<path d="M600 700h80M620 730h60" stroke="#f0e8d8" stroke-width="4" opacity=".6"/>`, sky('rd-s', '#a8c0d4', '#e8e8dc'));
  bg.yacht = interior('#3a2a20', '#22180f', `
<path d="M0 0H1600V120Q800 180 0 120Z" fill="#2a1c14"/>
${[300, 800, 1300].map(x => `<circle cx="${x}" cy="260" r="60" fill="#0e1a2a" stroke="#c9a24a" stroke-width="10"/>`).join('')}
<rect x="380" y="540" width="840" height="40" fill="#2a4a2a"/><rect x="420" y="580" width="30" height="120" fill="#3a2a1a"/><rect x="1150" y="580" width="30" height="120" fill="#3a2a1a"/>
${Array.from({length: 9}, () => `<rect x="${R(440, 1140)}" y="${R(520, 548)}" width="40" height="56" rx="4" fill="#f4eede" transform="rotate(${R(-30, 30)} 800 560)"/>`).join('')}
${[0,1,2].map(i => `<rect x="${560 + i * 220}" y="480" width="24" height="60" fill="#c8dce0" opacity=".6"/>`).join('')}
<path d="M800 120v120" stroke="#222" stroke-width="4"/><circle cx="800" cy="270" r="30" fill="#ffd98a"/><circle cx="800" cy="300" r="440" fill="url(#yc-g)"/>`, glow('yc-g', '#ffd98a', .3));
  // 6 两个浪子
  bg.nightstreet = svg(`<rect width="1600" height="900" fill="url(#nt-s)"/>${houses(620, '#2c2a32', '#34303a', .35)}
<rect y="620" width="1600" height="280" fill="#26262c"/>${Array.from({length: 18}, () => `<ellipse cx="${R(0, 1600)}" cy="${R(660, 880)}" rx="${R(40, 120)}" ry="6" fill="#ffd98a" opacity=".12"/>`).join('')}
${lamp(300, 640)}${lamp(900, 640)}${lamp(1450, 640)}
<path d="M560 640v-140h40v140M540 500h80" fill="#3a3a40" stroke="#1a1a1e" stroke-width="10"/>`, sky('nt-s', '#141828', '#3a3a50') + lampDef);
  bg.eatinghouse = interior('#4a3a2a', '#2a1e14', `
<rect x="120" y="140" width="380" height="300" fill="#1a2030"/><text x="310" y="250" text-anchor="middle" font-family="serif" font-size="40" fill="#c8a060" opacity=".6">REFRESHMENT</text>
<rect x="600" y="420" width="900" height="280" fill="#3a2a1c"/><rect x="600" y="400" width="900" height="30" fill="#6a5038"/>
${[0,1,2].map(i => `<rect x="${680 + i * 260}" y="340" width="120" height="60" rx="8" fill="#d8d0c0"/>`).join('')}
<rect x="160" y="560" width="320" height="20" fill="#5a4030"/><rect x="260" y="530" width="100" height="30" rx="14" fill="#e8e0d0"/><rect x="290" y="520" width="40" height="20" fill="#8a5a2a"/>
<path d="M800 100v120" stroke="#222" stroke-width="4"/><circle cx="800" cy="240" r="26" fill="#ffd98a"/><circle cx="800" cy="260" r="360" fill="url(#eh-g)"/>`, glow('eh-g', '#ffd98a', .25));
  // 7 寄宿舍
  bg.bedroom = interior('#3a3e48', '#1e2026', `
<rect x="1040" y="140" width="280" height="380" fill="url(#bd-s)"/><path d="M1180 140v380M1040 330h280" stroke="#3a3e48" stroke-width="12"/>
<rect x="200" y="500" width="620" height="200" fill="#5a5e6a"/><rect x="200" y="470" width="620" height="50" fill="#e8e4dc"/><rect x="180" y="360" width="40" height="340" fill="#2a2e36"/><rect x="800" y="420" width="40" height="280" fill="#2a2e36"/>
<rect x="900" y="520" width="100" height="180" fill="#4a3a30"/><path d="M920 520h60v-40h-60z" fill="#e8e0cc"/><circle cx="950" cy="470" r="14" fill="#ffd98a"/><circle cx="950" cy="480" r="200" fill="url(#bd-g)"/>`, sky('bd-s', '#9ab0c4', '#dce4ea') + glow('bd-g', '#ffd98a', .25));
  // 8 一小片云、9 对手
  bg.office = interior('#5a5446', '#2e2a22', `
<rect x="1100" y="120" width="320" height="400" fill="url(#of-s)"/><path d="M1260 120v400M1100 320h320" stroke="#5a5446" stroke-width="12"/>
<path d="M180 460h680l40 60H140z" fill="#5a3e28"/><rect x="180" y="520" width="20" height="180" fill="#3a2a1a"/><rect x="820" y="520" width="20" height="180" fill="#3a2a1a"/>
${[0,1,2,3].map(i => `<rect x="${240 + i * 150}" y="${440 - i * 6}" width="110" height="${22 + i * 6}" fill="#e8e0cc" stroke="#9a8a6a" stroke-width="2"/>`).join('')}
${Array.from({length: 4}, (_, r) => Array.from({length: 6}, (_, c) => `<rect x="${140 + c * 120}" y="${120 + r * 70}" width="100" height="56" fill="${['#5a2a22', '#2a3a2a', '#3a2a1a'][(r + c) % 3]}"/>`).join('')).join('')}
<rect x="1500" y="420" width="60" height="280" fill="#3a3024"/>`, sky('of-s', '#8a9098', '#c8c8c0'));
  bg.pub = interior('#3a281c', '#20160e', `
<rect x="0" y="120" width="1600" height="300" fill="#2a1c12"/>${Array.from({length: 3}, (_, r) => `<path d="M60 ${200 + r * 90}H1540" stroke="#5a3a22" stroke-width="8"/>${Array.from({length: 26}, (_, i) => `<rect x="${80 + i * 56}" y="${150 + r * 90}" width="${R(18, 30)}" height="${R(36, 48)}" fill="${['#3a6a3a', '#8a5a2a', '#c8a060', '#5a2a1a'][R(0, 4)]}" opacity=".85"/>`).join('')}`).join('')}
<rect x="300" y="420" width="380" height="140" fill="#c8d0d4" opacity=".25" stroke="#8a6a3a" stroke-width="10"/>
<rect x="0" y="540" width="1600" height="160" fill="#4a2e1a"/><rect x="0" y="520" width="1600" height="30" fill="#7a5030"/>
${[0,1,2,3,4].map(i => `<rect x="${200 + i * 260}" y="470" width="34" height="50" rx="4" fill="#2a1a10"/><rect x="${200 + i * 260}" y="470" width="34" height="12" fill="#f4eede"/>`).join('')}
<circle cx="800" cy="300" r="520" fill="url(#pb-g)"/>`, glow('pb-g', '#ffc870', .22));
  bg.bar = bg.pub;
  // 10 泥土
  bg.laundry = interior('#6a6458', '#3a362e', `
<rect x="120" y="120" width="1360" height="300" fill="#8a8a80" opacity=".5"/>${Array.from({length: 6}, (_, i) => `<rect x="${160 + i * 220}" y="160" width="160" height="220" fill="#c8ccc4" opacity=".6"/>`).join('')}
<rect x="200" y="540" width="1200" height="30" fill="#7a5f42"/><rect x="220" y="570" width="24" height="130" fill="#5a4430"/><rect x="1356" y="570" width="24" height="130" fill="#5a4430"/>
${[0,1,2,3,4,5].map(i => `<rect x="${260 + i * 180}" y="500" width="70" height="40" rx="6" fill="#e8e0cc"/><rect x="${280 + i * 180}" y="490" width="30" height="16" fill="#a86a3a"/>`).join('')}
<path d="M0 470H1600" stroke="#5a5040" stroke-width="4"/>${Array.from({length: 8}, (_, i) => `<path d="M${100 + i * 200} 470v60h60v-60" fill="#f4eede" opacity=".8"/>`).join('')}
${Array.from({length: 10}, () => `<ellipse cx="${R(100, 1500)}" cy="${R(60, 300)}" rx="${R(80, 200)}" ry="${R(20, 50)}" fill="#fff" opacity=".12"/>`).join('')}`);
  // 11 悲痛的往事
  bg.room = interior('#c8c0ae', '#7a6a54', `
<rect x="140" y="160" width="260" height="360" fill="url(#rm-s)"/><path d="M270 160v360M140 340h260" stroke="#c8c0ae" stroke-width="12"/>
<rect x="520" y="150" width="440" height="550" fill="#8a7454"/>${Array.from({length: 5}, (_, r) => `<path d="M520 ${250 + r * 100}H960" stroke="#6a5434" stroke-width="10"/>${Array.from({length: 14}, (_, i) => `<rect x="${530 + i * 30}" y="${190 + r * 100}" width="${R(18, 26)}" height="${R(50, 60)}" fill="${['#3a3a3a', '#5a2a22', '#2a3a4a', '#6a5a3a'][R(0, 4)]}"/>`).join('')}`).join('')}
<rect x="1060" y="520" width="440" height="180" fill="#2a2a2a"/><rect x="1060" y="500" width="440" height="30" fill="#e8e4dc"/><path d="M1060 700V420M1500 700V460" stroke="#1a1a1a" stroke-width="10"/>
<rect x="1080" y="300" width="60" height="70" fill="#e8e0cc" stroke="#3a3a3a" stroke-width="4"/>`, sky('rm-s', '#a8b4b8', '#d8dcd4'));
  bg.concert = interior('#5a3a3a', '#2a1a1a', `
<path d="M300 120h1000v380H300z" fill="#1a1416"/><path d="M260 100h1080l-40 40H300z" fill="#8a6a3a"/>
<path d="M260 100q40 260 0 420M1340 100q-40 260 0 420" stroke="#7a1a22" stroke-width="80" fill="none"/>
<rect x="300" y="480" width="1000" height="40" fill="#4a3424"/><rect x="620" y="360" width="200" height="120" fill="#141010"/><path d="M620 360l200 0 30 -20H650z" fill="#222"/>
${Array.from({length: 3}, (_, r) => Array.from({length: 14}, (_, i) => `<rect x="${110 + i * 100}" y="${590 + r * 70}" width="80" height="50" rx="8" fill="#6a2a2a"/>`).join('')).join('')}
<circle cx="800" cy="300" r="500" fill="url(#ct-g)"/>`, glow('ct-g', '#ffd98a', .18));
  bg.park = svg(`<rect width="1600" height="900" fill="url(#pk-s)"/>${Array.from({length: 40}, () => `<circle cx="${R(0, 1600)}" cy="${R(0, 360)}" r="2" fill="#fff" opacity=".5"/>`).join('')}
<path d="M0 560Q300 420 700 480T1600 420V900H0Z" fill="#141a18"/>${Array.from({length: 30}, () => `<circle cx="${R(0, 1600)}" cy="${R(600, 640)}" r="3" fill="#ffd98a" opacity=".6"/>`).join('')}
<path d="M0 700Q600 600 1600 680V900H0Z" fill="#0c100e"/>${tree(240, 720, 1.2, '#070a08')}${tree(1380, 700, 1.4, '#070a08')}
<path d="M600 900Q760 760 1100 700" stroke="#2a2a26" stroke-width="40" fill="none"/>`, sky('pk-s', '#0a0e1a', '#2a3040'));
  // 12 常春藤日
  bg.committee = interior('#3a3630', '#22201a', `
<rect x="1100" y="160" width="280" height="340" fill="#141a24"/><path d="M1240 160v340M1100 330h280" stroke="#3a3630" stroke-width="12"/>${rain(40).replace(/<path/g, '<path transform="translate(0 0)"').slice(0, 0)}
${Array.from({length: 20}, () => `<path d="M${R(1110, 1370)} ${R(170, 480)}l-6 26" stroke="#8aa0b8" stroke-width="2" opacity=".6"/>`).join('')}
${fireplace(300, 380)}<rect x="760" y="520" width="520" height="24" fill="#5a4430"/><rect x="780" y="544" width="18" height="156" fill="#3a2a1a"/><rect x="1240" y="544" width="18" height="156" fill="#3a2a1a"/>
${[0,1,2].map(i => `<rect x="${820 + i * 120}" y="480" width="60" height="40" fill="#e8e0cc" opacity=".8"/>`).join('')}<rect x="1150" y="470" width="14" height="50" fill="#f3e9d2"/><path d="M1157 470q-6-16 0-26q6 10 0 26" fill="#ffcc66"/>
${[0,1,2].map(i => `<rect x="${860 + i * 90}" y="430" width="22" height="50" fill="#3a2a1a"/>`).join('')}
<circle cx="490" cy="600" r="400" fill="url(#cm-g)"/><path d="M600 240q20-20 40 0t40 0" stroke="#3a6a2a" stroke-width="10" fill="none"/>`, glow('cm-g', '#f08a2a', .3));
  // 14 圣恩
  bg.church = interior('#6a5e50', '#3a3026', `
${[300, 800, 1300].map(x => `<path d="M${x - 90} 520V240q90-140 180 0v280z" fill="url(#ch-w)"/><path d="M${x} 100v420M${x - 90} 360h180" stroke="#6a5e50" stroke-width="8"/>`).join('')}
${Array.from({length: 4}, (_, r) => `<rect x="80" y="${560 + r * 40}" width="620" height="26" fill="#4a3424"/><rect x="900" y="${560 + r * 40}" width="620" height="26" fill="#4a3424"/>`).join('')}
${[680, 920].map(x => `<rect x="${x - 6}" y="420" width="12" height="80" fill="#f3e9d2"/><path d="M${x} 420q-8-20 0-32q8 12 0 32" fill="#ffcc66"/>`).join('')}
<path d="M760 300h80v-60h-80z" fill="#c9a24a" opacity=".5"/><circle cx="800" cy="400" r="460" fill="url(#ch-g)"/>`, sky('ch-w', '#c8a8d8', '#6a8ab8') + glow('ch-g', '#ffd98a', .2));
  // 15 死者
  bg.stair = interior('#5a4038', '#2e2018', `
<path d="M900 700L1300 160H1460L1060 700Z" fill="#4a3026"/>${Array.from({length: 10}, (_, i) => `<path d="M${1060 + i * 40} ${700 - i * 54}h160" stroke="#2a1a12" stroke-width="6"/>`).join('')}
<path d="M940 700L1340 160" stroke="#8a6040" stroke-width="10"/><rect x="200" y="220" width="220" height="480" fill="#2a1a14"/><rect x="214" y="234" width="192" height="452" fill="#1a1a2a"/>
${snowfall(20, .6).replace(/cx="(\d+)"/g, (m, x) => `cx="${214 + (x % 192)}"`).replace(/cy="(\d+)"/g, (m, y) => `cy="${234 + (y % 452)}"`)}
<rect x="520" y="400" width="180" height="300" fill="#3a2a22"/>${[0,1,2,3].map(i => `<path d="M${540 + i * 40} 420v-60" stroke="#6a5a4a" stroke-width="6"/>`).join('')}
<circle cx="760" cy="180" r="300" fill="url(#st-g)"/><rect x="740" y="120" width="40" height="50" fill="#ffd98a"/>`, glow('st-g', '#ffd98a', .3));
  bg.drawing = interior('#6a4a40', '#3a2620', `
<rect x="140" y="400" width="420" height="200" fill="#1a1210"/><rect x="140" y="380" width="420" height="30" fill="#2a1a14"/><path d="M160 410h380" stroke="#f4eede" stroke-width="20" stroke-dasharray="14 6"/>
<rect x="250" y="240" width="160" height="140" fill="#d8c8a0" opacity=".35" stroke="#8a6a3a" stroke-width="8"/>
${[0,1,2].map(i => `<path d="M${700 + i * 240} 120v80" stroke="#222" stroke-width="4"/><path d="M${660 + i * 240} 200h80l-10 30h-60z" fill="#d9b25a"/><circle cx="${700 + i * 240}" cy="230" r="220" fill="url(#dw-g)"/>`).join('')}
${Array.from({length: 10}, (_, i) => { const x = 680 + (i % 5) * 170, y = 560 + ((i / 5) | 0) * 60; return `<ellipse cx="${x}" cy="${y}" rx="16" ry="20" fill="#2a1a14"/><path d="M${x - 30} ${y + 120}l12-100h36l12 100z" fill="${['#6a2a3a', '#2a3a5a', '#1a1a1a', '#5a5a3a'][i % 4]}"/>`; }).join('')}`, glow('dw-g', '#ffd98a', .25));
  bg.supper = interior('#5a4a40', '#2e2418', `
${Array.from({length: 20}, (_, i) => `<path d="M${i * 80} 0V700" stroke="#4e4038" stroke-width="20"/>`).join('')}
<rect x="120" y="560" width="1360" height="40" fill="#3a2418"/><rect x="120" y="530" width="1360" height="40" fill="#f2ece0"/>
<ellipse cx="420" cy="520" rx="110" ry="40" fill="#8a5a2a"/><ellipse cx="420" cy="500" rx="80" ry="34" fill="#b0702a"/>
<ellipse cx="1180" cy="520" rx="100" ry="36" fill="#d8a8a0"/><rect x="1120" y="490" width="120" height="30" rx="14" fill="#c88a80"/>
<ellipse cx="800" cy="510" rx="70" ry="44" fill="#4a2a1a"/><path d="M780 470q20-30 40 0" stroke="#3a6a2a" stroke-width="8" fill="none"/>
${[600, 680, 920, 1000].map((x, i) => `<rect x="${x}" y="470" width="30" height="60" rx="4" fill="${['#3a6a3a', '#8a2a2a', '#c8a060', '#2a2a2a'][i]}"/>`).join('')}
${[280, 560, 1040, 1320].map(x => `<ellipse cx="${x}" cy="525" rx="40" ry="10" fill="#e8e0d0" opacity=".8"/>`).join('')}
<path d="M800 100v200" stroke="#222" stroke-width="4"/><path d="M720 300h160l-40-60h-80z" fill="#d9b25a"/><circle cx="800" cy="360" r="460" fill="url(#sp-g)"/>`, glow('sp-g', '#f1c96b', .28));
  bg.snowstreet = svg(`<rect width="1600" height="900" fill="url(#ss-s)"/>${houses(640, '#2a2a36', '#323240', .3)}
<rect y="620" width="1600" height="280" fill="#d8dce4"/><path d="M0 620H1600" stroke="#b8c0cc" stroke-width="10"/>
${Array.from({length: 20}, (_, i) => `<rect x="${i * 80}" y="${R(300, 600)}" width="80" height="8" fill="#e8ecf2" opacity=".9"/>`).join('').slice(0, 0)}
${lamp(380, 640)}${lamp(1220, 640)}
<g transform="translate(700 560)"><rect x="0" y="0" width="240" height="120" rx="16" fill="#1a1a20"/><circle cx="50" cy="130" r="40" fill="none" stroke="#1a1a20" stroke-width="10"/><circle cx="200" cy="130" r="40" fill="none" stroke="#1a1a20" stroke-width="10"/><rect x="-140" y="40" width="120" height="60" rx="20" fill="#2a2420"/></g>
${snowfall(140)}`, sky('ss-s', '#141826', '#4a4a5c') + lampDef);
  bg.hotel = interior('#3a3440', '#1e1a22', `
<rect x="960" y="100" width="420" height="520" fill="url(#ht-s)"/>${snowfall(60).replace(/cx="(\d+)"/g, (m, x) => `cx="${960 + (x % 420)}"`).replace(/cy="(\d+)"/g, (m, y) => `cy="${100 + (y % 520)}"`)}
<path d="M1170 100v520M960 360h420" stroke="#3a3440" stroke-width="14"/><path d="M920 80q70 300 20 560M1420 80q-70 300-20 560" stroke="#5a2a3a" stroke-width="60" fill="none" opacity=".9"/>
<rect x="160" y="520" width="580" height="180" fill="#4a4250"/><rect x="160" y="490" width="580" height="44" fill="#e8e4ec" opacity=".7"/><rect x="140" y="360" width="40" height="340" fill="#2a2430"/>
<path d="M1000 620L760 900H1600L1400 620Z" fill="#c8d0e0" opacity=".08"/><rect x="780" y="560" width="110" height="140" fill="#2a2430"/>`, sky('ht-s', '#1a2236', '#3a4a66'));

  // ---------- 角色 ----------
  const person = (o) => {
    const sh = Math.min(500, o.hy + o.ry + 34), dy = sh - 500;
    const k = o.kid ? `transform="translate(${200 - 200 * o.kid} ${800 - 800 * o.kid}) scale(${o.kid})"` : '';
    return `<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg-${o.id}" x1="0" x2="1"><stop offset="0" stop-color="${o.lit}"/><stop offset=".45" stop-color="${o.coat}"/><stop offset="1" stop-color="${o.dark}"/></linearGradient></defs><g ${k}>
${o.back || ''}
<path d="M${200 - o.w} 800V${610 + dy}Q${200 - o.w} ${512 + dy} ${200 - o.w * .5} ${sh}L${200 + o.w * .5} ${sh}Q${200 + o.w} ${512 + dy} ${200 + o.w} ${610 + dy}V800Z" fill="url(#cg-${o.id})"/><path d="M${200 - o.w + 14} 640Q${200 - o.w + 8} 720 ${200 - o.w + 18} 800M${200 + o.w - 14} 640Q${200 + o.w - 8} 720 ${200 + o.w - 18} 800" stroke="${o.dark}" stroke-width="6" fill="none" opacity=".6"/>
<g transform="translate(0 ${dy})">${o.collar || `<path d="M200 492l-40 10 40 100 40-100z" fill="${o.shirt}"/>`}</g>
<path d="M174 ${o.hy + o.ry - 16}h52l6 ${sh + 6 - o.hy - o.ry + 16}h-64z" fill="${o.skinD}"/>
<ellipse cx="200" cy="${o.hy}" rx="${o.rx}" ry="${o.ry}" fill="${o.skin}"/>
<path d="M200 ${o.hy - o.ry}A${o.rx} ${o.ry} 0 0 1 200 ${o.hy + o.ry}Q${200 + o.rx * .4} ${o.hy} 200 ${o.hy - o.ry}Z" fill="${o.skinD}" opacity=".6"/>
<ellipse cx="${200 - o.rx * .36}" cy="${o.hy - 2}" rx="6" ry="4.5" fill="#1a1410"/><ellipse cx="${200 + o.rx * .36}" cy="${o.hy - 2}" rx="6" ry="4.5" fill="#1a1410"/>
<path d="M${200 - o.rx * .52} ${o.hy - 18}h${o.rx * .32}M${200 + o.rx * .2} ${o.hy - 18}h${o.rx * .32}" stroke="${o.brow}" stroke-width="5" stroke-linecap="round"/>
<path d="M196 ${o.hy + 4}q-6 20 6 22" stroke="${o.skinD}" stroke-width="4" fill="none"/>
<path d="M188 ${o.hy + o.ry * .5}q12 ${o.smile || 4} 24 0" stroke="#5a2e26" stroke-width="4" fill="none"/>
${o.hair || ''}${o.extra || ''}</g></svg>`;
  };
  const mix = (hex, t) => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
  const SK = {pale: {skin: '#efd2bc', skinD: '#c9a088'}, fair: {skin: '#e6bea2', skinD: '#ba8e74'}, ruddy: {skin: '#e2a68e', skinD: '#b47862'}, olive: {skin: '#d6aa84', skinD: '#a87e5c'}};
  // 发型和配饰
  const H = {
    short: (o, c) => `<path d="M${200 - o.rx} ${o.hy - 6}Q${200 - o.rx - 4} ${o.hy - o.ry - 14} 200 ${o.hy - o.ry - 8}Q${200 + o.rx + 4} ${o.hy - o.ry - 14} ${200 + o.rx} ${o.hy - 6}Q${200 + o.rx * .7} ${o.hy - o.ry * .55} 200 ${o.hy - o.ry * .62}Q${200 - o.rx * .7} ${o.hy - o.ry * .55} ${200 - o.rx} ${o.hy - 6}Z" fill="${c}"/>`,
    parted: (o, c) => `<path d="M${200 - o.rx} ${o.hy}Q${200 - o.rx - 6} ${o.hy - o.ry - 16} ${200 - 10} ${o.hy - o.ry - 8}Q${200 + o.rx + 8} ${o.hy - o.ry - 10} ${200 + o.rx} ${o.hy - 4}Q${200 + o.rx * .5} ${o.hy - o.ry * .7} ${200 - 20} ${o.hy - o.ry * .62}Q${200 - o.rx * .8} ${o.hy - o.ry * .4} ${200 - o.rx} ${o.hy}Z" fill="${c}"/>`,
    bald: (o, c) => `<path d="M${200 - o.rx - 2} ${o.hy + 6}q2-40 18-56M${200 + o.rx + 2} ${o.hy + 6}q-2-40-18-56" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>`,
    bun: (o, c) => `<circle cx="200" cy="${o.hy - o.ry - 10}" r="${o.rx * .45}" fill="${c}"/><path d="M${200 - o.rx - 4} ${o.hy + 4}Q${200 - o.rx - 6} ${o.hy - o.ry - 10} 200 ${o.hy - o.ry - 6}Q${200 + o.rx + 6} ${o.hy - o.ry - 10} ${200 + o.rx + 4} ${o.hy + 4}Q${200 + o.rx * .6} ${o.hy - o.ry * .5} 200 ${o.hy - o.ry * .55}Q${200 - o.rx * .6} ${o.hy - o.ry * .5} ${200 - o.rx - 4} ${o.hy + 4}Z" fill="${c}"/>`,
    long: (o, c) => H.bun(o, c).replace(/<circle[^>]*>/, '') + `<path d="M${200 - o.rx - 2} ${o.hy}q-14 110 6 170M${200 + o.rx + 2} ${o.hy}q14 110-6 170" stroke="${c}" stroke-width="26" fill="none" stroke-linecap="round"/>`,
    plait: (o, c) => H.bun(o, c).replace(/<circle[^>]*>/, '') + `<path d="M${200 + o.rx - 6} ${o.hy + 10}q30 80 10 170" stroke="${c}" stroke-width="22" fill="none" stroke-dasharray="20 6" stroke-linecap="round"/>`,
  };
  const X = {
    tache: (o, c) => `<path d="M${200 - 30} ${o.hy + o.ry * .36}q30-16 60 0" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    beard: (o, c) => `<path d="M${200 - o.rx + 6} ${o.hy + 10}Q${200 - o.rx + 10} ${o.hy + o.ry + 30} 200 ${o.hy + o.ry + 34}Q${200 + o.rx - 10} ${o.hy + o.ry + 30} ${200 + o.rx - 6} ${o.hy + 10}Q200 ${o.hy + o.ry * .9} ${200 - o.rx + 6} ${o.hy + 10}Z" fill="${c}"/>` + X.tache(o, c),
    specs: (o) => `<circle cx="${200 - o.rx * .36}" cy="${o.hy - 2}" r="15" fill="none" stroke="#2a2a2a" stroke-width="4"/><circle cx="${200 + o.rx * .36}" cy="${o.hy - 2}" r="15" fill="none" stroke="#2a2a2a" stroke-width="4"/><path d="M${200 - o.rx * .36 + 15} ${o.hy - 2}h${o.rx * .72 - 30}" stroke="#2a2a2a" stroke-width="4"/>`,
    bowler: (o, c = '#1a1a1a') => `<ellipse cx="200" cy="${o.hy - o.ry * .62}" rx="${o.rx + 26}" ry="14" fill="${c}"/><path d="M${200 - o.rx + 4} ${o.hy - o.ry * .6}Q${200 - o.rx + 4} ${o.hy - o.ry - 60} 200 ${o.hy - o.ry - 62}Q${200 + o.rx - 4} ${o.hy - o.ry - 60} ${200 + o.rx - 4} ${o.hy - o.ry * .6}Z" fill="${c}"/>`,
    tophat: (o, c = '#141414') => `<ellipse cx="200" cy="${o.hy - o.ry * .62}" rx="${o.rx + 28}" ry="14" fill="${c}"/><rect x="${200 - o.rx + 10}" y="${o.hy - o.ry - 110}" width="${o.rx * 2 - 20}" height="${o.ry * .4 + 110}" fill="${c}"/><rect x="${200 - o.rx + 10}" y="${o.hy - o.ry * .78}" width="${o.rx * 2 - 20}" height="12" fill="#3a3a3a"/>`,
    cap: (o, c = '#4a4438') => `<path d="M${200 - o.rx - 6} ${o.hy - o.ry * .5}Q200 ${o.hy - o.ry - 40} ${200 + o.rx + 8} ${o.hy - o.ry * .55}L${200 + o.rx + 40} ${o.hy - o.ry * .42}Q200 ${o.hy - o.ry * .3} ${200 - o.rx - 6} ${o.hy - o.ry * .5}Z" fill="${c}"/>`,
    bonnet: (o, c = '#2a2a2a') => `<path d="M${200 - o.rx - 14} ${o.hy + 20}Q${200 - o.rx - 20} ${o.hy - o.ry - 34} 200 ${o.hy - o.ry - 30}Q${200 + o.rx + 20} ${o.hy - o.ry - 34} ${200 + o.rx + 14} ${o.hy + 20}Q${200 + o.rx} ${o.hy - o.ry * .5} 200 ${o.hy - o.ry * .55}Q${200 - o.rx} ${o.hy - o.ry * .5} ${200 - o.rx - 14} ${o.hy + 20}Z" fill="${c}"/>`,
    flower: (o) => `<circle cx="${200 + o.rx * .7}" cy="${o.hy - o.ry * .75}" r="12" fill="#e8b0c0"/><circle cx="${200 + o.rx * .5}" cy="${o.hy - o.ry * .85}" r="9" fill="#f4eede"/>`,
  };
  const C = {
    priest: '<path d="M200 492l-34 8h68z" fill="#111"/><rect x="176" y="486" width="48" height="16" fill="#f4f4f0"/>',
    shawl: (c) => `<path d="M120 500Q200 560 280 500L320 640Q200 700 80 640Z" fill="${c}"/>`,
    lace: '<path d="M150 496q50 30 100 0l-10 26q-40 20-80 0z" fill="#f4eede"/>',
    cravat: (c) => `<path d="M200 492l-30 10 30 80 30-80z" fill="#f2eee4"/><path d="M188 500h24l-6 34h-12z" fill="${c}"/>`,
    bow: (c) => `<path d="M200 492l-30 10 30 80 30-80z" fill="#f2eee4"/><path d="M178 500l22 10 22-10v22l-22-10-22 10z" fill="${c}"/>`,
  };
  const ch = {};
  // 定义角色：[id, 衣服颜色, 肤色, 发型, 发色, {选项}]
  const P = (id, coat, skin, hair, hc, o = {}) => {
    const g = o.f ? {w: 130, rx: 60, ry: 76, hy: 340} : {w: 150, rx: 62, ry: 80, hy: 335};
    const b = Object.assign({id, coat, lit: mix(coat, .25), dark: mix(coat, -.45), shirt: o.shirt || (o.f ? mix(coat, .5) : '#ece6d8'), ...SK[skin], brow: hc === '#e8e4dc' || hc === '#b8b4ac' ? '#8a8478' : mix(hc, -.2), smile: 2}, g, o);
    const head = H[hair] ? H[hair](b, hc) : '';
    b.hair = (o.hat && (o.hat === 'bonnet') ? '' : head) + (o.x || []).map(k => X[k](b, hc)).join('') + (o.hat ? X[o.hat](b, o.hatc) : '') + (o.flower ? X.flower(b) : '');
    if (o.collar === 'priest') b.collar = C.priest; else if (o.collar === 'lace') b.collar = C.lace; else if (o.cravat) b.collar = C.cravat(o.cravat); else if (o.bow) b.collar = C.bow(o.bow);
    if (o.shawl) b.back = C.shawl(o.shawl);
    ch[id] = person(b);
  };
  const BRN = '#4a3020', BLK = '#1e1814', GRY = '#b8b4ac', WHT = '#e8e4dc', RED = '#9a4a22', FAIR = '#c8a060', DK = '#2e2418';
  // 1
  P('cotter', '#4a4438', 'ruddy', 'bald', GRY, {x: ['tache'], smile: -2});
  P('aunt', '#3a3040', 'fair', 'bun', '#6a5a4a', {f: 1, shawl: '#5a4a5a'});
  P('uncle', '#3a3a3a', 'ruddy', 'parted', '#5a4a3a', {x: ['tache'], smile: 6});
  P('eliza', '#1a1a1a', 'pale', 'bun', GRY, {f: 1, hy: 350, smile: -4, collar: 'lace'});
  P('nannie', '#1a1a1e', 'pale', 'bun', WHT, {f: 1, kid: .9, smile: -2, x: []});
  P('flynn', '#141414', 'pale', 'bald', WHT, {collar: 'priest', smile: -6, rx: 66});
  // 2
  P('mahony', '#5a5040', 'fair', 'short', RED, {kid: .72, smile: 10, hat: 'cap', hatc: '#4a4a3a'});
  P('oldman', '#3a3a30', 'pale', 'bald', GRY, {x: ['tache'], smile: 0, hat: 'bowler', hatc: '#2a2620', shirt: '#c8c0a8'});
  P('dillon', '#2a3040', 'pale', 'short', BLK, {kid: .72, x: ['specs'], smile: 0});
  // 3
  P('mangansister', '#5a3a4a', 'fair', 'long', '#3a2418', {f: 1, kid: .88, smile: 4, collar: 'lace'});
  // 4
  P('eveline', '#5a5a6a', 'pale', 'bun', '#5a3a24', {f: 1, smile: -2, collar: 'lace'});
  P('frank', '#2a3a5a', 'ruddy', 'short', '#6a4a2a', {smile: 10, hat: 'cap', hatc: '#1a2a4a'});
  P('efather', '#3a3430', 'ruddy', 'bald', GRY, {x: ['tache'], smile: -8});
  // 5
  P('jimmy', '#3a3a4a', 'fair', 'parted', '#6a4a2a', {smile: 6, bow: '#2a2a5a'});
  P('segouin', '#2a2a2a', 'olive', 'parted', BLK, {smile: 8, x: ['tache'], bow: '#1a1a1a'});
  P('villona', '#4a3a2a', 'olive', 'short', BLK, {rx: 72, smile: 4, bow: '#5a1a1a'});
  P('routh', '#3a3a3a', 'pale', 'parted', FAIR, {smile: 0, cravat: '#2a2a3a'});
  P('farley', '#2a2a3a', 'ruddy', 'short', '#8a6a3a', {smile: 12, rx: 70, bow: '#2a2a2a'});
  // 6
  P('lenehan', '#4a5a3a', 'pale', 'short', GRY, {smile: 8, hat: 'cap', hatc: '#e8e0cc', shirt: '#d8d0b8'});
  P('corley', '#2a2a2a', 'ruddy', 'short', BRN, {rx: 74, ry: 82, smile: 2, hat: 'bowler'});
  P('slavey', '#2a3a6a', 'ruddy', 'bun', '#3a2a1a', {f: 1, smile: 6, collar: 'lace', hat: 'bonnet', hatc: '#3a2a3a'});
  // 7
  P('mooney', '#3a2a2a', 'ruddy', 'bun', '#6a5a4a', {f: 1, w: 150, rx: 66, smile: 0, collar: 'lace'});
  P('polly', '#8a8ab0', 'pale', 'bun', '#6a3a1a', {f: 1, smile: 6, flower: 1});
  P('doran', '#3a3a3a', 'pale', 'parted', BRN, {x: ['specs', 'tache'], smile: -6});
  P('jackmooney', '#3a3020', 'ruddy', 'short', BRN, {w: 165, rx: 70, smile: -4});
  // 8
  P('chandler', '#3a3a44', 'pale', 'parted', FAIR, {kid: .86, x: ['tache'], smile: 2, bow: '#3a2a4a'});
  P('gallaher', '#5a4a3a', 'ruddy', 'bald', '#5a4a3a', {rx: 72, smile: 12, cravat: '#8a2a22'});
  P('annie', '#5a4a5a', 'pale', 'bun', BRN, {f: 1, smile: -4, collar: 'lace'});
  // 9
  P('farrington', '#3a3428', 'ruddy', 'short', '#5a3a1a', {w: 170, rx: 74, ry: 84, x: ['tache'], smile: -6});
  P('alleyne', '#1e1e24', 'pale', 'bald', '#c8a888', {x: ['specs'], kid: .9, smile: -8, rx: 64});
  P('weathers', '#5a5a5a', 'fair', 'short', FAIR, {smile: 6, bow: '#5a2a2a'});
  P('tom', '#5a5a4a', 'fair', 'short', BRN, {kid: .6, smile: -4});
  // 10
  P('maria', '#4a3a4a', 'pale', 'bun', GRY, {f: 1, kid: .78, rx: 54, ry: 76, smile: 8, collar: 'lace'});
  P('joe', '#4a4038', 'ruddy', 'short', BRN, {x: ['tache'], smile: 8});
  P('mrsdonnelly', '#5a3a3a', 'fair', 'bun', BRN, {f: 1, smile: 4});
  // 11
  P('duffy', '#2a2a2a', 'pale', 'short', '#2a2018', {x: ['tache'], smile: -6, ry: 86, rx: 58});
  P('sinico', '#3a3a5a', 'pale', 'bun', '#3a2418', {f: 1, smile: 0, collar: 'lace', hat: 'bonnet', hatc: '#2a2a3a'});
  // 12
  P('oconnor', '#3a3a3a', 'pale', 'short', GRY, {smile: -2, x: [], shirt: '#d8d0c0'});
  P('jack', '#4a4234', 'ruddy', 'bald', WHT, {kid: .9, smile: -4, x: ['beard']});
  P('hynes', '#2a2a2a', 'pale', 'short', BLK, {x: ['tache'], smile: 0, shirt: '#c8c0b0'});
  P('henchy', '#3a3a2a', 'ruddy', 'bald', '#8a6a4a', {rx: 70, smile: 6, hat: 'bowler'});
  P('crofton', '#2a2a30', 'ruddy', 'short', BRN, {w: 175, rx: 76, ry: 84, smile: -2});
  // 13
  P('kearney', '#4a2a3a', 'pale', 'bun', BRN, {f: 1, smile: -6, collar: 'lace'});
  P('kathleen', '#c8c8d8', 'pale', 'long', '#6a3a1a', {f: 1, kid: .9, smile: 4});
  P('holohan', '#3a3a30', 'pale', 'short', BRN, {smile: 4, hat: 'bowler', hatc: '#4a4030'});
  P('fitzpatrick', '#3a3a3a', 'pale', 'parted', '#8a7a5a', {smile: 2, rx: 56});
  // 14
  P('kernan', '#3a3a3a', 'ruddy', 'bald', '#8a7a6a', {smile: -2, hat: 'tophat', x: ['tache']});
  P('mrskernan', '#4a3a3a', 'fair', 'bun', '#6a5a4a', {f: 1, smile: 0, collar: 'lace'});
  P('power', '#5a5040', 'pale', 'parted', FAIR, {smile: 6});
  P('cunningham', '#2a2a2a', 'pale', 'short', '#5a4a3a', {smile: 2, x: ['tache']});
  P('mccoy', '#4a4a3a', 'fair', 'parted', BRN, {smile: 8});
  P('purdon', '#141414', 'ruddy', 'short', GRY, {collar: 'priest', rx: 74, smile: 4, w: 170});
  // 15
  P('gabriel', '#2a2a30', 'pale', 'parted', '#6a4a2a', {x: ['specs'], ry: 84, smile: 2, bow: '#1a1a1a'});
  P('gretta', '#4a5a6a', 'pale', 'bun', '#8a5a2a', {f: 1, smile: 0, collar: 'lace'});
  P('kate', '#3a2a3a', 'pale', 'bun', WHT, {f: 1, smile: 6, collar: 'lace', kid: .94});
  P('julia', '#4a2a3a', 'pale', 'bun', GRY, {f: 1, smile: -2, collar: 'lace'});
  P('maryjane', '#5a5a7a', 'pale', 'bun', '#5a3a24', {f: 1, smile: 6});
  P('lily', '#3a3a3a', 'pale', 'bun', FAIR, {f: 1, kid: .88, smile: -2, collar: 'lace'});
  P('ivors', '#5a3a2a', 'ruddy', 'bun', '#3a2418', {f: 1, smile: 10, shirt: '#e8dcc8'});
  P('browne', '#3a3a2a', 'ruddy', 'bald', GRY, {x: ['tache'], smile: 10, rx: 68});
  P('freddy', '#3a3a44', 'ruddy', 'short', FAIR, {smile: 14, w: 160, rx: 70});
  P('darcy', '#2a2a2a', 'pale', 'parted', BLK, {smile: -6, x: ['tache'], cravat: '#3a1a1a'});
  return {bg, ch};
})();
