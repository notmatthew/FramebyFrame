// Branded line illustrations used in photo slots until a real photo is added.
// Cream ground, royal blue line work, red-orange accents, mono labels.
const B = '#1557d9', B2 = '#7c9ad6', R = '#ee4a36', K = '#16171a', C = '#f4f0e8';
const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 10}" fill="${o.fill || B}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''} letter-spacing="${o.ls ?? 1.4}">${s}</text>`;

const frame = (W, H, code, label) => `
<path d="M10 22V10h12M${W - 22} 10h12v12M${W - 10} ${H - 22}v12h-12M22 ${H - 10}H10v-12" fill="none" stroke="${K}" stroke-width="1.5"/>
${t(26, 30, `FIG ${code} / ${label}`)}
${t(W - 26, H - 20, 'ILLUSTRATION', { fill: K, anchor: 'end', size: 9 })}`;

const dots = (x, y, w, h, step = 9, fill = B, op = 0.5) => r(Math.floor(h / step), (j) => r(Math.floor(w / step), (i) => `<circle cx="${x + 4 + i * step}" cy="${y + 4 + j * step}" r="1.2" fill="${fill}" opacity="${op}"/>`)).trim();

const ART = {
  'show-systems': () => `
<rect x="70" y="52" width="260" height="104" fill="none" stroke="${B}" stroke-width="2.5"/>${dots(74, 56, 252, 96, 10)}
<path d="M70 104h260" stroke="${B}" stroke-width="1"/><path d="M192 104h16M200 96v16" stroke="${R}" stroke-width="2"/>
<path d="M40 232h320" stroke="${K}" stroke-width="2"/>
${r(3, (i) => `<rect x="${92 + i * 76}" y="${178 + (i === 1 ? -6 : 0)}" width="64" height="${i === 1 ? 48 : 42}" fill="${C}" stroke="${i === 1 ? R : B}" stroke-width="2"/><path d="M${100 + i * 76} ${196 + (i === 1 ? -6 : 0)}h40M${100 + i * 76} ${206 + (i === 1 ? -6 : 0)}h26" stroke="${B2}" stroke-width="3"/>`)}
${t(160, 252, 'PGM', { fill: R })}${t(92, 252, 'PVW')}${t(244, 252, 'MULTIVIEW')}`,

  'led-mapping': () => `
${r(24, (i) => `<rect x="${64 + (i % 6) * 46}" y="${60 + Math.floor(i / 6) * 46}" width="42" height="42" fill="${C}" stroke="${K}" stroke-opacity=".35"/>`)}
<path d="M85 81H315c16 0 16 46 0 46H85c-16 0-16 46 0 46H315c16 0 16 46 0 46H85" fill="none" stroke="${B}" stroke-width="3"/>
<circle cx="52" cy="81" r="7" fill="${R}"/><path d="M59 81h20" stroke="${R}" stroke-width="3"/>
${t(30, 108, 'P1', { fill: R })}${t(320, 252, '24 CABINETS / 1 PORT', { anchor: 'end' })}`,

  'field-reel': (W, H) => `
<path d="M40 90H${W - 40}M40 ${H - 90}H${W - 40}" stroke="${K}" stroke-width="2"/>
${r(16, (i) => `<rect x="${48 + i * 35}" y="78" width="18" height="8" fill="${K}"/><rect x="${48 + i * 35}" y="${H - 86}" width="18" height="8" fill="${K}"/>`)}
${r(4, (i) => `<rect x="${52 + i * 136}" y="104" width="124" height="${H - 208}" fill="${C}" stroke="${B}" stroke-width="2"/>`)}
${dots(56, 108, 116, H - 216, 10)}
<path d="M196 ${H - 112}l40-60 30 34 24-20 30 46z" fill="none" stroke="${B}" stroke-width="2"/>
<path d="M340 ${H - 110}V130h100v${H - 240}z" fill="none" stroke="${B2}" stroke-width="2"/><path d="M360 ${H - 130}h60M360 ${H - 150}h40" stroke="${B}" stroke-width="3"/>
${r(5, (i) => `<rect x="${476 + (i % 3) * 32}" y="${126 + Math.floor(i / 3) * 70}" width="26" height="60" fill="none" stroke="${B}" stroke-width="1.5"/>`)}
<circle cx="${W / 2}" cy="${H / 2}" r="34" fill="${R}"/><path d="M${W / 2 - 10} ${H / 2 - 16}v32l26-16z" fill="${C}"/>
${t(40, H - 48, 'TC 00:00:00:00', { fill: K })}${t(W - 40, H - 48, 'REEL / LED · PLAYBACK · SHOW SITE', { anchor: 'end' })}`,

  'touring-led': () => `
