// 占位美术：程序化 SVG。把同名图片放进 assets/bg/<id>.jpg 或 assets/char/<id>.png 即可替换。
window.ART = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const svg = (body, defs = '') =>
    `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
  // 尖拱窗
  const lancet = (x, y, w, h, fill) =>
    `<path d="M${x} ${y + h}V${y + w * .55}Q${x} ${y} ${x + w / 2} ${y - w * .25}Q${x + w} ${y} ${x + w} ${y + w * .55}V${y + h}Z" fill="${fill}"/>`;

  const bones = (n, y0, y1, far, near) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const t = Math.pow(rnd(), .8), y = y0 + t * (y1 - y0), x = rnd() * 1640 - 20, k = .35 + t * 1.5;
      const c = t < .35 ? far : near, a = Math.round(rnd() * 180);
      if (rnd() < .3) {
        s += `<g transform="translate(${x|0} ${y|0}) scale(${k.toFixed(2)}) rotate(${a / 6 - 15})"><path d="M-10 0a10 10 0 0 1 20 0v4h-4v5h-12v-5h-4z" fill="${c}"/><circle cx="-4" cy="0" r="2.8" fill="#151311"/><circle cx="4" cy="0" r="2.8" fill="#151311"/><path d="M-1 4h2l-1-3z" fill="#151311"/></g>`;
      } else {
        s += `<g transform="translate(${x|0} ${y|0}) scale(${k.toFixed(2)}) rotate(${a})"><rect x="-14" y="-1.6" width="28" height="3.2" rx="1.6" fill="${c}"/><circle cx="-14" cy="-2" r="2.6" fill="${c}"/><circle cx="-14" cy="2" r="2.6" fill="${c}"/><circle cx="14" cy="-2" r="2.6" fill="${c}"/><circle cx="14" cy="2" r="2.6" fill="${c}"/></g>`;
      }
    }
    return s;
  };

  const bg = {};

  bg.priory = svg(`
<rect width="1600" height="900" fill="url(#pr-sky)"/>
<circle cx="1230" cy="170" r="260" fill="url(#pr-halo)"/>
<circle cx="1230" cy="170" r="58" fill="#efe8cc"/>
<path d="M0 560Q200 500 420 540T860 520T1300 560T1600 530V900H0Z" fill="#2c3a37"/>
<path d="M0 630Q260 590 520 615T1100 605T1600 625V900H0Z" fill="#202c2a"/>
<rect y="560" width="1600" height="340" fill="url(#pr-mist)"/>
<path d="M0 470L140 452L380 440L760 446L905 462L935 525L908 600L948 705L915 900H0Z" fill="#121918"/>
<path d="M905 462L935 525L908 600L948 705L915 900" stroke="#5d6e67" stroke-width="3" fill="none" opacity=".55"/>
<path d="M860 520l30 40M820 610l50 30M880 700l20 60" stroke="#26302e" stroke-width="3"/>
<g fill="#0c1110">
  <rect x="300" y="330" width="380" height="122"/><path d="M290 332L490 248L690 332Z"/>
  <rect x="170" y="365" width="150" height="88"/><path d="M162 367L245 318L328 367Z"/>
  <rect x="640" y="160" width="92" height="292"/><path d="M630 162L686 64L742 162Z"/>
  <path d="M636 162h100v-14h-12v8h-14v-8h-14v8h-14v-8h-14v8h-14v-8h-18z"/>
