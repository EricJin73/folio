// 《喧哗与骚动》占位美术（SVG）。同名图片放进 assets/bg/<id>.jpg、assets/char/<id>.png 即可替换。
// 各时间线的色调由引擎叠加，这里画中性的底稿。
window.ART = (() => {
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (body, defs = '') => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
  const sky = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const glow = (id, c, o = .5) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-14 0V-180h28V0z"/><circle cx="0" cy="-230" r="110"/><circle cx="-90" cy="-180" r="80"/><circle cx="90" cy="-190" r="85"/><circle cx="20" cy="-300" r="80"/></g>`;
  const win = (x, y, w, h, lit) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? '#f1c96b' : '#1d2226'}"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#2a2420" stroke-width="5"/>`;
  const bg = {};

  let vines = '';
  for (let i = 0; i < 46; i++) { const x = i * 36 + rnd() * 20, y = 560 + rnd() * 120; vines += `<circle cx="${x|0}" cy="${y|0}" r="${(6 + rnd() * 8)|0}" fill="${rnd() < .5 ? '#d9a7b8' : '#f0e4d0'}" opacity=".9"/>`; }
  bg.fence = svg(`
<rect width="1600" height="900" fill="url(#fe-sky)"/>
<path d="M0 470Q400 430 800 455T1600 440V900H0Z" fill="#8fa577"/>
<path d="M0 520Q500 490 1000 510T1600 500V900H0Z" fill="#7a9563"/>
<rect x="1100" y="360" width="4" height="110" fill="#e8e2d0"/><path d="M1104 362l46 14-46 14z" fill="#c2352b"/>
<g fill="#3a3a32"><rect x="880" y="430" width="10" height="40"/><circle cx="885" cy="424" r="7"/><rect x="940" y="436" width="9" height="36"/><circle cx="944" cy="430" r="6"/></g>
${tree(250, 600, 1.1, '#5f7a4e')}
<g fill="#e9e0ce">${[0,1,2].map(i => `<circle cx="${160 + i * 70}" cy="${300 + (i % 2) * 40}" r="14" opacity=".8"/>`).join('')}</g>
<rect y="620" width="1600" height="280" fill="#5d7449"/>
${Array.from({length: 33}, (_, i) => `<rect x="${i * 50}" y="520" width="10" height="200" fill="#4a3c2c"/>`).join('')}
<path d="M0 560H1600M0 640H1600" stroke="#4a3c2c" stroke-width="5"/>
${vines}
<path d="M0 560Q60 530 120 560T240 560T360 560T480 560T600 560T720 560T840 560T960 560T1080 560T1200 560T1320 560T1440 560T1600 560" stroke="#3f5a2f" stroke-width="6" fill="none"/>
`, sky('fe-sky', '#b7c4c6', '#dfe3d8'));

  bg.gate = svg(`
<rect width="1600" height="900" fill="url(#ga-sky)"/>
<rect y="520" width="1600" height="380" fill="#8a8574"/>
<path d="M0 560H1600" stroke="#6d6a5c" stroke-width="6"/>
<path d="M600 520L420 900H1180L1000 520Z" fill="#a39d88"/>
${tree(1350, 560, 1.2, '#4a4a40')}
<rect x="360" y="260" width="110" height="420" fill="#7a3f2e"/><rect x="350" y="240" width="130" height="30" fill="#6a3424"/>
<rect x="1130" y="260" width="110" height="420" fill="#7a3f2e"/><rect x="1120" y="240" width="130" height="30" fill="#6a3424"/>
<g stroke="#1e1e1e" stroke-width="7">${Array.from({length: 15}, (_, i) => `<path d="M${480 + i * 46} 330V680"/>`).join('')}<path d="M470 360H1130M470 640H1130"/></g>
<path d="M470 330Q800 250 1130 330" stroke="#1e1e1e" stroke-width="8" fill="none"/>
<rect y="680" width="1600" height="220" fill="#6f6a58"/>
`, sky('ga-sky', '#aab3b6', '#d9d6c8'));

  bg.square = svg(`
<rect width="1600" height="900" fill="url(#sq-sky)"/>
<path d="M0 520V300h180v-40h60v40h160v220zM420 520V260h240v260zM1000 520V280h200v-40h40v40h140v240zM1380 520V310h220v210z" fill="#8c7f6c"/>
${[0,1,2,3,4].map(i => win(40 + i * 80, 340, 40, 60, false)).join('')}${[0,1,2,3].map(i => win(1030 + i * 90, 330, 44, 64, false)).join('')}
<rect y="520" width="1600" height="380" fill="#a59a83"/>
<rect x="760" y="300" width="80" height="300" fill="#cfc6b2"/><rect x="730" y="590" width="140" height="40" fill="#bfb5a0"/>
<path d="M790 300v-60h20v60zM786 240a14 14 0 1 1 28 0z" fill="#cfc6b2"/>
<g transform="translate(300 640)"><rect x="0" y="0" width="300" height="110" rx="20" fill="#2d2620"/><circle cx="60" cy="130" r="50" fill="none" stroke="#2d2620" stroke-width="10"/><circle cx="240" cy="130" r="50" fill="none" stroke="#e9e0cc" stroke-width="10"/></g>
<path d="M600 700q80-60 120-20" stroke="#2d2620" stroke-width="6" fill="none"/>
`, sky('sq-sky', '#c9c2b0', '#e6dfcc'));

  bg.branch = svg(`
<rect width="1600" height="900" fill="url(#br-sky)"/>
${tree(200, 520, 1.3, '#48603f')}${tree(1350, 500, 1.1, '#3f5638')}${tree(900, 470, .8, '#55704a')}
<path d="M0 480Q800 440 1600 470V900H0Z" fill="#6c8452"/>
<path d="M0 640Q400 590 800 620T1600 600V780Q1200 760 800 790T0 770Z" fill="url(#br-water)"/>
${Array.from({length: 18}, () => `<path d="M${(rnd() * 1500)|0} ${(640 + rnd() * 120)|0}h${(40 + rnd() * 80)|0}" stroke="#e8efe8" stroke-width="3" opacity=".5"/>`).join('')}
<ellipse cx="400" cy="700" rx="60" ry="20" fill="#6b6455"/><ellipse cx="1100" cy="690" rx="44" ry="16" fill="#6b6455"/>
<path d="M0 770Q800 800 1600 780V900H0Z" fill="#59683f"/>
`, sky('br-sky', '#c6cfc2', '#e7e3cf') + sky('br-water', '#7f9da0', '#4f6c70'));

  bg.barn = svg(`
<rect width="1600" height="900" fill="url(#ba-sky)"/>
<path d="M0 560Q600 380 1600 520V900H0Z" fill="#7d8a55"/>
<path d="M820 560V300l220-120 220 120v260z" fill="#7a3426"/><path d="M800 302l240-136 240 136" stroke="#4a1e16" stroke-width="16" fill="none"/>
<rect x="960" y="380" width="160" height="180" fill="#1e1410"/><path d="M960 380l160 180M1120 380L960 560" stroke="#5a271c" stroke-width="8"/>
<rect x="300" y="690" width="360" height="70" fill="#4a3a28"/><rect x="310" y="700" width="340" height="30" fill="#2a2018"/>
<rect y="760" width="1600" height="140" fill="#5f6b3d"/>
`, sky('ba-sky', '#d4cfb8', '#efe6cc'));

  bg.house = svg(`
<rect width="1600" height="900" fill="url(#ho-sky)"/>
<rect x="420" y="260" width="900" height="420" fill="#2a2a2e"/>
<path d="M380 262L870 120L1360 262Z" fill="#202024"/>
${[0,1,2,3,4].map(i => win(480 + i * 170, 320, 70, 110, true) + win(480 + i * 170, 500, 70, 110, i !== 2)).join('')}
<rect x="800" y="520" width="140" height="160" fill="#1a1a1c"/>
<rect x="600" y="620" width="560" height="20" fill="#3a3a3e"/>
${Array.from({length: 14}, (_, i) => `<path d="M${430 + i * 64} 680l32-40 32 40" stroke="#4a4a4e" stroke-width="4" fill="none"/>`).join('')}
<circle cx="870" cy="420" r="520" fill="url(#ho-glow)"/>
<path d="M240 900V320h50V900z" fill="#111"/><path d="M265 400Q340 380 420 420" stroke="#111" stroke-width="26" fill="none"/>
<circle cx="200" cy="230" r="190" fill="#141814"/><circle cx="360" cy="280" r="140" fill="#161a16"/>
<rect y="680" width="1600" height="220" fill="#1d2a1d"/>
${Array.from({length: 14}, () => `<circle cx="${(rnd() * 1600)|0}" cy="${(600 + rnd() * 280)|0}" r="3" fill="#d8f070" opacity="${(.4 + rnd() * .6).toFixed(2)}"/>`).join('')}
`, sky('ho-sky', '#0c1322', '#2a3346') + glow('ho-glow', '#f1c96b', .18));

  const interior = (id, wall, floor, extra, defs = '') => svg(`<rect width="1600" height="900" fill="${wall}"/><rect y="700" width="1600" height="200" fill="${floor}"/><path d="M0 700H1600" stroke="#00000055" stroke-width="6"/>${extra}`, defs);

  bg.cabin = interior('ca', '#3a2c20', '#2a1f16', `
${Array.from({length: 12}, (_, i) => `<path d="M0 ${60 + i * 56}H1600" stroke="#2a1f16" stroke-width="4"/>`).join('')}
<rect x="560" y="360" width="420" height="340" fill="#4a4038"/><rect x="620" y="440" width="300" height="260" fill="#120c08"/>
<path d="M700 700q40-120 70-60q20-90 60 0q30-60 50 60z" fill="#f08a2a"/><path d="M730 700q30-70 50-30q20-50 40 30z" fill="#ffd36a"/>
<circle cx="770" cy="600" r="420" fill="url(#ca-g)"/>
<rect x="1150" y="560" width="380" height="140" fill="#5a4a3a"/><rect x="1150" y="530" width="380" height="40" fill="#d8cdb8"/>
<rect x="120" y="160" width="160" height="220" fill="#1a2430"/><path d="M200 160v220M120 270h160" stroke="#3a2c20" stroke-width="8"/>
`, glow('ca-g', '#f0a040', .4));

  bg.ditch = svg(`
<rect width="1600" height="900" fill="url(#di-sky)"/>
<circle cx="1250" cy="160" r="46" fill="#dfe3e8"/>
<path d="M0 520Q800 470 1600 520V900H0Z" fill="#1a2018"/>
<path d="M300 900Q500 620 800 640T1300 900Z" fill="#0a0d0a"/>
${Array.from({length: 40}, () => { const x = 380 + rnd() * 860, y = 700 + rnd() * 180; return `<path d="M${x|0} ${y|0}q${(rnd() * 40 - 20)|0} -60 ${(rnd() * 60 - 30)|0} -110" stroke="#050605" stroke-width="5" fill="none"/>`; }).join('')}
${Array.from({length: 22}, () => { const x = 560 + rnd() * 480, y = 760 + rnd() * 100; return `<rect x="${x|0}" y="${y|0}" width="${(24 + rnd() * 30)|0}" height="6" rx="3" fill="#cfc9b8" transform="rotate(${(rnd() * 60 - 30)|0} ${x|0} ${y|0})"/>`; }).join('')}
${[[600, 300], [760, 240], [980, 320]].map(([x, y]) => `<path d="M${x} ${y}q40-30 80 0q40-30 80 0" stroke="#050505" stroke-width="10" fill="none"/>`).join('')}
`, sky('di-sky', '#141a26', '#2c3440'));

  bg.hall = interior('hl', '#4a4038', '#2d2620', `
<path d="M900 700L1300 200H1450L1060 700Z" fill="#3a2e24"/>
${Array.from({length: 9}, (_, i) => `<path d="M${1060 - i * 0 + i * 44} ${700 - i * 56}h150" stroke="#2a2018" stroke-width="6"/>`).join('')}
<path d="M940 700L1340 200" stroke="#6a5240" stroke-width="10"/>
<rect x="200" y="240" width="200" height="460" fill="#241c16"/><rect x="520" y="240" width="200" height="460" fill="#241c16"/>
<rect x="210" y="250" width="180" height="440" fill="#f1c96b" opacity=".12"/>
<circle cx="760" cy="180" r="260" fill="url(#hl-g)"/><rect x="745" y="120" width="30" height="40" fill="#f1c96b"/>
`, glow('hl-g', '#f1c96b', .25));

  bg.yard = svg(`
<rect width="1600" height="900" fill="url(#ya-sky)"/>
<rect x="1000" y="200" width="700" height="520" fill="#9c9488"/><path d="M960 202L1350 60L1700 202Z" fill="#6c665e"/>
${win(1080, 300, 80, 120, false)}${win(1260, 300, 80, 120, false)}${win(1440, 300, 80, 120, false)}
<path d="M420 720L520 200L620 720Z" fill="#2f4a30"/><path d="M380 720L520 300L660 720Z" fill="#3a5a3a"/>
<rect y="700" width="1600" height="200" fill="#6f8a55"/>
<rect x="700" y="640" width="30" height="70" fill="#9ab0a0" opacity=".7"/><path d="M715 640q-20-40-30-70M715 640q10-50 30-60" stroke="#e9e6d6" stroke-width="5" fill="none"/>
`, sky('ya-sky', '#b9c3c4', '#e0e2d6'));

  bg.swing = svg(`
<rect width="1600" height="900" fill="#0d1210"/>
<circle cx="800" cy="120" r="600" fill="url(#sw-g)"/>
${tree(300, 900, 2, '#070a08')}${tree(1350, 900, 2.2, '#070a08')}
<path d="M560 120H1100" stroke="#120d0a" stroke-width="30"/>
<path d="M700 130V560M920 130V560" stroke="#8a7a62" stroke-width="5"/><rect x="680" y="555" width="260" height="20" rx="4" fill="#6a5a44"/>
<rect y="720" width="1600" height="180" fill="#1a2418"/>
${Array.from({length: 9}, () => `<ellipse cx="${(rnd() * 1600)|0}" cy="${(740 + rnd() * 140)|0}" rx="${(60 + rnd() * 90)|0}" ry="14" fill="#c8d4e0" opacity=".14"/>`).join('')}
`, glow('sw-g', '#9fb0d0', .22));

  bg.kitchen = interior('ki', '#5a4a3a', '#3a2e22', `
<rect x="140" y="160" width="220" height="260" fill="#9ab0b8" opacity=".55"/><path d="M250 160v260M140 290h220" stroke="#5a4a3a" stroke-width="10"/>
<rect x="560" y="380" width="460" height="320" fill="#1e1c1a"/><rect x="560" y="360" width="460" height="30" fill="#2e2b28"/>
<rect x="640" y="480" width="150" height="110" fill="#ff9a3a"/><rect x="655" y="495" width="120" height="80" fill="#ffd36a"/>
<rect x="830" y="470" width="150" height="150" fill="#141210"/>
<rect x="680" y="120" width="60" height="240" fill="#1e1c1a"/>
<circle cx="715" cy="540" r="380" fill="url(#ki-g)"/>
<rect x="1150" y="560" width="360" height="24" fill="#7a5f42"/><rect x="1170" y="584" width="20" height="116" fill="#5a4430"/><rect x="1470" y="584" width="20" height="116" fill="#5a4430"/>
<rect x="1260" y="520" width="140" height="40" rx="6" fill="#efe4cf"/>${[0,1,2,3,4,5].map(i => `<rect x="${1270 + i * 22}" y="${492 + (i % 2) * 8}" width="5" height="${28 - (i % 2) * 8}" fill="#f4eede"/>`).join('')}
`, glow('ki-g', '#ffae50', .35));

  bg.library = interior('li', '#2e3a3a', '#241c16', `
<rect x="140" y="150" width="240" height="380" fill="#1a2430"/><path d="M260 150v380M140 340h240" stroke="#2e3a3a" stroke-width="10"/>
${Array.from({length: 26}, () => `<path d="M${(150 + rnd() * 220)|0} ${(160 + rnd() * 330)|0}l-6 30" stroke="#a8c0d8" stroke-width="2" opacity=".6"/>`).join('')}
<rect x="600" y="340" width="420" height="360" fill="#5a4a3a"/><rect x="660" y="430" width="300" height="270" fill="#120c08"/>
<path d="M720 700q40-110 70-50q20-80 60 0q30-60 50 50z" fill="#f08a2a"/>
<rect x="680" y="120" width="260" height="190" rx="6" fill="#c8ccc4" opacity=".55" stroke="#8a7050" stroke-width="10"/>
<circle cx="810" cy="600" r="420" fill="url(#li-g)"/>
<path d="M1150 700v-200q0-60 80-60h140q80 0 80 60v200z" fill="#6a2e2a"/><rect x="1220" y="560" width="120" height="70" rx="20" fill="#c9a24a"/>
`, glow('li-g', '#f0a040', .3));

  bg.dining = interior('dn', '#5a5048', '#2e2620', `
${Array.from({length: 20}, (_, i) => `<path d="M${i * 80} 0V700" stroke="#4e463e" stroke-width="20"/>`).join('')}
<rect x="200" y="680" width="1200" height="40" fill="#3a2418"/><rect x="200" y="660" width="1200" height="24" fill="#e8e0d0"/>
<path d="M800 100v240" stroke="#222" stroke-width="4"/><path d="M740 340h120l-30-50h-60z" fill="#d9b25a"/>
<circle cx="800" cy="380" r="380" fill="url(#dn-g)"/>
<rect x="460" y="620" width="30" height="40" fill="#c8dce0" opacity=".8"/><rect x="1100" y="630" width="60" height="30" rx="8" fill="#6a5040"/>
`, glow('dn-g', '#f1c96b', .25));

  bg.bedroom = interior('bd', '#20242c', '#14161a', `
<rect x="1000" y="140" width="300" height="400" fill="url(#bd-win)"/><path d="M1150 140v400M1000 340h300" stroke="#20242c" stroke-width="12"/>
<path d="M1060 540q60-200 0-400M1240 540q-40-160 30-400" stroke="#0a0c10" stroke-width="18" fill="none"/><circle cx="1180" cy="220" r="70" fill="#0a0c10"/>
<rect x="200" y="520" width="600" height="180" fill="#3a3e48"/><rect x="200" y="500" width="600" height="40" fill="#c8ccd4" opacity=".6"/>
<rect x="180" y="380" width="40" height="320" fill="#2a2e36"/><rect x="780" y="440" width="40" height="260" fill="#2a2e36"/>
<path d="M1000 540L700 900H1500L1300 540Z" fill="#9aa8c0" opacity=".06"/>
`, sky('bd-win', '#1a2840', '#3a4c6a'));

  // ---------- 角色 ----------
  const person = (o) => {
    const k = o.kid ? `transform="translate(${200 - 200 * o.kid} ${800 - 800 * o.kid}) scale(${o.kid})"` : '';
    return `<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg-${o.id}" x1="0" x2="1"><stop offset="0" stop-color="${o.lit}"/><stop offset=".45" stop-color="${o.coat}"/><stop offset="1" stop-color="${o.dark}"/></linearGradient></defs><g ${k}>
${o.back || ''}
<path d="M${200 - o.w} 800C${200 - o.w} 600 ${200 - o.w * .6} 500 200 492C${200 + o.w * .6} 500 ${200 + o.w} 600 ${200 + o.w} 800Z" fill="url(#cg-${o.id})"/>
${o.collar || `<path d="M200 492l-40 10 40 100 40-100z" fill="${o.shirt}"/>`}
<rect x="180" y="430" width="40" height="70" fill="${o.skinD}"/>
<ellipse cx="200" cy="${o.hy}" rx="${o.rx}" ry="${o.ry}" fill="${o.skin}"/>
<path d="M200 ${o.hy - o.ry}A${o.rx} ${o.ry} 0 0 1 200 ${o.hy + o.ry}Q${200 + o.rx * .4} ${o.hy} 200 ${o.hy - o.ry}Z" fill="${o.skinD}" opacity=".7"/>
<ellipse cx="${200 - o.rx * .36}" cy="${o.hy - 2}" rx="6" ry="4.5" fill="#1a1410"/><ellipse cx="${200 + o.rx * .36}" cy="${o.hy - 2}" rx="6" ry="4.5" fill="#1a1410"/>
<path d="M${200 - o.rx * .52} ${o.hy - 18}h${o.rx * .32}M${200 + o.rx * .2} ${o.hy - 18}h${o.rx * .32}" stroke="${o.brow}" stroke-width="5" stroke-linecap="round"/>
<path d="M196 ${o.hy + 4}q-6 20 6 22" stroke="${o.skinD}" stroke-width="4" fill="none"/>
<path d="M188 ${o.hy + o.ry * .5}q12 ${o.smile || 4} 24 0" stroke="#5a2e26" stroke-width="4" fill="none"/>
${o.hair || ''}${o.extra || ''}</g></svg>`;
  };
  const pale = {skin: '#ecc9b0', skinD: '#c49a80'}, fair = {skin: '#e3b89c', skinD: '#b88a70'};
  const brown = {skin: '#8a5a3c', skinD: '#6a4228'}, deep = {skin: '#6e4630', skinD: '#53321f'};
  const ch = {};
  const caddyHair = '<path d="M130 350Q122 262 200 256Q278 262 270 350Q262 300 200 296Q140 300 130 350Z" fill="#7a3e1e"/><path d="M130 350q-6 50 8 70M270 350q6 50-8 70" stroke="#7a3e1e" stroke-width="18" fill="none"/>';
  ch.caddy = person({id: 'ca', kid: .7, w: 120, coat: '#e8e4da', lit: '#ffffff', dark: '#a8a49a', shirt: '#e8e4da', ...fair, brow: '#7a3e1e', hy: 350, rx: 70, ry: 76, smile: 8, hair: caddyHair});
  ch['caddy-teen'] = person({id: 'ct', w: 130, coat: '#6f8bb0', lit: '#9ab2d0', dark: '#3a4c66', shirt: '#efe8da', ...fair, brow: '#7a3e1e', hy: 340, rx: 62, ry: 78, smile: 2,
    hair: '<path d="M134 340Q126 252 200 246Q274 252 266 340Q258 290 200 286Q142 290 134 340Z" fill="#7a3e1e"/><path d="M136 340q-12 110 10 170M264 340q12 110-10 170" stroke="#7a3e1e" stroke-width="22" fill="none"/>'});
  ch['caddy-bride'] = person({id: 'cb', w: 130, coat: '#f4f0e6', lit: '#ffffff', dark: '#bdb6a6', shirt: '#f4f0e6', ...fair, brow: '#7a3e1e', hy: 340, rx: 62, ry: 78, smile: 0,
    back: '<path d="M120 300Q60 560 40 800H360Q340 560 280 300Z" fill="#ffffff" opacity=".45"/>',
    hair: '<path d="M134 340Q126 252 200 246Q274 252 266 340Q258 290 200 286Q142 290 134 340Z" fill="#7a3e1e"/>' + [0,1,2,3,4].map(i => `<circle cx="${150 + i * 25}" cy="${266 - (i % 2) * 8}" r="11" fill="${i % 2 ? '#f0d0d8' : '#ffffff'}"/>`).join('')});
  ch.quentin = person({id: 'qu', kid: .76, w: 120, coat: '#3a4250', lit: '#5a6474', dark: '#20252e', shirt: '#e8e4da', ...pale, brow: '#3a2a1c', hy: 350, rx: 64, ry: 78, smile: -2,
    hair: '<path d="M138 340Q134 262 200 258Q266 262 262 340Q240 290 200 292Q160 290 138 340Z" fill="#3a2a1c"/>'});
  ch.jason = person({id: 'ja', kid: .66, w: 140, coat: '#6a5a48', lit: '#8a7a64', dark: '#3a3024', shirt: '#e8e4da', ...fair, brow: '#5a3a22', hy: 360, rx: 76, ry: 74, smile: -6,
    hair: '<path d="M126 350Q126 272 200 268Q274 272 274 350Q250 306 200 306Q150 306 126 350Z" fill="#5a3a22"/>'});
  ch.jason28 = person({id: 'j2', w: 150, coat: '#4a4a4c', lit: '#6a6a6e', dark: '#242426', shirt: '#e0dccc', ...fair, brow: '#3a2a1c', hy: 340, rx: 68, ry: 78, smile: -8,
    collar: '<path d="M200 492l-40 10 40 100 40-100z" fill="#e0dccc"/><path d="M200 500l-8 12 8 70 8-70z" fill="#5a1a1a"/>',
    extra: '<ellipse cx="200" cy="274" rx="104" ry="16" fill="#2a2a2a"/><path d="M142 278q0-60 58-62q58 2 58 62z" fill="#2a2a2a"/><rect x="142" y="262" width="116" height="10" fill="#5a1a1a"/>'});
  ch.mq = person({id: 'mq', w: 125, coat: '#b0405a', lit: '#d06a80', dark: '#6a2030', shirt: '#b0405a', ...fair, brow: '#2a1a14', hy: 340, rx: 60, ry: 76, smile: -4,
    hair: '<path d="M134 360Q118 250 200 244Q282 250 266 360Q262 296 200 292Q138 296 134 360Z" fill="#1e1410"/>', extra: '<path d="M190 378q10 5 20 0" stroke="#c2352b" stroke-width="6"/>'});
  ch.mother = person({id: 'mo', w: 140, coat: '#1a1a1e', lit: '#3a3a40', dark: '#0a0a0c', shirt: '#1a1a1e', ...pale, brow: '#6a5a4a', hy: 340, rx: 62, ry: 80, smile: -6,
    hair: '<path d="M136 330Q132 256 200 252Q268 256 264 330Q244 286 200 286Q156 286 136 330Z" fill="#8a7a66"/>', extra: '<rect x="146" y="290" width="108" height="26" rx="10" fill="#efeae0"/>'});
  ch.father = person({id: 'fa', w: 140, coat: '#5a5048', lit: '#7a7064', dark: '#2a241e', shirt: '#ece6d8', ...fair, brow: '#4a3a2c', hy: 330, rx: 60, ry: 82, smile: 0,
    collar: '<path d="M200 492l-50 12 50 140 50-140z" fill="#ece6d8"/>',
    hair: '<path d="M140 320Q138 250 200 246Q262 250 260 320Q240 276 200 276Q160 276 140 320Z" fill="#4a3a2c"/>', extra: '<path d="M176 382q24-10 48 0" stroke="#4a3a2c" stroke-width="7" fill="none"/>'});
  ch.dilsey = person({id: 'di', w: 160, coat: '#5a3a5a', lit: '#7a5a7a', dark: '#2a1a2a', shirt: '#efe8da', ...deep, brow: '#2a1a12', hy: 345, rx: 66, ry: 80, smile: 2,
    collar: '<path d="M140 510h120l-10 60h-100z" fill="#efe8da"/>',
    extra: '<path d="M132 330Q130 250 200 244Q270 250 268 330Q240 300 200 300Q160 300 132 330Z" fill="#e8e0d0"/><path d="M134 326q66-30 132 0" stroke="#c9b48a" stroke-width="6" fill="none"/>'});
  ch.roskus = person({id: 'ro', w: 150, coat: '#5a5040', lit: '#7a705c', dark: '#2a2418', shirt: '#d8d0bc', ...deep, brow: '#d8d0c4', hy: 340, rx: 64, ry: 80, smile: -2,
    hair: '<path d="M140 320Q140 256 200 252Q260 256 260 320Q240 286 200 286Q160 286 140 320Z" fill="#cfc8bc"/>'});
  ch.luster = person({id: 'lu', kid: .86, w: 130, coat: '#6a7a8a', lit: '#8a9aaa', dark: '#3a4652', shirt: '#e0d8c8', ...brown, brow: '#1a120c', hy: 345, rx: 64, ry: 78, smile: 6,
    hair: '<path d="M138 330Q136 262 200 258Q264 262 262 330Q240 300 200 298Q160 300 138 330Z" fill="#1a120c"/>'});
  ch.tp = person({id: 'tp', kid: .8, w: 125, coat: '#8a6a3a', lit: '#aa8a5a', dark: '#4a3a1e', shirt: '#e0d8c8', ...brown, brow: '#1a120c', hy: 345, rx: 62, ry: 78, smile: 10,
    hair: '<path d="M140 330Q138 262 200 258Q262 262 260 330Q240 300 200 298Q160 300 140 330Z" fill="#1a120c"/>'});
  ch.versh = person({id: 've', kid: .82, w: 130, coat: '#4a5a44', lit: '#6a7a62', dark: '#242c20', shirt: '#e0d8c8', ...deep, brow: '#1a120c', hy: 345, rx: 62, ry: 78, smile: 4,
    hair: '<path d="M140 330Q138 262 200 258Q262 262 260 330Q240 300 200 298Q160 300 140 330Z" fill="#1a120c"/>'});
  ch.frony = person({id: 'fr', kid: .72, w: 115, coat: '#c08a3a', lit: '#e0aa5a', dark: '#7a5420', shirt: '#c08a3a', ...brown, brow: '#1a120c', hy: 350, rx: 62, ry: 76, smile: 4,
    hair: '<path d="M134 340Q130 262 200 256Q270 262 266 340Q244 296 200 296Q156 296 134 340Z" fill="#1a120c"/><circle cx="140" cy="300" r="20" fill="#1a120c"/><circle cx="260" cy="300" r="20" fill="#1a120c"/>'});
  return {bg, ch};
})();