<path d="M40 54H360M40 54v184M360 54v184" stroke="${K}" stroke-width="2"/>${r(16, (i) => `<path d="M${40 + i * 20} 54l10 10 10-10" fill="none" stroke="${K}" stroke-width="1"/>`)}
<rect x="62" y="76" width="56" height="140" fill="none" stroke="${B}" stroke-width="2.5"/>${dots(64, 78, 52, 136, 8)}
<rect x="282" y="76" width="56" height="140" fill="none" stroke="${B}" stroke-width="2.5"/>${dots(284, 78, 52, 136, 8)}
<path d="M200 70l-60 150M200 70l60 150" stroke="${R}" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="200" cy="70" r="5" fill="${R}"/>
${r(14, (i) => `<path d="M${54 + i * 22} 256a9 9 0 0 1 18 0" fill="none" stroke="${K}" stroke-width="1.5"/>`)}
${t(90, 232, 'L', { anchor: 'middle' })}${t(310, 232, 'R', { anchor: 'middle' })}`,

  resolume: () => `
<rect x="40" y="48" width="320" height="200" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M40 66h320" stroke="${K}" stroke-width="1.5"/>
${t(50, 61, 'COMPOSITION', { fill: K, size: 8 })}
${r(3, (j) => `${t(48, 92 + j * 40, `L${3 - j}`, { size: 9 })}${r(6, (i) => `<rect x="${72 + i * 46}" y="${76 + j * 40}" width="40" height="30" fill="${(i + j * 2) % 5 === 1 ? B : 'none'}" fill-opacity="${(i + j * 2) % 5 === 1 ? .85 : 0}" stroke="${(i === 2 && j === 1) ? R : B}" stroke-width="${(i === 2 && j === 1) ? 2.5 : 1.5}"/>`)}`)}
<path d="M80 214h240" stroke="${B2}" stroke-width="4"/><rect x="186" y="204" width="14" height="20" fill="${R}"/>
${t(72, 240, 'A', { size: 9 })}${t(320, 240, 'B', { size: 9 })}`,

  imag: () => `
<path d="M40 200h320" stroke="${K}" stroke-width="2"/>
<rect x="110" y="50" width="180" height="112" fill="${C}" stroke="${B}" stroke-width="2.5"/>
<circle cx="200" cy="94" r="18" fill="none" stroke="${B}" stroke-width="2"/><path d="M164 162c4-32 68-32 72 0" fill="none" stroke="${B}" stroke-width="2"/>
<path d="M160 200v-14h80v14" fill="none" stroke="${K}" stroke-width="1.5"/>
${[70, 320].map((x) => `<rect x="${x - 16}" y="214" width="32" height="20" fill="none" stroke="${K}" stroke-width="2"/><path d="M${x + 16} 220l12-6v20l-12-6" fill="none" stroke="${K}" stroke-width="2"/><path d="M${x} 234l-14 28M${x} 234v28M${x} 234l14 28" stroke="${K}" stroke-width="1.5"/>`).join('')}
<path d="M70 214V180H110M320 214V180H290" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="4 4"/>
${t(200, 182, 'IMAG', { anchor: 'middle' })}${t(108, 230, 'CAM 1', { size: 9 })}${t(282, 230, 'CAM 2', { anchor: 'end', size: 9 })}`,

  'system-prep': () => `