</g>
<path d="M690 332L490 248" stroke="#4d5d57" stroke-width="2" opacity=".6"/>
<path d="M742 162L686 64" stroke="#4d5d57" stroke-width="2" opacity=".6"/>
<circle cx="490" cy="300" r="18" fill="#c9a659" opacity=".55"/>
${lancet(350, 372, 22, 52, '#e2bd62')}${lancet(410, 372, 22, 52, '#3b3622')}${lancet(560, 372, 22, 52, '#e2bd62')}${lancet(620, 372, 22, 52, '#3b3622')}
${lancet(674, 210, 22, 46, '#e2bd62')}${lancet(674, 300, 22, 46, '#2d2a1d')}
<ellipse cx="1180" cy="730" rx="520" ry="42" fill="#a9bcb3" opacity=".1"/>
<ellipse cx="1300" cy="800" rx="420" ry="30" fill="#a9bcb3" opacity=".08"/>
<path d="M1010 250l14 8 14-8M1080 220l10 6 10-6M960 290l9 5 9-5" stroke="#05090a" stroke-width="3" fill="none"/>
<path d="M0 900V760Q60 730 120 770T260 760T380 800T470 900Z" fill="#070a0a"/>
`, `
<linearGradient id="pr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08121a"/><stop offset="1" stop-color="#3a4945"/></linearGradient>
<radialGradient id="pr-halo"><stop offset="0" stop-color="#e9e2c4" stop-opacity=".45"/><stop offset="1" stop-color="#e9e2c4" stop-opacity="0"/></radialGradient>
<linearGradient id="pr-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa39b" stop-opacity="0"/><stop offset="1" stop-color="#8fa39b" stop-opacity=".28"/></linearGradient>`);

  let panels = '';
  for (let x = 0; x < 1600; x += 110) panels += `<rect x="${x + 8}" y="420" width="94" height="330" rx="3" fill="#20160f" stroke="#2f2217" stroke-width="3"/>`;
  bg.study = svg(`
<rect width="1600" height="900" fill="#150f0b"/>
${panels}
<rect y="400" width="1600" height="20" fill="#2b1e14"/>
<rect x="520" y="80" width="560" height="560" fill="#0f0b08"/>
${lancet(560, 160, 140, 440, 'url(#st-sky)')}${lancet(730, 120, 140, 480, 'url(#st-sky)')}${lancet(900, 160, 140, 440, 'url(#st-sky)')}
<path d="M630 160v440M800 120v480M970 160v440M560 380h140M730 360h140M900 380h140" stroke="#0f0b08" stroke-width="6"/>
<path d="M560 560Q700 520 800 545T1040 540V600H560Z" fill="#1c2726" opacity=".9"/>
<circle cx="980" cy="230" r="22" fill="#ece5c8" opacity=".85"/>
<path d="M540 900L640 600H960L1060 900Z" fill="#c8d4cc" opacity=".05"/>
<rect y="750" width="1600" height="150" fill="#0d0907"/>
<path d="M1060 900L1120 700H1600V900Z" fill="#0a0705"/>
<rect x="1180" y="690" width="420" height="22" fill="#2a1c12"/>
<circle cx="1300" cy="600" r="170" fill="url(#st-lamp)"/>
<path d="M1280 690h40l-8-60h-24z" fill="#3a2a18"/><path d="M1260 640h80l-20-48h-40z" fill="#b9833a"/>
<path d="M0 120H230V900H0Z" fill="#0c0806"/>
${[0,1,2,3,4].map(i => `<rect x="10" y="${160 + i * 120}" width="210" height="10" fill="#22170f"/>` + Array.from({length: 11}, (_, j) => `<rect x="${16 + j * 18}" y="${110 + i * 120 + (j % 3) * 6}" width="14" height="${50 - (j % 3) * 6}" fill="${['#3a2219','#2a3026','#4a3a22'][j % 3]}"/>`).join('')).join('')}
`, `
<linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16242b"/><stop offset="1" stop-color="#40504b"/></linearGradient>
<radialGradient id="st-lamp"><stop offset="0" stop-color="#e3a54e" stop-opacity=".35"/><stop offset="1" stop-color="#e3a54e" stop-opacity="0"/></radialGradient>`);

  let tapMotif = '';
  for (let i = 0; i < 4; i++) {
    const x = 330 + i * 170;
    tapMotif += `<path d="M${x} 640c-30-80 10-160 0-240c-10 80 30 160 0 240z" fill="#3c4a2c"/><circle cx="${x}" cy="380" r="${46 + (i % 2) * 10}" fill="#45522f"/><path d="M${x - 50} 600q50-40 100 0" stroke="#7a2a22" stroke-width="10" fill="none"/>`;
  }
  bg.bedroom = svg(`