<rect x="60" y="50" width="280" height="130" fill="none" stroke="${B}" stroke-width="2.5"/>
${[B, B2, C, R, B, K, B2].map((c, i) => `<rect x="${62 + i * 39.4}" y="52" width="39.4" height="90" fill="${c}"/>`).join('')}
<rect x="62" y="142" width="276" height="36" fill="${C}"/>${r(12, (i) => `<rect x="${62 + i * 23}" y="152" width="23" height="16" fill="${K}" opacity="${(i + 1) / 13}"/>`)}
<path d="M110 250l14-26h80l14 26z" fill="${C}" stroke="${K}" stroke-width="2"/><rect x="128" y="206" width="72" height="18" fill="none" stroke="${K}" stroke-width="2"/>
<path d="M218 240c40 0 40-60 80-60" fill="none" stroke="${R}" stroke-width="2"/>
${r(3, (i) => `<path d="M262 ${214 + i * 16}l5 5 9-10" fill="none" stroke="${B}" stroke-width="2"/><path d="M284 ${215 + i * 16}h50" stroke="${B2}" stroke-width="3"/>`)}`,

  'show-control': () => `
<rect x="40" y="70" width="320" height="170" fill="${C}" stroke="${K}" stroke-width="2"/>
${t(54, 98, 'PGM', { fill: R, size: 9 })}${t(54, 136, 'PVW', { size: 9 })}${t(54, 174, 'KEY', { fill: K, size: 9 })}
${r(8, (i) => `<rect x="${92 + i * 26}" y="84" width="20" height="20" fill="${i === 2 ? R : 'none'}" stroke="${i === 2 ? R : K}" stroke-width="1.5"/><rect x="${92 + i * 26}" y="122" width="20" height="20" fill="${i === 5 ? B : 'none'}" stroke="${i === 5 ? B : K}" stroke-width="1.5"/><circle cx="${102 + i * 26}" cy="170" r="7" fill="none" stroke="${B2}" stroke-width="1.5"/>`)}
<rect x="316" y="86" width="22" height="130" fill="none" stroke="${K}" stroke-width="1.5"/><rect x="306" y="140" width="42" height="10" fill="${K}"/>
<path d="M92 210h200" stroke="${B2}" stroke-width="3"/>${t(92, 228, 'AUTO · CUT · FTB', { fill: K, size: 9 })}`,

  'led-ceiling': () => `
<path d="M40 50h320l-60 90H100z" fill="${C}" stroke="${B}" stroke-width="2.5"/>
${r(7, (i) => `<path d="M${40 + i * 53.3} 50L${100 + i * 33.3} 140" stroke="${B}" stroke-width="1"/>`)}${r(3, (i) => `<path d="M${40 + (i + 1) * 15} ${50 + (i + 1) * 22.5}H${360 - (i + 1) * 15}" stroke="${B}" stroke-width="1"/>`)}
<path d="M140 95q60-30 120 0" fill="none" stroke="${R}" stroke-width="2"/>
${r(3, (j) => r(11 - j, (i) => `<circle cx="${80 + j * 12 + i * 24}" cy="${214 + j * 20}" r="7" fill="none" stroke="${K}" stroke-width="1.5"/>`))}`,

  'multi-panel': () => `
${[[60, 50, -8], [150, 40, 0], [240, 50, 8], [100, 110, -4], [200, 110, 4]].map(([x, y, a]) => `<g transform="rotate(${a} ${x + 45} ${y + 25})"><rect x="${x}" y="${y}" width="90" height="50" fill="${C}" stroke="${B}" stroke-width="2"/>${dots(x + 2, y + 2, 86, 46, 9)}</g>`).join('')}
<circle cx="200" cy="200" r="10" fill="none" stroke="${K}" stroke-width="2"/><path d="M200 210v34M200 220l-18-14M200 220l18-16M200 244l-12 24M200 244l12 24" stroke="${K}" stroke-width="2" fill="none"/>
<path d="M200 60l-40 140M200 60l40 140" stroke="${R}" stroke-width="1.5" stroke-dasharray="3 4"/>
<path d="M60 268h280" stroke="${K}" stroke-width="2"/>`,

  'wall-build': () => `
<path d="M40 250V90q160-70 320 0v160" fill="none" stroke="${K}" stroke-width="1.5" stroke-dasharray="2 5"/>
${r(40, (i) => { const row = Math.floor(i / 10), col = i % 10; const lit = row < 2 || (row === 2 && col < 6); return `<rect x="${80 + col * 24}" y="${104 + row * 32}" width="22" height="30" fill="${lit ? B : C}" fill-opacity="${lit ? (row === 2 ? .55 : .85) : 1}" stroke="${B}" stroke-width="1"/>`; })}
<path d="M80 ${104 + 2 * 32 + 15}H${80 + 6 * 24}" stroke="${R}" stroke-width="2"/><circle cx="${80 + 6 * 24 + 4}" cy="${104 + 2 * 32 + 15}" r="4" fill="${R}"/>
${t(80, 252, 'ROW 3 MAPPING', { fill: R })}${t(320, 252, '26 / 40', { anchor: 'end' })}`,

  'novalct-screen': () => `
<rect x="30" y="44" width="340" height="216" fill="${C}" stroke="${K}" stroke-width="2"/><path d="M30 62h340" stroke="${K}" stroke-width="1.5"/>
${r(3, (i) => `<circle cx="${352 - i * 12}" cy="53" r="3" fill="none" stroke="${K}"/>`)}${t(40, 57, 'SCREEN CONNECTION', { fill: K, size: 8 })}
${r(3, (j) => `${t(40, 98 + j * 54, `P${j + 1}`, { fill: j === 0 ? R : B, size: 9 })}<path d="M58 ${94 + j * 54}h12" stroke="${j === 0 ? R : B}" stroke-width="2"/>${r(10, (i) => `<rect x="${72 + i * 28}" y="${78 + j * 54}" width="24" height="34" fill="none" stroke="${B}" stroke-width="1.2"/>${t(84 + i * 28, 99 + j * 54, String(j * 10 + i + 1), { size: 7, anchor: 'middle', ls: 0 })}`)}<path d="M72 ${120 + j * 54}h276" stroke="${j === 0 ? R : B2}" stroke-width="1.5"/>`)}
${t(360, 252, '128 × 128 / CARD', { anchor: 'end', size: 8 })}`,

  'cabinet-map': () => `