<rect width="1600" height="900" fill="#1a1612"/>
<path d="M0 0H1600V900H0Z" fill="url(#bd-wall)"/>
<g class="tap">
  <rect x="230" y="120" width="720" height="580" fill="#4e2f22"/>
  <rect x="250" y="140" width="680" height="540" fill="#5b3a26"/>
  ${tapMotif}
  <path d="M250 140h680v30H250zM250 650h680v30H250z" fill="#6e4a2c"/>
  <path d="M260 700v20M300 700v24M340 700v18M380 700v24M420 700v20M460 700v24M500 700v18M540 700v24M580 700v20M620 700v24M660 700v18M700 700v24M740 700v20M780 700v24M820 700v18M860 700v24M900 700v20" stroke="#6e4a2c" stroke-width="5"/>
  <rect x="220" y="108" width="740" height="16" rx="8" fill="#2a1a10"/>
</g>
${lancet(1080, 180, 90, 380, 'url(#bd-sky)')}
<path d="M1125 158v402M1080 360h90" stroke="#1a1612" stroke-width="5"/>
<path d="M1080 560L980 900H1400L1170 560Z" fill="#9fc0b4" opacity=".05"/>
<rect y="760" width="1600" height="140" fill="#100c09"/>
<path d="M1220 900V260h26v640zM1560 900V260h26v640z" fill="#0b0806"/>
<path d="M1200 250h420v40h-420z" fill="#0b0806"/>
<path d="M1246 290q60 300 10 610h-40V290zM1560 290q-60 300-10 610h30V290z" fill="#3a1414" opacity=".9"/>
<path d="M1240 700h340v200h-340z" fill="#1d1612"/>
<path d="M1240 700h340v26h-340z" fill="#d8cfbb" opacity=".25"/>
`, `
<radialGradient id="bd-wall" cx=".45" cy=".45" r=".8"><stop offset="0" stop-color="#2a231c"/><stop offset="1" stop-color="#0c0a08"/></radialGradient>
<linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3b38"/><stop offset=".6" stop-color="#3b6a5a"/><stop offset="1" stop-color="#1a2a2a"/></linearGradient>`);

  let arches = '';
  for (let i = 0; i < 5; i++) {
    const x = i * 340 - 40;
    arches += `<path d="M${x} 900V420A140 140 0 0 1 ${x + 280} 420V900Z" fill="#0b0908"/><rect x="${x + 280}" y="300" width="60" height="600" fill="url(#ce-col)"/>`;
  }
  bg.cellar = svg(`
<rect width="1600" height="900" fill="#2a251e"/>
${arches}
<path d="M0 0H1600V300H0Z" fill="#1d1914"/>
<path d="M0 300H1600" stroke="#3a3328" stroke-width="10"/>
<text x="800" y="250" text-anchor="middle" font-family="Georgia,serif" font-size="34" letter-spacing="6" fill="#8a8068" opacity=".75">L·PRAEC…VS·PONTIFI…ATYS</text>
<text x="800" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="26" letter-spacing="6" fill="#6f6754" opacity=".6">P·GETAE·PROP…TEMP…DONA…</text>
<path d="M0 760L1600 760V900H0Z" fill="#191510"/>
<path d="M0 760h1600" stroke="#352d22" stroke-width="4"/>
<circle cx="800" cy="680" r="330" fill="url(#ce-lamp)"/>
<path d="M560 860L620 640H980L1040 860Z" fill="#4a4134"/>
<path d="M620 640H980L1000 670H600Z" fill="#6b604c"/>
<path d="M980 640L1040 860H1010L960 660Z" fill="#2d2720"/>
<path d="M680 700q40 30 90 10q50 30 120-5" stroke="#1f1a14" stroke-width="8" fill="none" opacity=".6"/>
<ellipse cx="800" cy="870" rx="300" ry="18" fill="#000" opacity=".4"/>
<path d="M1080 860v-60h40v60z" fill="#3a2a18"/><rect x="1072" y="772" width="56" height="34" rx="6" fill="#e1a548"/>
<path d="M200 900L260 840H420L460 900Z" fill="#3b1e18"/>
`, `
<linearGradient id="ce-col" x1="0" x2="1"><stop offset="0" stop-color="#4a4235"/><stop offset="1" stop-color="#26211b"/></linearGradient>
<radialGradient id="ce-lamp"><stop offset="0" stop-color="#e3a54e" stop-opacity=".28"/><stop offset="1" stop-color="#e3a54e" stop-opacity="0"/></radialGradient>`);

  seed = 23;
  let steps = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 9, w = 1400 - t * 1100, y = 900 - Math.pow(t, .8) * 480;
    steps += `<path d="M${800 - w / 2} ${y}H${800 + w / 2}L${800 + w / 2 - 30} ${y - 40 * (1 - t)}H${800 - w / 2 + 30}Z" fill="${i % 2 ? '#2a2620' : '#332e26'}"/>`;
  }
  bg.stairs = svg(`
<rect width="1600" height="900" fill="#0d0c0a"/>
<path d="M150 900V320Q800 -80 1450 320V900Z" fill="#1a1814"/>
<path d="M380 900V380Q800 60 1220 380V900Z" fill="#141210"/>
<ellipse cx="800" cy="420" rx="160" ry="120" fill="url(#sa-glow)"/>
${steps}
${bones(120, 560, 900, '#6e685a', '#cfc6ae')}
<path d="M520 380l20 10M560 330l16 12M1060 360l-18 14M1100 420l-20 8M500 470l22 6" stroke="#2c2822" stroke-width="5"/>
`, `<radialGradient id="sa-glow"><stop offset="0" stop-color="#cfd7c3" stop-opacity=".55"/><stop offset="1" stop-color="#cfd7c3" stop-opacity="0"/></radialGradient>`);

  seed = 7;
  bg.grotto = svg(`
<rect width="1600" height="900" fill="url(#gr-air)"/>
<path d="M0 0H1600V170Q1400 230 1200 180T800 200T400 170T0 210Z" fill="#0a0908"/>
${Array.from({length: 22}, (_, i) => { const x = i * 75 + rnd() * 40, h = 30 + rnd() * 90; return `<path d="M${x} 180l14 ${h}l14-${h}z" fill="#0a0908"/>`; }).join('')}
<path d="M1500 120L1180 640H1260L1540 130Z" fill="#e4dcb9" opacity=".09"/>
<path d="M1380 160L1000 650H1050L1410 165Z" fill="#e4dcb9" opacity=".07"/>
<path d="M0 520Q400 480 800 500T1600 510V900H0Z" fill="#2a2a24"/>
<g fill="#1c1c18">
  <rect x="120" y="420" width="26" height="90"/><rect x="190" y="420" width="26" height="90"/><rect x="112" y="406" width="112" height="18"/>
  <rect x="260" y="440" width="22" height="70"/><rect x="310" y="450" width="24" height="60"/>
  <path d="M440 500v-80h240v80z"/><path d="M430 422h260l-130-50z"/>
  ${[0,1,2,3,4,5].map(i => `<rect x="${452 + i * 40}" y="425" width="14" height="75" fill="#2c2b25"/>`).join('')}
  <path d="M760 510v-60h260v60z"/><path d="M750 452h280l-30-36h-220z"/>
  <path d="M1080 510v-110h170v110z"/><path d="M1070 402l95-70 95 70z"/>
</g>
<path d="M1090 410l150 90M1240 410l-150 90M1165 400v110M1080 455h170" stroke="#2e2d27" stroke-width="6"/>
<rect x="1110" y="430" width="24" height="26" fill="#3a3a30"/>
<ellipse cx="380" cy="520" rx="70" ry="22" fill="#24231e"/>
<ellipse cx="900" cy="530" rx="60" ry="18" fill="#24231e"/>
<path d="M0 560Q800 530 1600 560V900H0Z" fill="#3a3730"/>
${bones(420, 560, 920, '#6b665a', '#ddd4bc')}
<path d="M1260 900Q1320 720 1600 700V900Z" fill="url(#gr-pit)"/>
<ellipse cx="1430" cy="800" rx="170" ry="50" fill="#000"/>
<ellipse cx="1180" cy="860" rx="90" ry="22" fill="#000" opacity=".9"/>
`, `
<linearGradient id="gr-air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1d19"/><stop offset=".6" stop-color="#4b4a3e"/><stop offset="1" stop-color="#2b2a24"/></linearGradient>
<linearGradient id="gr-pit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".85"/></linearGradient>`);

  seed = 3;
  bg.dream = svg(`
<rect width="1600" height="900" fill="url(#dr-air)"/>
<ellipse cx="800" cy="620" rx="760" ry="250" fill="#2d3b20"/>
<ellipse cx="800" cy="640" rx="680" ry="200" fill="#46562a"/>
${Array.from({length: 26}, () => { const x = 200 + rnd() * 1200, y = 560 + rnd() * 160, s = .6 + rnd() * .8; return `<ellipse cx="${x|0}" cy="${y|0}" rx="${(46 * s)|0}" ry="${(24 * s)|0}" fill="#c9c0a4" opacity=".75"/><ellipse cx="${x|0}" cy="${(y + 10 * s)|0}" rx="${(46 * s)|0}" ry="${(10 * s)|0}" fill="#556236" opacity=".9"/>`; }).join('')}
<path d="M1120 610q-14-120 20-170q40-10 50 40q10 60-10 130z" fill="#0d1208"/>
<circle cx="1152" cy="430" r="24" fill="#0d1208"/>
<path d="M1140 445q12 40 26 0" fill="#d8d3c0"/>
<path d="M1196 480L1250 640" stroke="#0d1208" stroke-width="7"/>
${Array.from({length: 70}, () => { const x = rnd() * 1600, y = rnd() * 520; return `<path d="M${x|0} ${y|0}l-4 ${(18 + rnd() * 24)|0}" stroke="#0a0c07" stroke-width="5" stroke-linecap="round"/>`; }).join('')}
<rect width="1600" height="900" fill="url(#dr-vig)"/>
`, `
<radialGradient id="dr-air" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#7a8a3a"/><stop offset="1" stop-color="#0e1308"/></radialGradient>
<radialGradient id="dr-vig" cx=".5" cy=".6" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>`);

  bg.london = svg(`
<rect width="1600" height="900" fill="url(#ld-fog)"/>
<path d="M0 520V260h120v-60h80v60h140V180h60v-40h20v40h70v340zM520 520V300h200v-80h30v80h160v300zM960 520V240h90V160h40v80h220v280zM1360 520V300h240v220z" fill="#6b6658" opacity=".55"/>
<path d="M0 560V360h220v200zM300 560V330h260v230zM700 560V380h300v180zM1100 560V340h280v220zM1440 560V400h160v160z" fill="#4a463c" opacity=".7"/>
<rect y="560" width="1600" height="340" fill="#3a372f"/>
<path d="M0 640H1600M0 720H1600" stroke="#2c2a24" stroke-width="3"/>
${[240, 760, 1280].map(x => `<rect x="${x}" y="360" width="8" height="300" fill="#1f1d19"/><rect x="${x - 14}" y="340" width="36" height="34" fill="#1f1d19"/><circle cx="${x + 4}" cy="357" r="80" fill="url(#ld-lamp)"/><rect x="${x - 8}" y="346" width="24" height="22" fill="#f0c766"/>`).join('')}
<rect width="1600" height="900" fill="#b6ae98" opacity=".18"/>
`, `
<linearGradient id="ld-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d887a"/><stop offset="1" stop-color="#5a5649"/></linearGradient>
<radialGradient id="ld-lamp"><stop offset="0" stop-color="#f3d38a" stop-opacity=".6"/><stop offset="1" stop-color="#f3d38a" stop-opacity="0"/></radialGradient>`);

  seed = 41;
  bg.dark = svg(`
<rect width="1600" height="900" fill="#030303"/>
${Array.from({length: 46}, () => { const x = rnd() * 1560 + 20, y = rnd() * 860 + 20, s = .5 + rnd(); return `<g opacity="${(.25 + rnd() * .7).toFixed(2)}"><circle cx="${x|0}" cy="${y|0}" r="${(3 * s).toFixed(1)}" fill="#b3362c"/><circle cx="${(x + 11 * s)|0}" cy="${y|0}" r="${(3 * s).toFixed(1)}" fill="#b3362c"/></g>`; }).join('')}
`);

  bg.asylum = svg(`
<rect width="1600" height="900" fill="#2a2b28"/>
${Array.from({length: 16}, (_, i) => `<rect x="${i * 100}" y="0" width="96" height="760" rx="10" fill="#33342f"/>`).join('')}
<rect x="1150" y="80" width="220" height="180" fill="#9fb0b0" opacity=".6"/>
${[0,1,2,3,4].map(i => `<rect x="${1160 + i * 48}" y="80" width="8" height="180" fill="#151614"/>`).join('')}
<path d="M1150 260L900 900H1560L1370 260Z" fill="#c7d6d4" opacity=".06"/>
<rect x="180" y="140" width="380" height="460" fill="#3e3222"/>
<rect x="196" y="156" width="348" height="428" fill="#4a3c28"/>
<rect y="760" width="1600" height="140" fill="#1b1c19"/>
${Array.from({length: 22}, (_, i) => `<rect x="${i * 76}" y="0" width="14" height="900" fill="#0b0c0b"/>`).join('')}
<rect y="0" width="1600" height="26" fill="#0b0c0b"/><rect y="860" width="1600" height="40" fill="#0b0c0b"/>
`);

  // ---------- 角色 ----------
  const person = (o) => `<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="cg-${o.id}" x1="0" x2="1"><stop offset="0" stop-color="${o.lit}"/><stop offset=".45" stop-color="${o.coat}"/><stop offset="1" stop-color="${o.dark}"/></linearGradient></defs>
<path d="M${200 - o.w} 800C${200 - o.w} 600 ${200 - o.w * .6} 500 200 492C${200 + o.w * .6} 500 ${200 + o.w} 600 ${200 + o.w} 800Z" fill="url(#cg-${o.id})"/>
<path d="M200 492l-44 10 44 120 44-120z" fill="${o.shirt}"/>
${o.tie || ''}
<path d="M${200 - o.w * .6} 520L200 640L${200 + o.w * .6} 520" stroke="${o.dark}" stroke-width="6" fill="none" opacity=".7"/>
<rect x="178" y="430" width="44" height="70" fill="${o.skinD}"/>
<ellipse cx="200" cy="${o.hy}" rx="${o.rx}" ry="${o.ry}" fill="${o.skin}"/>
<path d="M200 ${o.hy - o.ry}A${o.rx} ${o.ry} 0 0 1 200 ${o.hy + o.ry}Q${200 + o.rx * .4} ${o.hy} 200 ${o.hy - o.ry}Z" fill="${o.skinD}" opacity=".85"/>
<path d="M${200 - o.rx} ${o.hy}A${o.rx} ${o.ry} 0 0 1 ${200 - o.rx * .3} ${o.hy - o.ry * .95}" stroke="#f3e6cf" stroke-width="3" fill="none" opacity=".5"/>
<ellipse cx="${200 - o.rx * .38}" cy="${o.hy - 4}" rx="6" ry="4" fill="#1a1410"/>
<ellipse cx="${200 + o.rx * .38}" cy="${o.hy - 4}" rx="6" ry="4" fill="#1a1410"/>
<path d="M${200 - o.rx * .55} ${o.hy - 20}h${o.rx * .34}M${200 + o.rx * .21} ${o.hy - 20}h${o.rx * .34}" stroke="${o.brow}" stroke-width="5" stroke-linecap="round"/>
<path d="M196 ${o.hy + 2}q-6 22 6 24" stroke="${o.skinD}" stroke-width="4" fill="none"/>
<path d="M${200 - 14} ${o.hy + o.ry * .5}q14 6 28 0" stroke="#5a2e26" stroke-width="4" fill="none"/>
${o.extra || ''}
</svg>`;

  const ch = {};
  ch.norrys = person({ id: 'no', w: 175, coat: '#4c5866', lit: '#7d8a96', dark: '#232a33', shirt: '#cfc8b4', skin: '#e0b49a', skinD: '#b8866c', brow: '#5a3a22', hy: 360, rx: 82, ry: 84,
    tie: '<path d="M200 500l-10 14 10 70 10-70z" fill="#2a2f38"/>',
    extra: '<path d="M116 340Q120 262 200 260Q280 262 284 340Q260 300 200 298Q140 300 116 340Z" fill="#5a3e26"/><path d="M118 340q-6 36 10 60M282 340q6 36-10 60" stroke="#5a3e26" stroke-width="16" fill="none"/><rect x="138" y="292" width="124" height="22" rx="11" fill="#3a2a1a"/><circle cx="166" cy="303" r="16" fill="#6c8a8e" stroke="#2a2014" stroke-width="5"/><circle cx="234" cy="303" r="16" fill="#6c8a8e" stroke="#2a2014" stroke-width="5"/><circle cx="148" cy="380" r="14" fill="#d98a7a" opacity=".45"/><circle cx="252" cy="380" r="14" fill="#c27464" opacity=".4"/>' });
  ch.william = person({ id: 'wi', w: 150, coat: '#5e4b36', lit: '#8c775a', dark: '#2a2118', shirt: '#ddd6c4', skin: '#d4ab90', skinD: '#a87e66', brow: '#c8c2b4', hy: 330, rx: 62, ry: 82,
    tie: '<path d="M200 500l-10 14 10 70 10-70z" fill="#4a1e1e"/>',
    extra: '<path d="M138 340q0 120 62 140q62-20 62-140q-20 50-62 50q-42 0-62-50z" fill="#cfc8b8"/><path d="M170 380q30-14 60 0q-30 10-60 0z" fill="#e2dccd"/><path d="M140 300q-8-50 20-62M260 300q8-50-20-62" stroke="#cfc8b8" stroke-width="14" fill="none"/>' });
  ch.thornton = person({ id: 'th', w: 130, coat: '#1f2024', lit: '#4a4b52', dark: '#0d0d10', shirt: '#e3ded2', skin: '#d8b8a0', skinD: '#ab8c76', brow: '#1a1614', hy: 340, rx: 58, ry: 80,
    tie: '<path d="M182 500l18 10 18-10-18 14z" fill="#5a1a2a"/><path d="M178 496l22 12-22 12zM222 496l-22 12 22 12z" fill="#5a1a2a"/>',
    extra: '<path d="M142 330Q140 252 200 248Q262 252 258 320Q240 270 200 272Q160 274 142 330Z" fill="#141210"/><circle cx="178" cy="336" r="17" fill="none" stroke="#c9b26a" stroke-width="3"/><circle cx="222" cy="336" r="17" fill="none" stroke="#c9b26a" stroke-width="3"/><path d="M195 336h10" stroke="#c9b26a" stroke-width="3"/>' });
  ch.trask = person({ id: 'tr', w: 160, coat: '#6b6446', lit: '#958d68', dark: '#33301f', shirt: '#d6cfb8', skin: '#cda186', skinD: '#a17a62', brow: '#3a2a1c', hy: 350, rx: 68, ry: 78,
    extra: '<path d="M168 384q32-16 64 0q-10 12-32 6q-22 6-32-6z" fill="#3a2a1c"/><ellipse cx="200" cy="282" rx="110" ry="18" fill="#2a2418"/><path d="M140 286q0-62 60-64q60 2 60 64z" fill="#2a2418"/><rect x="140" y="268" width="120" height="12" fill="#4a3a22"/>' });
  ch.servant = person({ id: 'se', w: 150, coat: '#15151a', lit: '#3b3c44', dark: '#08080a', shirt: '#e8e4da', skin: '#d6b09a', skinD: '#a88670', brow: '#6a6a6a', hy: 345, rx: 64, ry: 80,
    tie: '<path d="M184 500l16 9 16-9-16 13z" fill="#0a0a0a"/>',
    extra: '<path d="M138 330q-4-40 16-56M262 330q4-40-16-56" stroke="#8a8a8a" stroke-width="16" fill="none"/>' });

  ch.cat = `<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="200" cy="790" rx="120" ry="12" fill="#000" opacity=".45"/>
<path d="M300 780q70-10 60-90q-6-40 20-60" stroke="#0c0b0a" stroke-width="22" fill="none" stroke-linecap="round"/>
<path d="M120 790q-10-150 40-210q-30-40-20-90l20-50 30 40h20l30-40 20 50q10 50-20 90q60 70 40 210z" fill="#0f0e0d"/>
<path d="M160 580q-20 80-20 200" stroke="#3a3836" stroke-width="4" fill="none" opacity=".7"/>
<path d="M140 450l20-50 22 32" stroke="#3a3836" stroke-width="3" fill="none"/>
<ellipse cx="182" cy="488" rx="10" ry="8" fill="#e8c440"/><ellipse cx="226" cy="488" rx="10" ry="8" fill="#e8c440"/>
<rect x="180" y="481" width="4" height="14" fill="#0f0e0d"/><rect x="224" y="481" width="4" height="14" fill="#0f0e0d"/>
</svg>`;
  ch['cat-alert'] = `<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="200" cy="790" rx="150" ry="12" fill="#000" opacity=".45"/>
<path d="M330 700q40-60 20-140q-6-30 14-50" stroke="#0c0b0a" stroke-width="40" fill="none" stroke-linecap="round"/>
<path d="M70 790l14-120q-10-40 20-70q60-90 160-80q60 10 80 60q20 50 4 100l-6 110h-34l-6-90q-60 20-120 4l-14 86z" fill="#0f0e0d"/>
<path d="M60 600q-10-50 20-70l-6-44 34 26q20-8 40 0l30-30v46q20 30 0 70q-50 30-118 2z" fill="#0f0e0d"/>
<path d="M130 520q60-60 150-56" stroke="#3a3836" stroke-width="4" fill="none" opacity=".7"/>
<ellipse cx="96" cy="566" rx="11" ry="10" fill="#f0d040"/><ellipse cx="138" cy="566" rx="11" ry="10" fill="#f0d040"/>
<rect x="94" y="557" width="3" height="18" fill="#0f0e0d"/><rect x="136" y="557" width="3" height="18" fill="#0f0e0d"/>
<path d="M100 598l8 10 8-10 8 10 8-10" stroke="#e9e1cf" stroke-width="3" fill="none"/>
</svg>`;

  return { bg, ch };
})();