${r(12, (i) => { const col = i % 4, row = Math.floor(i / 4), n = row * 4 + col + 1; return `<rect x="${44 + col * 80}" y="${54 + row * 66}" width="76" height="62" fill="${C}" stroke="${B}" stroke-width="1.5"/>${t(52 + col * 80, 74 + row * 66, `S:01`, { size: 9, ls: 0.5 })}${t(52 + col * 80, 90 + row * 66, `P:0${row + 1}`, { size: 9, fill: row === 0 ? R : B, ls: 0.5 })}${t(52 + col * 80, 106 + row * 66, `#${String(n).padStart(3, '0')}`, { size: 9, fill: K, ls: 0.5 })}`; })}`,

  'full-wall-map': (W, H) => `
<rect x="40" y="56" width="${W - 80}" height="${H - 116}" fill="${C}" stroke="${B}" stroke-width="2.5"/>
${r(12, (i) => `<path d="M${40 + (i + 1) * ((W - 80) / 12)} 56v${H - 116}" stroke="${B}" stroke-width=".8"/>`)}${r(4, (i) => `<path d="M40 ${56 + (i + 1) * ((H - 116) / 5)}H${W - 40}" stroke="${B}" stroke-width=".8"/>`)}
<path d="M40 ${H - 120}C160 ${H - 260} 260 ${H - 40} 380 ${H - 170}S560 ${H - 120} ${W - 40} ${H - 230}" fill="none" stroke="${R}" stroke-width="3"/>
${r(12, (i) => t(46 + i * ((W - 80) / 12), 72, `#${String(i + 1).padStart(3, '0')}`, { size: 7, ls: 0 }))}
${t(40, H - 30, 'S:01 · P:01–P:03 · MAP CONFIRMED', { fill: K })}`,

  'test-pattern': (W, H) => `
<rect x="40" y="48" width="${W - 80}" height="${H - 96}" fill="${C}" stroke="${B}" stroke-width="2.5"/>
${r(15, (i) => `<path d="M${40 + (i + 1) * ((W - 80) / 16)} 48v${H - 96}" stroke="${B2}" stroke-width=".8"/>`)}${r(7, (i) => `<path d="M40 ${48 + (i + 1) * ((H - 96) / 8)}H${W - 40}" stroke="${B2}" stroke-width=".8"/>`)}
<circle cx="${W / 2}" cy="${H / 2}" r="${(H - 96) / 2.4}" fill="none" stroke="${B}" stroke-width="2.5"/>
<path d="M${W / 2} 48v${H - 96}M40 ${H / 2}H${W - 40}" stroke="${R}" stroke-width="2"/>
${[B, B2, C, R, K, B].map((c, i) => `<rect x="${W / 2 - 120 + i * 40}" y="${H / 2 - 26}" width="40" height="52" fill="${c}"/>`).join('')}
${[[40, 48], [W - 40, 48], [40, H - 48], [W - 40, H - 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${R}" stroke-width="2"/>`).join('')}
${t(W / 2, H - 22, 'FULL CANVAS / TEST PATTERN', { anchor: 'middle', fill: K })}`,
};


// Rental gear, drawn at 640 x 360.
const wallGrid = (x, y, cols, rows, cw, ch, lit = 0) => r(cols * rows, (i) => `<rect x="${x + (i % cols) * cw}" y="${y + Math.floor(i / cols) * ch}" width="${cw - 2}" height="${ch - 2}" fill="${i < lit ? B : C}" fill-opacity="${i < lit ? .8 : 1}" stroke="${B}" stroke-width="1.2"/>`);
const dim = (x1, y1, x2, y2, label, vertical = false) => vertical
  ? `<path d="M${x1} ${y1}v${y2 - y1}M${x1 - 5} ${y1}h10M${x1 - 5} ${y2}h10" stroke="${R}" stroke-width="1.5"/>${t(x1 - 10, (y1 + y2) / 2 + 4, label, { fill: R, anchor: 'end' })}`
  : `<path d="M${x1} ${y1}h${x2 - x1}M${x1} ${y1 - 5}v10M${x2} ${y1 - 5}v10" stroke="${R}" stroke-width="1.5"/>${t((x1 + x2) / 2, y1 - 10, label, { fill: R, anchor: 'middle' })}`;
const box = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C}" stroke="${K}" stroke-width="2"/>${extra}`;
const cable = (d) => `<path d="${d}" fill="none" stroke="${R}" stroke-width="2"/>`;
const fader = (x, y, h, pos) => `<path d="M${x} ${y}v${h}" stroke="${B2}" stroke-width="2"/><rect x="${x - 5}" y="${y + pos}" width="10" height="7" fill="${K}"/>`;
const knobs = (x, y, n, step = 16) => r(n, (i) => `<circle cx="${x + i * step}" cy="${y}" r="4.5" fill="none" stroke="${B}" stroke-width="1.5"/>`);

Object.assign(ART, {
  'rent-p125-posters': () => `
${[200, 380].map((x) => `<rect x="${x}" y="66" width="70" height="200" fill="${C}" stroke="${B}" stroke-width="2.5"/>${dots(x + 2, 68, 66, 196, 6, B, .55)}<path d="M${x + 35} 266v26M${x + 10} 292h50" stroke="${K}" stroke-width="2"/><circle cx="${x + 14}" cy="300" r="5" fill="none" stroke="${K}" stroke-width="2"/><circle cx="${x + 56}" cy="300" r="5" fill="none" stroke="${K}" stroke-width="2"/>`).join('')}
${box(300, 238, 50, 26, t(325, 255, 'TAURUS', { size: 7, anchor: 'middle', fill: K, ls: .5 }))}
${cable('M300 251c-14 0-16-20-30-20M350 251c14 0 16-20 30-20')}
${t(320, 330, 'PAIR / P1.25', { anchor: 'middle' })}`,
  'rent-26mm-wall': () => `${wallGrid(200, 60, 6, 5, 42, 42)}<rect x="200" y="60" width="250" height="208" fill="none" stroke="${B}" stroke-width="2.5"/>${dim(200, 300, 450, 300, '≈ 3 M')}${dim(170, 60, 170, 268, '≈ 2.5 M', true)}${t(470, 80, '6 × 5', { fill: K })}${t(470, 96, '30 TILES', { fill: K, size: 9 })}${t(470, 112, '2.6MM', { size: 9 })}`,
  'rent-29mm-wall': () => `${wallGrid(110, 74, 12, 6, 36, 34)}<rect x="110" y="74" width="430" height="202" fill="none" stroke="${B}" stroke-width="2.5"/>${dim(110, 306, 540, 306, '≈ 6 M')}${dim(86, 74, 86, 276, '≈ 3 M', true)}${t(540, 62, '12 × 6 / 72 TILES / 2.9MM', { anchor: 'end', fill: K, size: 9 })}`,
  'rent-ip65-wall': () => `${wallGrid(120, 86, 12, 4, 30, 52)}<rect x="120" y="86" width="358" height="206" fill="none" stroke="${B}" stroke-width="2.5"/>
<circle cx="540" cy="96" r="20" fill="none" stroke="${R}" stroke-width="2.5"/>${r(8, (i) => { const a = i * Math.PI / 4; return `<path d="M${540 + Math.cos(a) * 28} ${96 + Math.sin(a) * 28}L${540 + Math.cos(a) * 38} ${96 + Math.sin(a) * 38}" stroke="${R}" stroke-width="2.5"/>`; })}
<path d="M110 310h380" stroke="${K}" stroke-width="2"/>${t(120, 74, '48 PANELS · 500 × 1000 MM', { fill: K, size: 9 })}${t(540, 150, 'IP65', { anchor: 'middle', fill: R })}`,
  'rent-videohub': () => `${box(80, 120, 480, 90)}<rect x="96" y="136" width="70" height="40" fill="none" stroke="${B}" stroke-width="2"/>${t(131, 160, '40×40', { anchor: 'middle', size: 9, ls: .5 })}
${r(2, (j) => r(20, (i) => `<circle cx="${190 + i * 18}" cy="${146 + j * 28}" r="6" fill="none" stroke="${i === 3 && j === 0 ? R : B}" stroke-width="1.6"/><circle cx="${190 + i * 18}" cy="${146 + j * 28}" r="1.6" fill="${B}"/>`))}
<path d="M80 120l-14 0v90h14M560 120l14 0v90h-14" fill="none" stroke="${K}" stroke-width="2"/>
${cable('M244 146c0 70-120 40-120 110')}${t(124, 276, 'PGM', { fill: R, anchor: 'middle' })}${t(320, 236, '3G-SDI · 40 IN / 40 OUT', { anchor: 'middle', fill: K, size: 9 })}`,
  'rent-micca': () => `${box(150, 190, 110, 50)}<rect x="164" y="214" width="20" height="8" fill="none" stroke="${B}" stroke-width="1.5"/><rect x="194" y="214" width="26" height="4" fill="none" stroke="${B}" stroke-width="1.5"/>${t(205, 206, 'HD', { size: 8, fill: K, anchor: 'middle' })}
${cable('M260 215c60 0 50-70 110-70')}<rect x="370" y="80" width="180" height="110" fill="${C}" stroke="${B}" stroke-width="2.5"/>
<path d="M440 120a22 22 0 1 1-6 22" fill="none" stroke="${B}" stroke-width="2.5"/><path d="M430 136l4 8 8-6" fill="none" stroke="${B}" stroke-width="2.5"/>${t(460, 212, 'LOOP', { anchor: 'middle' })}${t(205, 262, 'USB / SD', { anchor: 'middle', size: 9 })}`,
  'rent-x32': () => `<path d="M80 250l30-150h280l30 150z" fill="${C}" stroke="${K}" stroke-width="2"/><rect x="210" y="114" width="90" height="46" fill="none" stroke="${B}" stroke-width="2"/>
${r(16, (i) => fader(108 + i * 18.5, 176, 56, (i * 13) % 40))}${knobs(120, 132, 5, 16)}
${r(3, (i) => box(462, 70 + i * 74, 110, 50, knobs(480, 95 + i * 74, 4, 18)))}${cable('M420 210c20 0 20-110 42-110M420 210c20 0 20-36 42-36M420 210c20 0 20 38 42 38')}
${t(250, 290, 'X32 + 3 × SD8', { anchor: 'middle' })}${t(517, 62, 'STAGE', { anchor: 'middle', fill: K, size: 9 })}`,
  'rent-m32r': () => `<path d="M110 240l20-110h200l20 110z" fill="${C}" stroke="${K}" stroke-width="2"/><rect x="200" y="142" width="64" height="36" fill="none" stroke="${B}" stroke-width="2"/>
${r(8, (i) => fader(150 + i * 22, 190, 40, (i * 11) % 28))}${knobs(146, 152, 3, 16)}
${r(2, (i) => box(430, 96 + i * 100, 150, 56, `${r(2, (j) => r(8, (k) => `<circle cx="${446 + k * 16}" cy="${112 + i * 100 + j * 20}" r="5" fill="none" stroke="${B}" stroke-width="1.4"/>`))}`))}
${cable('M350 200c40 0 40-76 80-76M350 200c40 0 40 24 80 24')}${t(230, 280, 'M32R + 2 × DL16', { anchor: 'middle' })}${t(505, 84, 'AES50', { anchor: 'middle', fill: R, size: 9 })}`,
  'rent-p16': () => `${box(80, 150, 120, 50, t(140, 180, 'P16-D', { anchor: 'middle', size: 9, fill: K }))}
${r(4, (i) => `${box(270 + i * 82, 110, 66, 100, `${r(4, (j) => knobs(282 + i * 82, 128 + j * 16, 3, 20))}<rect x="${280 + i * 82}" y="194" width="46" height="8" fill="none" stroke="${B2}" stroke-width="1.5"/>`)}`)}
${cable('M200 175c30 0 30-40 70-40')}<path d="M${270 + 3 * 82 + 33} 250a22 22 0 0 1 44 0" fill="none" stroke="${K}" stroke-width="2"/>
${t(430, 238, 'P16-M × N', { anchor: 'middle' })}${t(140, 222, 'ULTRANET', { anchor: 'middle', fill: R, size: 9 })}`,
});

const CODES = Object.fromEntries(Object.keys(ART).map((k, i) => [k, String(i + 1).padStart(2, '0')]));

export function illus(file, label, wide = false, code = null) {
  const key = file.replace(/\.(jpg|jpeg|png|webp|mp4)$/i, '');
  const art = ART[key];
  if (!art) return null;
  const [W, H] = wide || key.startsWith('rent-') ? [640, 360] : [400, 300];
  return `<svg class="illus" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${frame(W, H, code || CODES[key], String(label || key.replace(/-/g, ' ')).toUpperCase())}${art(W, H)}</svg>`;
}
