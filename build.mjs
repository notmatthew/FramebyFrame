// Builds the static Frame by Frame Productions site.
//   node build.mjs            -> public/  (clean URLs, for Vercel)
//   node build.mjs --preview  -> preview/ (relative .html links, photo slots marked)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { illus } from './illus.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PREVIEW = process.argv.includes('--preview');
const PUB = path.join(ROOT, 'public');
const OUT = PREVIEW ? path.join(ROOT, 'preview') : PUB;
const SITE = 'https://framebyframeav.com';

const BIZ = {
  name: 'Frame by Frame Productions',
  owner: 'Matthew Gonzalez',
  email: 'hello@framebyframeav.com',
  linkedin: 'https://www.linkedin.com/in/matthew-gonzalez1',
  instagram: 'https://www.instagram.com/framebyframeav/',
  youtube: 'https://www.youtube.com/@framebyframeav',
  ytVideo: 'vCC97FdDAJE',
  tagline: 'Complex video. Calm execution.',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- links ----------
let depth = 0;
const L = (target = '', hash = '', query = '') => {
  if (PREVIEW) return '../'.repeat(depth) + (target || 'index') + '.html' + (query ? '?' + query : '') + (hash ? '#' + hash : '');
  return '/' + target + (query ? '?' + query : '') + (hash ? '#' + hash : '');
};
const A = (file) => (PREVIEW ? '../'.repeat(depth) : '/') + file;
const contact = (service, item) => {
  const q = new URLSearchParams();
  if (service) q.set('service', service);
  if (item) q.set('item', item);
  return L('contact', 'inquiry', q.toString());
};
const SERVICE = { crew: 'Technical crew / operator support', rental: 'LED wall / video rental', full: 'Full video / AV package' };

// ---------- pieces ----------
const squares = (cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="26" height="26" fill="none" stroke="#1557d9" stroke-width="3.2"/><rect x="11" y="11" width="26" height="26" fill="none" stroke="#7c9ad6" stroke-width="3.2"/><rect x="19" y="19" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>`;
const logo = (href) => `<a class="logo" href="${href}" aria-label="${BIZ.name} home"><span class="word"><b>Frame</b><b>By Frame</b><i><s></s><u></u>Productions</i></span>${squares()}</a>`;
const btn = (href, text, solid = false, arrow = '→') => `<a class="btn${solid ? ' solid' : ''}" href="${href}">${text}<span class="a" aria-hidden="true">${arrow}</span></a>`;
const plist = (items) => `<ul class="plist">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const secLabel = (n, t) => `<div class="sec-label"><span class="n">${n}</span><span class="t">${t}</span></div>`;
const plus = `<span class="plus" aria-hidden="true">+</span>`;

const camIcon = `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="4" y="14" width="80" height="56" fill="none" stroke="#1557d9" stroke-width="3"/><path d="M84 32l30-14v44L84 48" fill="none" stroke="#1557d9" stroke-width="3"/><circle cx="44" cy="42" r="14" fill="none" stroke="#16171a" stroke-width="3"/><circle cx="44" cy="42" r="3" fill="#ee4a36"/></svg>`;
let figN = 0;
const nextFig = () => String(++figN).padStart(2, '0');
const has = (file) => fs.existsSync(path.join(PUB, 'images', file));
// A photo slot: uses public/images/<file> when it exists, otherwise a branded placeholder.
const swap = (file) => (PREVIEW ? `<em class="swap">Swap in a photo: images/${file}</em>` : '');
const photo = (file, alt, label, caption, cls = '') => {
  const capFor = (extra) => (label || extra ? `<figcaption>${label ? `<span>${label}</span><strong>${caption}</strong>` : ''}${extra}</figcaption>` : '');
  const cap = capFor('');
  if (has(file)) return `<figure class="fig ${cls}"><img src="${A('images/' + file)}" alt="${esc(alt)}" loading="lazy">${cap}</figure>`;
  return `<figure class="fig ${cls}"><div class="ph" role="img" aria-label="${esc('Illustration: ' + alt)}">${illus(file, label || 'LED wall build', cls.includes('wide'), nextFig()) || camIcon}</div>${capFor(swap(file))}</figure>`;
};
const video = (file, poster, alt, label, caption, cls = '') => {
  const cap = `<figcaption><span>${label}</span><strong>${caption}</strong></figcaption>`;
  if (has(file)) return `<figure class="fig ${cls}"><video src="${A('images/' + file)}" ${has(poster) ? `poster="${A('images/' + poster)}"` : ''} controls muted playsinline preload="metadata" aria-label="${esc(alt)}"></video>${cap}</figure>`;
  const sw = PREVIEW ? `<em class="swap">Add the clip to play it: images/${file}</em>` : '';
  if (poster && has(poster)) return `<figure class="fig ${cls}"><img src="${A('images/' + poster)}" alt="${esc(alt)}" loading="lazy">${`<figcaption><span>${label}</span><strong>${caption}</strong><a class="yt-link" href="${BIZ.youtube}" target="_blank" rel="noopener">${ytIcon}Watch more on YouTube</a>${sw}</figcaption>`}</figure>`;
  return `<figure class="fig ${cls}"><div class="ph" role="img" aria-label="${esc('Illustration: ' + alt)}">${illus(file, label, cls.includes('wide'), nextFig()) || camIcon}</div><figcaption><span>${label}</span><strong>${caption}</strong>${sw}</figcaption></figure>`;
};

const ytEmbed = (id, title, label, caption) => `<figure class="fig wide yt"><div class="yt-frame" data-yt="${id}" data-title="${esc(title)}">
<button class="yt-play" type="button" aria-label="${esc('Play video: ' + title)}"><span class="yt-kicker">Frame Show School</span><span class="yt-title">${title}</span><span class="yt-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l12 7-12 7z" fill="currentColor"/></svg></span><span class="yt-meta">Plays from YouTube</span></button>
<noscript><a class="yt-play" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="yt-title">${title}</span><span class="yt-meta">Watch on YouTube</span></a></noscript></div>
<figcaption><span>${label}</span><strong>${caption}</strong><a class="yt-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Open on YouTube</a></figcaption></figure>`;

const pmHref = () => (PREVIEW ? A('pixel-mapper/index.html') : '/pixel-mapper');
const pmCard = () => `<article class="pm-card" id="pixel-mapper">
<div class="pm-art" aria-hidden="true">${Array.from({ length: 15 }, (_, i) => `<i${[0, 1, 2, 7, 6, 5].includes(i) ? ' class="on"' : ''}${i === 5 ? ' data-end' : ''}></i>`).join('')}<b class="pm-port">P1</b></div>
<div class="pm-body"><span class="mono">Play · 5 levels</span><h2>Pixel Mapper</h2>
<p>Patch the data run from each processor port to every cabinet on the wall. Route around the truss, don’t cross cables, and keep every port inside its load. From First Patch to Full Rig.</p>
<a class="btn solid" href="${pmHref()}">Play Pixel Mapper<span class="a" aria-hidden="true">→</span></a></div>
</article>`;
const mmHref = () => (PREVIEW ? A('mirror-mirror/index.html') : '/mirror-mirror');
const mmCard = () => `<article class="pm-card" id="mirror-mirror">
<div class="mm-art"><img src="${A('images/mirror-mirror.jpg')}" alt="3D view of a tall wedding mirror display with names in gold script, beside flowers and candles" loading="lazy"></div>
<div class="pm-body"><span class="mono">Explore · 3D</span><h2>Mirror Mirror</h2>
<p>A wedding mirror that says hello. Look around the entrance in 3D, flip through the welcome sign, seating, photo wall and guestbook, and put your own names on it.</p>
<a class="btn solid" href="${mmHref()}">Open Mirror Mirror<span class="a" aria-hidden="true">→</span></a></div>
</article>`;

const igIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>`;
const ytIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>`;
const sgIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="3" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="13" width="8" height="8" fill="currentColor"/></svg>`;
const socials = (cls = '') => `<div class="socials ${cls}"><a class="soc" href="${BIZ.instagram}" target="_blank" rel="noopener">${igIcon}<span><small>Instagram</small>@framebyframeav</span></a><a class="soc" href="${BIZ.youtube}" target="_blank" rel="noopener">${ytIcon}<span><small>YouTube</small>@framebyframeav</span></a></div>`;

// Real field photos, used in the galleries. shape: tall | wide | sq
const WORK = [
  ['show-control.jpg', 'Matthew Gonzalez at the show-control position during a large outdoor live event', 'Show control', 'Technical operation in live environments', 'tall'],
  ['led-ceiling.jpg', 'Immersive LED ceiling above a live audience', 'Immersive LED', 'Ceiling environment', 'tall'],
  ['wall-build.jpg', 'Side view of an LED wall in an ornate ballroom, with rows lighting up and cabinet labels visible as the wall is mapped', 'LED wall build', 'Rows lighting up as they map', 'wide'],
  ['touring-led.jpg', 'Large-format LED columns operating in an outdoor live-event environment', 'Touring video', 'Large-format LED under live show conditions', 'tall'],
  ['imag.jpg', 'Corporate event stage with large IMAG display and broadcast cameras', 'Broadcast + IMAG', 'Camera support and live image magnification', 'tall'],
  ['resolume.jpg', 'Resolume media-server interface at a live show-control position', 'Media server', 'Resolume programming and cue preparation', 'tall'],
  ['cabinet-map.jpg', 'LED wall cabinets each labelled with sending card, port, and cabinet number during a mapping test', 'Cabinet map', 'Every cabinet addressed and verified', 'wide'],
  ['multi-panel.jpg', 'Live performance beneath a multi-panel LED ceiling', 'Live visuals', 'Multi-panel playback', 'tall'],
  ['show-systems.jpg', 'Video control position facing a live event stage and display system', 'Video control', 'Playback, monitoring, and live display', 'tall'],
  ['ballroom-test.jpg', 'Ballroom video system showing color bars during pre-show testing', 'System prep', 'Ballroom testing before doors', 'tall'],
  ['led-mapping.jpg', 'LED processor mapping interface during system configuration', 'LED engineering', 'Panel mapping and processor configuration', 'tall'],
  ['system-prep.jpg', 'LED display environment during pre-show system preparation', 'System prep', 'Display configuration before doors', 'tall'],
];
const gallery = (items, cls = '') => `<div class="mosaic ${cls}">${items.filter(([f]) => has(f)).map(([f, alt, label, cap, shape]) => `<a class="shot ${shape}" href="${A('images/' + f)}" data-lb data-cap="${esc(label + ' / ' + cap)}"><img src="${A('images/' + f)}" alt="${esc(alt)}" loading="lazy"><span class="tcap"><b>${label}</b><em>${cap}</em></span></a>`).join('')}</div>`;

const signalPlan = `<svg class="schem" viewBox="0 0 560 520" role="img" aria-label="Signal plan drawing: four inputs feed a primary processor that drives an LED canvas and four outputs, with a redundant backup path">
<defs><pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(21,87,217,.16)" stroke-width="1"/></pattern><pattern id="d" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.1" fill="rgba(21,87,217,.45)"/></pattern></defs>
<rect x="0" y="0" width="560" height="520" fill="url(#g)"/>
<text x="16" y="24" font-size="11" fill="#1557d9" letter-spacing="1.5">SYSTEM / VIDEO SIGNAL PLAN</text>
<line x1="190" y1="54" x2="500" y2="54" stroke="#1557d9"/><rect x="314" y="44" width="62" height="20" fill="#f4f0e8"/><text x="345" y="58" font-size="11" fill="#1557d9" text-anchor="middle">7680 px</text>
<rect x="190" y="76" width="310" height="150" fill="url(#d)" stroke="#1557d9" stroke-width="2.5"/>
<line x1="345" y1="76" x2="345" y2="226" stroke="#1557d9" stroke-width="1"/><line x1="190" y1="151" x2="500" y2="151" stroke="#1557d9" stroke-width="1"/>
<path d="M337 151h16M345 143v16" stroke="#ee4a36" stroke-width="2"/>
${['SDI 01', 'SDI 02', 'HDMI 01', 'DP 01'].map((t, i) => `<text x="16" y="${108 + i * 26}" font-size="11" fill="#1557d9">${t}</text><line x1="76" y1="${104 + i * 26}" x2="170" y2="${104 + i * 26}" stroke="#1557d9"/>`).join('')}
<rect x="190" y="256" width="200" height="38" fill="#f4f0e8" stroke="#1557d9" stroke-width="1.5"/><text x="290" y="279" font-size="11" fill="#1557d9" text-anchor="middle" letter-spacing="1">PRIMARY PROCESSOR</text>
<rect x="180" y="318" width="220" height="160" fill="#f4f0e8" stroke="#1557d9" stroke-width="1.5"/>
${Array.from({ length: 20 }, (_, i) => `<rect x="${206 + (i % 5) * 42}" y="${340 + Math.floor(i / 5) * 34}" width="6" height="6" fill="#1557d9" opacity="${[1, .45, .7, 1, .45][(i * 3) % 5]}"/>`).join('')}
<path d="M228 450V366h92" fill="none" stroke="#ee4a36" stroke-width="2"/><path d="M290 430v-34h60" fill="none" stroke="#ee4a36" stroke-width="2"/>
${['OUT 01', 'OUT 02', 'OUT 03', 'OUT 04'].map((t, i) => `<line x1="410" y1="${352 + i * 30}" x2="480" y2="${352 + i * 30}" stroke="#ee4a36" stroke-dasharray="2 3"/><text x="488" y="${356 + i * 30}" font-size="11" fill="#1557d9">${t}</text>`).join('')}
<text x="540" y="506" font-size="10" fill="#ee4a36" letter-spacing="1" text-anchor="end">REDUNDANCY PATH / ACTIVE</text>
<path d="M290 226v30M290 294v24" stroke="#1557d9" stroke-width="1.5"/>
</svg>`;

const dualPort = `<svg class="schem" viewBox="0 0 520 300" role="img" aria-label="Drawing of a dual-port LED canvas map: two data ports snake through rows of cabinets">
<rect x="0" y="0" width="520" height="300" fill="#f4f0e8"/>
<text x="20" y="30" font-size="11" fill="#1557d9" letter-spacing="1.5">TECHNICAL MARK / DUAL-PORT CANVAS</text>
${Array.from({ length: 24 }, (_, i) => `<rect x="${60 + (i % 8) * 50}" y="${60 + Math.floor(i / 8) * 64}" width="46" height="60" fill="none" stroke="#16171a" stroke-opacity=".35"/>`).join('')}
<path d="M83 90H433M433 90v0" stroke="#1557d9" stroke-width="3" fill="none"/><path d="M433 90c18 0 18 64 0 64H83" stroke="#1557d9" stroke-width="3" fill="none"/>
<path d="M83 218H433" stroke="#ee4a36" stroke-width="3" fill="none"/>
<circle cx="60" cy="90" r="7" fill="#1557d9"/><circle cx="60" cy="218" r="7" fill="#ee4a36"/>
<text x="20" y="94" font-size="11" fill="#1557d9">P1</text><text x="20" y="222" font-size="11" fill="#ee4a36">P2</text>
<text x="20" y="282" font-size="10" fill="#16171a" opacity=".6" letter-spacing="1">PORT 1 / ROWS 1–2 · PORT 2 / ROW 3</text>
</svg>`;

const sideHero = (n, label) => `<div class="hero-side"><span class="big">${n}</span><span class="mono" style="color:var(--blue)">${label}</span></div>`;

// Hero for the service pages
const serviceHero = ({ n, sec, label, kicker, title, lede, ctas }) => `
<section class="hero sec grid-bg">${plus}<div class="wrap">${secLabel(n, sec)}
<div class="two" style="grid-template-columns:minmax(0,.35fr) minmax(0,1.65fr)">${sideHero(n, label)}
<div><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${lede}</p><div class="btns">${ctas}</div></div></div></div></section>`;

const scopeBlock = (title, scope, sideTitle, side) => `
<section class="sec"><div class="wrap scope">
<div><p class="kicker plain">What you get</p><h2 style="font-size:clamp(26px,2.8vw,38px);line-height:1.1">${title}</h2></div>
<div><p class="mono" style="color:var(--ink3)">Scope</p>${scope.map((s) => `<div class="item">${s}</div>`).join('')}</div>
<div class="panel"><span class="mono">${sideTitle}</span><ul class="olist">${side.map((s) => `<li>${s}</li>`).join('')}</ul></div>
</div></section>`;

const trioBlock = (items, envs) => `
<section class="sec grid-bg"><div class="wrap">
<p class="kicker plain">Built around the production</p><h2 style="max-width:14em;margin-bottom:40px">The requirement comes first. The technical path follows.</h2>
<div class="trio">${items.map((t, i) => `<article><span class="mono">0${i + 1} / ${['The problem', 'What you need', 'How we help'][i]}</span><p>${t}</p></article>`).join('')}</div>
<div class="envs"><div><span class="mono">Production environments</span><strong>Support shaped around the room, audience, system, and show.</strong></div><ul>${envs.map((e) => `<li>${e}</li>`).join('')}</ul></div>
</div></section>`;

const workflowBlock = (route, steps, outputs) => `
<section class="sec dark grid-bg"><div class="wrap two">
<div><p class="kicker plain" style="color:var(--blue2)">${route} / How it works</p><h2>What happens after you reach out.</h2><p class="lede">A practical path from the first project details to a show-ready answer.</p>
<div class="panel" style="background:var(--night2);border-color:rgba(255,255,255,.2);margin-top:36px"><span class="mono" style="color:var(--blue2)">What you get back</span><strong class="lg" style="color:#ece8df">A real answer, not a generic sales call.</strong><ul class="plist" style="color:#ece8df">${outputs.map((o) => `<li>${o}</li>`).join('')}</ul></div></div>
<div class="steps" style="border-color:rgba(124,154,214,.35)">${steps.map(([k, h, p], i) => `<div class="step"><span class="n">0${i + 1}<br>${k}</span><div><strong>${h}</strong><em>${p}</em></div><span class="a" aria-hidden="true">${i < steps.length - 1 ? '→' : '●'}</span></div>`).join('')}</div>
</div></section>`;

const ctaBlock = (kicker, title, button) => `
<section class="sec cta grid-bg">${plus}<div class="wrap"><p class="kicker">${kicker}</p><h2>${title}</h2><div class="btns">${button}</div>
<div class="contact-big"><a href="mailto:${BIZ.email}">${BIZ.email}</a></div></div></section>`;

// ---------- layout ----------
const NAV = [
  ['About', 'about', ''],
  ['Crew', 'crew', ''],
  ['Rentals', 'rental', ''],
  ['Production', 'production', '', [['Permanent LED', 'permanent-led'], ['Graduations', 'graduations']]],
  ['Work', 'field-guide', '', [['Field Work', 'work']]],
  ['Contact', 'contact', ''],
];
// Every page in the menu, children included (footer, 404)
const NAV_FLAT = NAV.flatMap(([t, s, h, kids]) => [[t, s, h], ...(kids || []).map(([kt, ks]) => [kt, ks, ''])]);
const navHTML = (current) => NAV.map(([t, s, h, kids]) => {
  const here = current === t ? ' aria-current="page"' : '';
  if (!kids) return `<a href="${L(s, h)}"${here}>${t}</a>`;
  const inKids = kids.some(([kt]) => kt === current);
  return `<div class="nav-group${inKids ? ' in' : ''}"><div class="nav-top"><a href="${L(s, h)}"${here}>${t}</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="sub-${s}" aria-label="Show ${t} pages"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>
<ul class="nav-sub" id="sub-${s}">${kids.map(([kt, ks]) => `<li><a href="${L(ks)}"${current === kt ? ' aria-current="page"' : ''}>${kt}</a></li>`).join('')}</ul></div>`;
}).join('');

const layout = ({ slug, title, desc, body, current, ldjson = '' }) => {
  const canonical = SITE + (slug === 'index' ? '/' : '/' + slug);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${PREVIEW ? `<meta name="claude:search" content="Preview of the rebuilt Frame by Frame Productions website, an LED and video production support business in Los Angeles. Pages cover crew, rentals, full production, permanent LED, graduations, field work and a contact form. Cream background, royal blue and black, bold headlines and signal-flow drawings.">` : ''}
<meta name="description" content="${esc(desc)}">
${slug === "404" ? "<meta name=\"robots\" content=\"noindex\">" : `<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${BIZ.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
${has('og.jpg') ? `<meta property="og:image" content="${SITE}/images/og.jpg">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4f0e8">
<link rel="icon" href="${A('favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${A('fonts/inter-tight-latin-800-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A('styles.css')}">
${ldjson}
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<div class="rail" aria-hidden="true"><span class="v">Signal flow</span><i class="on"></i><i></i><i></i><i></i><span class="s">Active</span></div>
<header class="head"><div class="wrap">
${logo(L(''))}
<nav class="nav" id="nav" aria-label="Main">${navHTML(current)}</nav>
${btn(L('contact', 'inquiry'), 'Request availability', false, '↗')}
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
</div></header>
<main id="content">
${body}
</main>
<footer class="site-foot"><div class="wrap">
<p class="tag">Complex video.<br><em>Calm execution.</em></p>
<div class="foot-grid">
<div>${logo(L(''))}<p style="margin-top:20px">${BIZ.owner} · Los Angeles, California · Available for travel</p></div>
<div><span class="mono">Reach us</span><ul><li><a href="mailto:${BIZ.email}">${BIZ.email}</a></li><li><a href="${BIZ.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${BIZ.youtube}" target="_blank" rel="noopener">YouTube</a></li><li><a href="${L('rental', 'sharegrid')}">Book on ShareGrid</a></li><li><a href="${BIZ.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>
<div><span class="mono">Pages</span><ul>${NAV_FLAT.map(([t, s]) => `<li><a href="${L(s)}">${t}</a></li>`).join('')}<li><a href="${L('projects/led-wall-commissioning')}">LED wall project</a></li></ul></div>
</div>
<div class="base"><span>© <span id="year">2026</span> ${BIZ.name}</span><a href="#content">Back to top ↑</a></div>
</div></footer>
<script src="${A('site.js')}" defer></script>
</body>
</html>
`;
};

const LD = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'ProfessionalService', name: BIZ.name, url: SITE + '/', email: BIZ.email,
  slogan: BIZ.tagline, founder: { '@type': 'Person', name: BIZ.owner },
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
  areaServed: ['Los Angeles', 'Orange County', 'Inland Empire'], sameAs: [BIZ.instagram, BIZ.youtube, BIZ.linkedin],
})}</script>`;

// ---------- pages ----------
const pages = {};

pages.index = () => ({
  title: 'Frame by Frame Productions | LED & Video Production Support, Los Angeles',
  desc: 'LED engineering, media-server operation, video crew, and rental packages for production companies, rental houses, and event teams. Los Angeles based, available for travel.',
  ldjson: LD,
  body: `
<section class="hero sec grid-bg"><div class="wrap two">
<div><p class="kicker">Los Angeles based · Available for travel</p>
<h1>LED &amp; video support for production companies and rental houses.</h1>
<p class="lede">Reliable technical crew, LED engineering, media-server operation, and video systems support, ready to slot into your production.</p>
<div class="btns">${btn(L('contact', 'inquiry'), 'Request availability', true)}${btn('#how', 'See how it works', false, '↓')}</div>
<div class="chips" aria-label="Core platforms">${['Novastar', 'Brompton', 'Barco E2', 'Resolume', 'ATEM'].map((p) => `<span>${p}</span>`).join('')}</div></div>
<div>${signalPlan}</div>
</div></section>
<div class="band" aria-label="What we offer"><div class="wrap"><span>Technical crew</span><span>LED &amp; video rentals</span><span>Full video packages</span><span>Los Angeles · Available to travel</span></div></div>

<section class="sec" id="about">${plus}<div class="wrap">${secLabel('01', 'About')}
<div class="two"><div><p class="kicker plain">About + field work</p><h2>Built in the field.<br>Ready for show day.</h2>
<p class="lede">Frame by Frame Productions supports the video department behind live events, from LED mapping and processor configuration to media-server playback, switching, broadcast support, and show-site crew. We fit into production teams, communicate clearly, and keep the technical path organized before doors open.</p>
<div class="btns"><a class="tlink" href="${L('about', 'field-work')}">See about + selected work ↗</a></div></div>
<div class="figs">${photo('show-systems.jpg', 'Video control position facing a live event stage and display system', 'Show systems', 'Video control and live display')}${photo('led-mapping.jpg', 'LED processor mapping interface during system configuration', 'LED engineering', 'Mapping and configuration')}</div>
</div></div></section>

<section class="sec dark grid-bg" id="how">${plus}<div class="wrap">${secLabel('02', 'How it works')}
<div class="two"><div><h2>Three ways to work together. One short brief.</h2>
<p class="lede">Whichever route fits, you send the same few details. We use them to match the right crew, rental partner, or production plan.</p>
<div style="margin-top:36px;border:1px solid rgba(255,255,255,.14)">${dualPort}</div>
<p style="margin-top:20px"><strong style="color:#ece8df">Clear scope in. A useful answer out.</strong><br>No generic package · No unnecessary gear · No wasted calls</p></div>
<div class="steps" style="border-color:rgba(124,154,214,.35)">
${[['Choose your route', 'Tell us whether you need crew, rental gear, or a complete package.'], ['Share the real scope', 'Dates, venue, schedule, equipment, deliverables, and budget range.'], ['Get a matched answer', 'We confirm fit, line up the right people and partners, and send clear next steps.']].map(([h, p], i) => `<div class="step"><span class="n">0${i + 1}</span><div><strong>${h}</strong><em>${p}</em></div><span class="a" aria-hidden="true">→</span></div>`).join('')}
</div></div></div></section>

<section class="showcase" id="work" aria-label="Field work">
<div class="wrap show-head"><div><p class="kicker" style="color:var(--blue2)">Field work / In the room</p><h2>Shows we’ve<br>kept on screen.</h2></div>
<div><p class="lede">LED mapping, media servers, IMAG, and show control at concerts, ballrooms, and festivals. Real crews, real rooms, real deadlines.</p>
<div class="btns">${btn(L('work'), 'See all the work', true)}</div>${socials('dark')}</div></div>
${gallery([WORK[0], WORK[1], WORK[2], WORK[3], WORK[4], WORK[5], WORK[6], WORK[7]], 'home')}
</section>

<section class="sec" id="services">${plus}<div class="wrap">${secLabel('03', 'Services')}
<div class="two" style="margin-bottom:44px"><h2>Pick the route that fits how you book.</h2><p class="lede" style="margin-top:0">Need one operator, a full crew, gear for the room, or a single point of contact for the whole video package? The work scales to what the job actually needs.</p></div>
<div class="cols3">
${[
    ['01', 'Production partners', 'Production companies &amp; rental houses', 'Add reliable LED, video, broadcast, or show crew to your production without rebuilding your vendor list.', 'Production companies · Rental houses · Venues · Technical producers', ['LED engineer', 'V1 / video', 'Broadcast', 'Show crew'], L('crew'), 'Request crew'],
    ['02', 'Event teams', 'Event planners, agencies &amp; venues', 'Get the right LED, processing, playback, and support package for the room, from our own gear and trusted rental partners.', 'Event planners · Agencies · Exhibitors · Venues · Corporate teams', ['LED walls', 'Processors', 'Switching', 'Playback'], L('rental'), 'See rental gear'],
    ['03', 'End clients', 'Brands &amp; corporate event teams', 'Use one point of contact for video equipment, engineering, crew, advance, and show-day execution.', 'Brands · Marketing teams · Event agencies · Conference producers', ['Advance', 'Gear', 'Crew', 'Execution'], L('production'), 'Plan my production'],
  ].map(([n, k, h, p, best, pills, href, cta]) => `<article class="card"><div class="top"><span class="n">${n}</span><span class="mono">${k}</span></div><h3>${h}</h3><p>${p}</p><div class="best"><span class="mono">Best for</span>${best}</div><div class="pills">${pills.map((x) => `<span>${x}</span>`).join('')}</div><div class="foot">${btn(href, cta)}</div></article>`).join('')}
</div>
<aside class="panel" style="margin-top:20px;display:flex;flex-wrap:wrap;gap:16px 40px;align-items:center;justify-content:space-between"><div style="max-width:44em"><span class="mono">Permanent LED</span>Commissioning, documentation, and support for walls that stay up. We join as a technical partner, not as the installer.</div><a class="tlink" href="${L('permanent-led')}">See the scope →</a></aside>
</div></section>

<section class="sec grid-bg">${plus}<div class="wrap">${secLabel('04', 'Standards')}
<div class="two" style="margin-bottom:44px"><h2>Prepared before doors. Clear when it counts.</h2><p class="lede" style="margin-top:0">Live-event video should feel calm to the people responsible for the show. The system, staffing, and communication are shaped around the real scope, then carried through with a practical plan for change.</p></div>
<div class="cols4">${[['Clear communication', 'Plain-language guidance for clients and precise technical communication for crews, producers, and vendors.'], ['Right-sized systems', 'Recommendations based on what the show actually needs, not the biggest or most expensive equipment list.'], ['Prepared for live', 'Advance, testing, signal checks, and practical backup paths are worked out before doors open.'], ['Flexible engagement', 'Bring in one operator, a complete crew, rental gear, or coordinated video support from advance through show day.']].map(([h, p], i) => `<article class="card"><span class="n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
<div class="two" style="margin-top:20px"><div class="panel"><span class="mono">Service area</span><strong class="lg">Los Angeles based</strong>Los Angeles, Orange County, the Inland Empire, and travel projects case by case.</div>
<div class="panel"><span class="mono">Platform experience</span><div class="tags" style="margin-top:0">${['Novastar', 'Brompton', 'Barco Event Master / E2', 'Resolume', 'ATEM'].map((p) => `<span>${p}</span>`).join('')}</div></div></div>
</div></section>
${ctaBlock('Availability', 'Send the show details.', btn(L('contact', 'inquiry'), 'Start an inquiry', true))}
`,
});

pages.about = () => ({
  title: 'About & Selected Field Work | Frame by Frame Productions',
  desc: 'LED, video, broadcast, and production support for rental houses, production companies, agencies, and event teams. Selected field work from LED mapping to show control.',
  current: 'About',
  body: `
<section class="hero sec grid-bg">${plus}<div class="wrap">${secLabel('01', 'About')}<div class="two">
<div><p class="kicker">About Frame by Frame</p><h1>Complex video.<br>Calm execution.</h1><p class="lede">Frame by Frame Productions provides LED, video, broadcast, and production support for rental houses, production companies, agencies, and event teams.</p></div>
<div>${signalPlan}</div></div></div></section>

<section class="sec"><div class="wrap two">
<div><p class="kicker plain">What we bring</p><h2>Your video department when the show has to work.</h2></div>
<div class="lede" style="margin-top:0"><p>We support LED systems, media servers, video switching, signal routing, and show-day operations, helping producers keep complicated video workflows organized when there is no room for a second take.</p>
<p>Our experience comes from the field. We understand tight load-ins, changing schedules, unexpected signal problems, and the pressure of getting the room ready before doors open. From corporate events and live productions to LED-heavy shows, we join existing production teams as dependable video support you do not have to worry about.</p>
<p>We communicate comfortably with producers, project managers, engineers, and creative teams, helping keep the original idea intact as it moves from a deck or drawing into a working show system.</p></div>
</div></section>

<section class="sec grid-bg">${plus}<div class="wrap">${secLabel('02', 'Services')}
<div class="two" style="margin-bottom:36px"><h2>Technical enough for the control room. Clear enough for the client.</h2><p class="lede" style="margin-top:0">Practical support matched to the production, the crew structure, and the result required on screen.</p></div>
<ol class="olist" style="font:800 clamp(20px,2vw,26px)/1.2 var(--display);letter-spacing:-.02em">${['LED wall engineering, mapping, and operation', 'Media-server programming and playback', 'Video switching, routing, and signal management', 'Broadcast and presentation support', 'On-site video crew and production support', 'Coordinated LED and video rental packages'].map((s) => `<li>${s}</li>`).join('')}</ol>
</div></section>

<section class="sec" id="field-work">${plus}<div class="wrap">${secLabel('03', 'Work')}
<div class="two" style="margin-bottom:36px"><div><p class="kicker plain">Field work</p><h2>Experience you can see.</h2></div><div><p class="lede" style="margin-top:0">Selected LED mapping, media-server operation, show control, and large-format video environments.</p><div class="btns">${btn(L('work'), 'See all the work', true)}</div></div></div>
${gallery([WORK[3], WORK[2], WORK[8], WORK[9], WORK[10]], 'light')}
<p class="note">Project photos show assigned technical roles within larger client and vendor production teams. Client names are left out on purpose.</p>
<aside class="two panel" style="margin-top:36px;align-items:center"><div><span class="mono">Latest project</span><h3 style="font-size:clamp(28px,3vw,40px)">Mapped. Verified. Live.</h3><p style="margin-top:12px;color:var(--ink2)">The commissioning workflow on a NovaLCT wall build: receiving cards, port routing, the cabinet map, then content.</p>${btn(L('projects/led-wall-commissioning'), 'View the project')}</div>
${photo('cabinet-map.jpg', 'LED wall cabinets each labelled with sending card, port, and cabinet number during a mapping test', 'Cabinet map', 'Card · port · cabinet')}</aside>
</div></section>
${ctaBlock('Next show', 'Bring us the scope. We’ll help find the path.', btn(L('contact', 'inquiry'), 'Start an inquiry', true))}
`,
});

pages.work = () => ({
  title: 'Field Work | Frame by Frame Productions',
  desc: 'Selected field work from Frame by Frame Productions: LED wall builds and mapping, media-server playback, IMAG, and show control at concerts, ballrooms, and festivals.',
  current: 'Field Work',
  body: `
<section class="showcase work-hero"><div class="wrap show-head">
<div><p class="kicker" style="color:var(--blue2)">Field work</p><h1>In the room<br>when it counts.</h1></div>
<div><p class="lede">A look at the rooms, walls, and control positions behind the shows. LED engineering, media servers, broadcast and IMAG, and show-day crew.</p>${socials('dark')}</div></div>
<div class="wrap"><div class="reel">${ytEmbed(BIZ.ytVideo, 'NovaLCT for Beginners: Map Your First LED Wall', 'Watch', 'Tracing data, fixing a reversed row, and sizing the pixel canvas on a 3 × 2 wall')}</div></div>
<div class="wrap pm-pair">${pmCard()}
${mmCard()}</div>
${gallery(WORK, 'full')}
<div class="wrap"><p class="note" style="color:#8c8a84">Photos show assigned technical roles within larger client and vendor production teams. Client names are left out on purpose. Tap any photo to see it larger.</p></div>
</section>

<section class="sec grid-bg">${plus}<div class="wrap two" style="align-items:center">
<div><p class="kicker">Case study</p><h2>LED wall commissioning.</h2><p class="lede">Receiving cards, port routing, a cabinet map, then content. How a ballroom wall goes from dark to show-ready.</p><div class="btns">${btn(L('projects/led-wall-commissioning'), 'View the project', true)}</div></div>
${photo('wall-build.jpg', 'Side view of an LED wall in an ornate ballroom, with rows lighting up and cabinet labels visible as the wall is mapped', 'Wall build', 'Rows lighting up as they map')}
</div></section>

<section class="sec follow"><div class="wrap two" style="align-items:center">
<div><p class="kicker plain">Follow the work</p><h2>More from the field, every week.</h2><p class="lede">Behind-the-scenes clips, wall builds, and show-day moments on Instagram and YouTube.</p></div>
${socials('big')}
</div></section>
${ctaBlock('Next show', 'Bring us the scope. We’ll help find the path.', btn(L('contact', 'inquiry'), 'Start an inquiry', true))}
`,
});

pages.crew = () => ({
  title: 'LED, Video & Broadcast Crew | Frame by Frame Productions',
  desc: 'LED engineers, V1 video engineers, camera and shading, media server, and switching crew for production companies, rental houses, and venues in Los Angeles.',
  current: 'Crew',
  body: serviceHero({ n: '01', sec: 'Crew', label: 'Crew support', kicker: 'Production companies · Rental houses · Venues', title: 'Reliable technical crew for shows that cannot drift.', lede: 'Frame by Frame fits into your existing production structure with clear communication, practical system knowledge, and show-ready execution.', ctas: btn(contact(SERVICE.crew), 'Request crew', true) + btn(L('about', 'field-work'), 'See field work', false, '↗') })
    + scopeBlock('Technical support that understands the chain of command, protects the system, and keeps the show moving.', ['LED engineering and mapping', 'Media-server and playback operation', 'V1, video switching, and broadcast', 'Show crew and technical support'], 'What to send', ['Event dates, venue, and schedule', 'Position or responsibility needed', 'Known equipment and signal flow', 'Day rate or project budget range'])
    + trioBlock(['Your show is getting close, the technical scope is set, and a critical video position still needs to be covered.', 'Someone who understands the equipment, the production hierarchy, the schedule, and the responsibility, not just another name on the call sheet.', 'We match the request to the position, system, dates, location, and level of responsibility, then confirm the details before show day.'], ['Corporate meetings and conferences', 'Trade shows and brand activations', 'Concerts and festivals', 'Broadcast and streaming productions', 'Houses of worship', 'Venue and rental-house overflow'])
    + `
<section class="sec"><div class="wrap">
<p class="kicker plain">Positions we support</p><h2 style="margin-bottom:40px">Technical roles matched to the actual show.</h2>
<div class="cols3">${[['LED &amp; video', ['LED engineer', 'LED technician', 'V1 / video engineer', 'V2', 'Media server: Resolume', 'Video playback operator', 'Switching: Barco E2, ATEM']], ['Broadcast &amp; camera', ['Camera and camera shading', 'Camera operator', 'PTZ / robocam operator', 'Camera utility', 'Broadcast video support', 'Recording and streaming support']], ['General production', ['General AV technician', 'Breakout operator', 'Video lead', 'Show-site technical support']]].map(([h, l], i) => `<article class="card"><span class="n">0${i + 1}</span><h3>${h}</h3>${plist(l)}</article>`).join('')}</div>
<div class="panel" style="margin-top:20px"><span class="mono">Role + system + show</span><strong class="lg">More than another name on a call sheet.</strong>Frame by Frame staffs crew for production companies and rental houses: one operator or a full video department, matched to the position, equipment, schedule, location, and the level of responsibility the show needs.</div>
</div></section>

<section class="sec grid-bg"><div class="wrap two">
<div><p class="kicker plain">Core calls</p><h2>The positions we are booked to cover.</h2>
<ol class="olist" style="margin-top:32px">${[['LED engineer', 'Mapping, processor configuration, and show-day LED operation.'], ['V1 / video engineer', 'Video lead for switching, signal flow, and the control position.'], ['Camera and camera shading', 'Camera operation and shading for IMAG, broadcast, and recorded shows.'], ['Media server', 'Resolume programming, playback, and cue preparation.'], ['Switching', 'Barco E2 and ATEM switching for the program and the backup path.']].map(([h, p]) => `<li><span><strong>${h}</strong><br><span style="color:var(--ink2)">${p}</span></span></li>`).join('')}</ol></div>
<div><p class="kicker plain">Selected credits</p><h2>Recent shows.</h2>
<ul class="credits" style="margin-top:32px"><li><strong>HARD Summer</strong><span>2026 · Camera shading</span></li><li><strong>The Strokes</strong><span>2026 · Handheld camera</span></li></ul></div>
</div></section>`
    + workflowBlock('Crew', [['Brief', 'Send the position and schedule', 'Share the dates, venue, call times, responsibility, equipment, and rate range.'], ['Match', 'Confirm the technical fit', 'We check availability and make sure the role matches the system and production structure.'], ['Deploy', 'Join your team', 'Crew arrives briefed, follows the chain of command, and supports the system through strike.']], ['Availability and role fit confirmed', 'Rate and schedule aligned', 'Clear show-day responsibility'])
    + ctaBlock('Ready when the scope is', 'Send the essentials. Get a real answer.', btn(contact(SERVICE.crew), 'Request crew', true)),
});

const RENTAL = [
  ['led', 'A', 'LED displays', 'Fine-pitch posters for lobbies and entrances, plus walls sized for ballrooms, stages, and outdoor shows.', [
    { photo: 'rent-p125-posters.jpg', tile: ['LED POSTERS', 'P1.25 · Pair'], spec: 'P1.25 · Pair', name: 'P1.25 LED poster pair', p: 'A pair of fine-pitch poster displays for lobbies, photo sets, and room entrances, played from a NovaStar Taurus.', inc: ['Pair of P1.25 LED poster displays', 'NovaStar Taurus multimedia player', 'Wheeled bases', 'Shared flight case', 'Delivery, setup, and pickup available within 30 miles of West Covina'], price: '$600', per: '/ day', note: 'For the pair', sharegrid: 'https://www.sharegrid.com/losangeles/l/463549' },
    { photo: 'rent-26mm-wall.jpg', tile: ['LED WALL', '2.6mm · 3 × 2.5 m'], spec: '2.6mm · Black face', name: '2.6mm black-pixel LED wall', p: 'Sharper image for close viewing, with a high-contrast black face. About 3 × 2.5 m as a 6 × 5 hang.', inc: ['30 tiles, 500 × 500 mm, 2.6mm pixel pitch', 'About 1152 × 960 pixels as a 6 × 5 hang', 'Hung or ground stacked', 'Setup and an operator available'], price: 'Quoted', note: 'Sized to your event' },
    { photo: 'rent-29mm-wall.jpg', tile: ['LED WALL', '2.9mm · 6 × 3 m'], spec: '2.9mm · Indoor / outdoor', name: '2.9mm LED wall, about 6 × 3 m', p: 'A larger screen rated for indoor and outdoor use. About 18 sq m as a 12 × 6 hang.', inc: ['72 tiles, 500 × 500 mm, 2.9mm pixel pitch', 'About 2016 × 1008 pixels as a 12 × 6 hang', 'Hung or ground stacked', 'Setup and an operator available'], price: 'Quoted', note: 'Sized to your event' },
    { photo: 'rent-ip65-wall.jpg', tile: ['OUTDOOR WALL', '48 × IP65'], spec: 'IP65 · Outdoor', name: '48-panel IP65 outdoor LED wall', p: 'High-brightness panels for daylight shows, configurable to the stage or venue.', inc: ['48 DVS Optic-4iPX outdoor LED panels, 500 × 1000 mm', 'About 24 m² of total panel area', 'NovaStar processing included', 'Setup and an LED tech on site available'], price: 'Quoted', note: 'Sized to your event' },
  ]],
  ['video', 'B', 'Video signal & playback', 'Routing and looping playback from our own cases, ready to drop into a show rack.', [
    { photo: 'rent-videohub.jpg', tile: ['SDI ROUTER', '40 × 40'], spec: 'SDI router · 40×40', name: 'Blackmagic Smart Videohub 40×40', p: 'A 40×40 3G-SDI router for program, backup, and monitor paths at the show site.', inc: ['Blackmagic Smart Videohub 40×40', '3G-SDI routing for show-site patching', 'Travels in our case'], price: '$75', per: '/ day', note: 'Day rate', sharegrid: 'https://www.sharegrid.com/losangeles/l/463550' },
    { photo: 'rent-micca.jpg', tile: ['LOOP PLAYER', 'HD · USB / SD'], spec: 'Loop player', name: 'Micca HD media player', p: 'A small player for looping stills and video when a media server is more than the job needs.', inc: ['Micca HD media player', 'USB / SD looping playback', 'Simple content handoff'], price: '$15', per: '/ day', note: 'Day rate', sharegrid: 'https://www.sharegrid.com/losangeles/l/463551' },
  ]],
  ['audio', 'C', 'Live audio', 'Digital consoles, stage boxes, and personal monitoring for bands, churches, corporate events, and livestreams.', [
    { photo: 'rent-x32.jpg', tile: ['BEHRINGER X32', 'X32 + 3 × SD8'], spec: 'Console package', name: 'X32 Live Package', p: 'A full-size console with three digital stage boxes. Put inputs on stage and run one network cable back to front of house.', inc: ['1× Behringer X32 digital console in flight road case', '3× Behringer SD8 stage boxes (8 in / 8 out each)', '1× Elite Core multipair snake, 8-in / 4-return stage box with fan-outs'], price: '$195', per: '/ day', note: 'Day rate' },
    { photo: 'rent-m32r.jpg', tile: ['MIDAS M32R', 'M32R + 2 × DL16'], spec: 'Rack package · 32 × 16', name: 'Midas M32R + 2× DL16 stage boxes', p: 'A compact rack mixer with two DL16s for 32 stage inputs and 16 outputs over AES50.', inc: ['1× Midas M32R digital mixer', '2× Midas DL16 stage boxes (16 in / 8 out each)', 'Ultranet out on each DL16 for P16 monitors'], price: '$165', per: '/ day', note: 'Day rate' },
    { photo: 'rent-p16.jpg', tile: ['P16 IN-EAR', 'P16-D + P16-M'], spec: 'Personal monitoring', name: 'Behringer P16 in-ear monitor kit', p: 'Each musician sets their own in-ear mix. Works with our X32 or M32R packages, or your own X32 / M32 / DL16.', inc: ['1× Behringer P16-D Ultranet distributor', 'Behringer P16-M personal mixers, priced per mixer', 'Foam-lined hard case', 'Headphones and in-ears not included'], price: '$20', per: '/ day', note: '+ $12 per P16-M mixer, per day' },
  ]],
];

const rentalItem = (it) => {
  const media = has(it.photo)
    ? `<img src="${A('images/' + it.photo)}" alt="${esc(it.name)}" loading="lazy">`
    : `<div class="ph" role="img" aria-label="${esc('Illustration: ' + it.name)}">${illus(it.photo, it.tile[0], true, nextFig())}</div>${PREVIEW ? `<p class="swap-note">Swap in a photo: images/${it.photo}</p>` : ''}`;
  return `<article class="item">${media}<div class="body"><p class="spec">${it.spec}</p><h4>${it.name}</h4><p>${it.p}</p>
<div class="inc"><span class="mono">What’s included</span><ul>${it.inc.map((x) => `<li>${x}</li>`).join('')}</ul></div>
<div class="price"><div><strong>${it.price}</strong>${it.per ? `<span style="font-weight:600"> ${it.per}</span>` : ''}<small>${it.note}</small></div>
<div class="acts">${btn(contact(SERVICE.rental, 'Rent: ' + it.name), 'Rent', true)}${it.sharegrid ? `<a class="btn" href="${it.sharegrid}" target="_blank" rel="noopener">Book on ShareGrid<span class="a" aria-hidden="true">↗</span></a>` : ''}</div></div></div></article>`;
};

pages.rental = () => ({
  title: 'LED, Video & Audio Rentals | Frame by Frame Productions',
  desc: 'LED posters and walls, SDI routing, playback, and live audio packages owned and maintained in house. Pickup in West Covina or delivery and setup across Los Angeles, Orange County, and the Inland Empire.',
  current: 'Rentals',
  body: serviceHero({ n: '02', sec: 'Rentals', label: 'Rental sourcing', kicker: 'Event planners · Agencies · Exhibitors · Venues', title: 'The right LED and video package, without guessing at the gear.', lede: 'Describe the event in plain language. Frame by Frame shapes the system, supplies it from our own inventory or trusted rental partners when the show needs more, and matches it with the right technical support.', ctas: btn(contact(SERVICE.rental), 'Request a quote', true) + btn('#gear', 'See the gear', false, '↓') })
    + scopeBlock('A right-sized package built around the room, audience, content, and budget, not a generic equipment list.', ['LED walls and processing', 'Playback and media servers', 'Video switching and signal distribution', 'Engineering and show-day support'], 'What affects price', ['Event date, city, and venue', 'Approximate screen size or audience size', 'Indoor/outdoor, rigging, and access conditions', 'Content format, schedule, and budget range'])
    + `
<section class="sec grid-bg" id="gear">${plus}<div class="wrap">
<div class="two"><div><p class="kicker plain">The Frame by Frame rental collection</p><h2>Our own gear. Show-ready and cased.</h2></div>
<div><p class="lede" style="margin-top:0">LED, video signal, and live audio we own, maintain, and run ourselves. Pick up in West Covina, or have it delivered and set up across Los Angeles, Orange County, and the Inland Empire. When a show needs more, we add gear from trusted rental partners.</p>
<div class="tags">${['Owned &amp; maintained in house', 'Delivery &amp; setup available', 'Operator on request'].map((t) => `<span>${t}</span>`).join('')}</div></div></div>
<div class="sharegrid" id="sharegrid"><div class="sg-head">${sgIcon}<div><span class="mono">Book online</span><h3>Book instantly on ShareGrid.</h3><p>These pieces can be booked and paid for on ShareGrid, with its rental coverage. Everything else is quoted by email.</p></div></div>
<ul>${RENTAL.flatMap(([, , , , items]) => items).filter((it) => it.sharegrid).map((it) => `<li><a href="${it.sharegrid}" target="_blank" rel="noopener"><span>${it.name}</span><b>${it.price}<small>${it.per}</small></b><i aria-hidden="true">↗</i></a></li>`).join('')}</ul></div>
<nav class="cat-nav" aria-label="Rental categories">${RENTAL.map(([id, l, h, , items]) => `<a href="#rent-${id}"><b>${l}</b>${h}<i>${items.length}</i></a>`).join('')}</nav>
${RENTAL.map(([id, l, h, p, items]) => `<div class="cat" id="rent-${id}"><div class="cat-head"><span class="l">${l}</span><div><h3>${h}</h3><p>${p}</p></div></div><div class="items">${items.map(rentalItem).join('')}</div></div>`).join('')}
<p class="note">Day rates are before delivery, setup, labor, and tax. LED walls are quoted to the room and schedule. Questions? <a class="tlink" href="mailto:${BIZ.email}">${BIZ.email}</a>.</p>
</div></section>`
    + trioBlock(['You know what the audience needs to see, but not the right wall size, processor, playback system, crew, power, or support equipment.', 'A package designed around the venue, content, audience, schedule, access conditions, and budget.', 'We turn the event requirements into a practical video scope and supply the equipment from our inventory and trusted partners.'], ['Corporate meetings and conferences', 'Trade-show booths and exhibits', 'Premieres and brand activations', 'Concerts and festivals', 'Graduations and commencements', 'Tour and venue video support', 'Indoor and outdoor LED environments'])
    + workflowBlock('Rentals', [['Define', 'Describe the visual goal', 'Send the room, audience, content, approximate size, schedule, and budget. Technical drawings are optional.'], ['Engineer', 'Shape the right system', 'We turn the requirement into LED, processing, playback, power, rigging, and crew needs.'], ['Supply', 'Get a coordinated package', 'Gear and the right technical support are matched to the approved scope.']], ['Right-sized equipment plan', 'Availability and a written quote', 'Crew and logistics requirements'])
    + ctaBlock('Ready when the scope is', 'Send the essentials. Get a real answer.', btn(contact(SERVICE.rental), 'Request a quote', true)),
});

pages.production = () => ({
  title: 'Corporate Event Video Production | Frame by Frame Productions',
  desc: 'One point of contact for your event’s video and LED, from technical advance through show day: equipment, crew, vendors, and execution.',
  current: 'Production',
  body: serviceHero({ n: '03', sec: 'Production', label: 'Turnkey video', kicker: 'Brands · Marketing teams · Corporate event teams', title: 'Your event’s video and LED, handled from advance through show day.', lede: 'Use one point of contact for the video side of the event. Whether you have a finished technical spec or only an early event goal, Frame by Frame can define as much or as little of the video scope as the job needs.', ctas: btn(contact(SERVICE.full), 'Plan my production', true) + btn(L('about', 'field-work'), 'See field work', false, '↗') })
    + scopeBlock('One coordinated video plan, clear responsibilities, and fewer loose ends between vendors, crew, and show management.', ['Pre-production and technical advance', 'LED, screens, playback, and switching', 'Crew coordination and vendor sourcing', 'Show-day video execution'], 'What starts the plan', ['Event goal, date, venue, and audience', 'Run of show and key video moments', 'Existing vendors or equipment', 'Target budget and decision timeline'])
    + trioBlock(['Equipment, content, crew, and vendors can drift apart as the event develops.', 'One coordinated video plan with clear responsibilities from technical advance through show day.', 'We coordinate the video system, staffing, content path, preparation, and on-site execution through one point of contact.'], ['Corporate meetings and conferences', 'General sessions and keynotes', 'Breakout and concurrent sessions', 'Galas and fundraisers', 'Graduations and commencements', 'Concerts, festivals, and tour support', 'Premieres and brand activations', 'Trade-show booths and exhibits', 'Recording, broadcast, and streaming'])
    + workflowBlock('Production', [['Discover', 'Start with the event outcome', 'We review the audience, venue, run of show, visual moments, existing vendors, and decision timeline.'], ['Advance', 'Build one coordinated video plan', 'Equipment, signal flow, content, crew, responsibilities, and backup plans come together in one scope.'], ['Execute', 'Carry the plan through show day', 'The video department advances, prepares, operates, communicates, and responds as the event changes.']], ['Defined video scope and ownership', 'Coordinated vendors, gear, and crew', 'Show-ready execution plan'])
    + `<section class="sec" id="more"><div class="wrap"><p class="kicker">Also under Production</p><h2 style="max-width:12em">Specialized production work.</h2>
<div class="cols2 prod-more">${[['Graduations', 'graduations', 'Multi-camera ceremony livestreams, outdoor LED walls for stadium IMAG, and full ceremony packages for school districts, colleges, and cities.', 'See graduations'], ['Permanent LED', 'permanent-led', 'LED commissioning, documentation, and ongoing support for billboard owners, manufacturers, installers, venues, and houses of worship.', 'See permanent LED']].map(([h, sl, p, c], i) => `<article class="card"><span class="n">0${i + 1}</span><h3>${h}</h3><p>${p}</p><div class="foot">${btn(L(sl), c, false, '→')}</div></article>`).join('')}</div></div></section>`
    + ctaBlock('Ready when the scope is', 'Send the essentials. Get a real answer.', btn(contact(SERVICE.full), 'Plan my production', true)),
});

pages.graduations = () => ({
  title: 'Graduations & Livestream | Frame by Frame Productions',
  desc: 'Multi-camera ceremony livestreams, outdoor LED walls for stadium IMAG, and full ceremony packages for school districts, colleges, and cities. W-9 and certificate of insurance available.',
  current: 'Graduations',
  body: serviceHero({ n: '04', sec: 'Graduations', label: 'Ceremonies', kicker: 'School districts · Colleges · Cities', title: 'Graduations and livestreams, from the field to the stream.', lede: 'Frame by Frame covers the video side of a ceremony: multi-camera coverage, image magnification, and a livestream families can actually watch. The same team works the rest of the year.', ctas: btn(contact(SERVICE.full, 'Graduation or civic ceremony'), 'Request a quote', true) + btn(L('contact'), 'Email us', false, '↗') })
    + `
<section class="sec grid-bg">${plus}<div class="wrap">
<div class="two" style="margin-bottom:40px"><div><p class="kicker plain">Packages</p><h2>Built around the ceremony, not a catalog price.</h2></div><p class="lede" style="margin-top:0">Every ceremony is quoted to its date, venue, and coverage. Tell us whether you need the stream, the wall, or both, and pick a package to start the quote.</p></div>
<div class="cols4" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[
    ['CAM', 'Multi-camera ceremony livestream and recording', 'A switched multi-camera program of the ceremony, recorded and streamed, for families who cannot be in the room or the stands.', ['Multi-camera coverage', 'Live switch', 'Recording', 'Livestream']],
    ['2.9', 'Outdoor 2.9mm LED wall for stadium IMAG', 'An outdoor-rated 2.9mm wall for image magnification at a stadium or field. About 20 × 10 ft, or a pair of side screens.', ['Outdoor-rated 2.9mm', 'About 20 × 10 ft', 'Or a pair of side screens', 'Stadium IMAG']],
    ['ALL', 'Full ceremony package', 'The wall, IMAG, and the stream together, with crew running the show from advance through the last name.', ['LED wall', 'IMAG', 'Livestream and recording', 'Show-day crew']],
    ['YR', 'Year-round special events', 'The same video department for the rest of the calendar: awards nights, concerts, and city events.', ['Awards nights', 'Concerts', 'City events', 'Same crew and signal path']],
  ].map(([code, h, p, l], i) => `<article class="card"><div class="top"><span class="mono" style="color:var(--blue)">Package / 0${i + 1}</span><span class="mono">${code} · Quote</span></div><h3>${h}</h3><p>${p}</p>${plist(l)}<div class="foot">${btn(contact(SERVICE.full, h), 'Request a quote')}</div></article>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap two">
<div class="panel"><span class="mono">Who this is for</span><strong class="lg">Districts, colleges, and cities that need the ceremony on screen and online.</strong>${plist(['Commencement and graduation ceremonies', 'Stadium and field IMAG', 'Awards nights', 'School and civic concerts', 'City events', 'Indoor halls and outdoor stages'])}</div>
<div class="panel"><span class="mono">Paperwork</span><strong class="lg">A W-9 and a certificate of insurance are available.</strong>${plist(['W-9 on request', 'Certificate of insurance on request', 'We work with district vendor registration'])}</div>
</div></section>`
    + ctaBlock('Ready when the date is', 'Send the ceremony. Get a quote.', btn(contact(SERVICE.full, 'Graduation or civic ceremony'), 'Request a quote', true)),
});

pages['permanent-led'] = () => ({
  title: 'Permanent LED Commissioning & Support | Frame by Frame Productions',
  desc: 'LED commissioning, documentation, and ongoing support for billboard owners, manufacturers, installers, venues, and houses of worship in Southern California.',
  current: 'Permanent LED',
  body: serviceHero({ n: '05', sec: 'Permanent LED', label: 'Installed systems', kicker: 'Billboard owners · Manufacturers · Installers', title: 'Commission the wall. Document it. Stay available after handoff.', lede: 'Frame by Frame joins the job as a subcontractor or technical partner. We commission the LED system, leave the drawings and backups, and support the people who run it. We do not bid or perform the full installation. We are not a licensed contractor. Structural, electrical, and general install work stays with the contractor of record.', ctas: btn(contact(SERVICE.crew, 'Permanent LED commissioning / support'), 'Request a quote', true) + btn(L('projects/led-wall-commissioning'), 'See a commissioning job', false, '↗') })
    + `
<section class="sec grid-bg">${plus}<div class="wrap">
<div class="two" style="margin-bottom:40px"><div><p class="kicker plain">Scope</p><h2>Three parts of the same job.</h2></div><p class="lede" style="margin-top:0">The wall is going in, or it is already up. We take the processor, the cabinets, and the signal path from installed hardware to a system someone else can operate.</p></div>
<div class="cols3">${[['Commissioning', ['Processor and receiving-card setup: NovaStar, Brompton, Colorlight', 'Cabinet mapping and configuration', 'Calibration and brightness / color matching', 'Signal-path and content playback checks', 'Handoff testing']], ['Documentation', ['As-built signal and data-flow drawings', 'Port and receiving-card maps', 'Processor configuration backups', 'Spare-parts and module inventories', 'Operator quick-start guide']], ['Support', ['On-call troubleshooting', 'Module and receiving-card swaps', 'Firmware and configuration updates', 'Scheduled health checks', 'Operator training']]].map(([h, l], i) => `<article class="card"><span class="n">0${i + 1}</span><h3>${h}</h3>${plist(l)}</article>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap two">
<div class="panel"><span class="mono">Who this is for</span><strong class="lg">Owners and installers who need the LED tech, not another contractor on the permit.</strong>${plist(['Digital billboard and DOOH owners', 'LED manufacturers that need a local Southern California tech', 'Installers and integrators', 'Venues with a permanent LED wall', 'Houses of worship', 'Retail with a permanent LED wall'])}</div>
<div class="panel"><span class="mono">Background</span><strong class="lg">Eight or more years on touring and live-event LED and video.</strong>${plist(['LED walls, media servers, and Barco E2', 'Based in West Covina', 'Serving Southern California'])}</div>
</div></section>`
    + ctaBlock('Next wall', 'Send the wall. Get a quote.', btn(contact(SERVICE.crew, 'Permanent LED commissioning / support'), 'Request a quote', true)),
});

pages['projects/led-wall-commissioning'] = () => ({
  title: 'LED Wall Commissioning: Mapped, Verified, Live | Frame by Frame Productions',
  desc: 'How Frame by Frame commissions an LED wall in NovaLCT: receiving-card setup, port routing, a cabinet map you can read on the wall, then a full-canvas test and live content.',
  current: 'Work',
  body: `
<section class="hero sec grid-bg"><div class="wrap two">
<div><p class="kicker">Project / LED commissioning</p><h1>Mapped. Verified. Live.</h1><p class="lede">A wall build from empty cases to live content. This is the workflow we run so every cabinet lands where the picture says it should.</p>
<div class="tags" aria-label="System at a glance">${['NovaStar NovaLCT', '1 sending card · 3 ports', '10 × 3 receiving cards', '128 × 128 per card'].map((t) => `<span>${t}</span>`).join('')}</div></div>
${photo('wall-build.jpg', 'Side view of an LED wall in an ornate ballroom, with rows lighting up and cabinet labels visible along the bottom as the wall is mapped', 'Wall build', 'Rows lighting up as they map')}
</div></section>
<div class="wrap" style="padding:0"><div class="workflow" aria-label="Commissioning workflow"><span><b>01</b>Configure</span><span><b>02</b>Route</span><span><b>03</b>Verify</span><span><b>04</b>Go live</span></div></div>
<section class="sec chapter"><div class="wrap two" style="align-items:center">
<div><p class="n">01</p><p class="kicker plain">Configure + route</p><h2>Receiving cards, set in NovaLCT.</h2><p class="lede">One sending card, three ports, and a 10 × 3 grid of receiving cards at 128 × 128. Each port feeds its own row.</p><p class="lede" style="margin-top:0">The data path is drawn in the Screen Connection tab, so the software matches what is physically cabled.</p></div>
${photo('novalct-screen.jpg', 'NovaLCT Screen Configuration window showing sending card 1, ports 1 to 3, and a 10 by 3 grid of receiving cards at 128 by 128', 'NovaLCT', 'Screen connection')}
</div></section>
<section class="sec chapter grid-bg"><div class="wrap two" style="align-items:center">
<div><p class="n">02</p><p class="kicker plain">Verify</p><h2>Read the wall like a map.</h2><p class="lede">Every cabinet shows its own address. S is the sending card, P is the port, # is its place along the run: S:01, P:01 to P:03, #001 onward.</p><p class="lede" style="margin-top:0">If the wall matches the screen, the routing is right. If a label is out of order, we find it now, not at doors.</p></div>
<div class="figs" style="grid-template-columns:minmax(0,1fr)">${photo('cabinet-map.jpg', 'LED wall cabinets each labelled with sending card, port, and cabinet number during a mapping test', 'Cabinet map', 'Card · port · cabinet')}${video('full-wall-map.mp4', 'full-wall-map-poster.jpg', 'Muted loop of the full wall showing each cabinet address while content runs underneath', 'Full wall', 'Map confirmed')}</div>
</div></section>
<section class="sec chapter"><div class="wrap two" style="align-items:center">
<div><p class="n">03</p><p class="kicker plain">Go live</p><h2>Then the picture.</h2><p class="lede">A full-canvas test pattern runs across the whole wall. Then content takes over.</p><p class="note">Client and venue are not named on purpose.</p></div>
${video('test-pattern.mp4', 'test-pattern-poster.jpg', 'Muted loop of a full-canvas test pattern across the LED wall', 'Full canvas', 'Test pattern')}
</div></section>
${ctaBlock('Next wall', 'Need a wall commissioned?', btn(L('contact', 'inquiry'), 'Request availability', true) + btn(L('permanent-led'), 'Permanent LED'))}
`,
});

// ---------- LED Wall Field Guide (three print products) ----------
// Fill in each price and checkout link when they're set (Stripe, Gumroad, Lemon Squeezy, Lulu, Shopify).
// While a price is empty the card says "Price coming soon"; while a link is empty the button points to a placeholder anchor.
const FG_BOOKS = [
  { key: 'field-notes', img: 'fg-field-notes.jpg', name: 'Field Notes', pages: '16 pages', tag: 'Quick reference', spec: 'Stapled · premium color',
    blurb: 'The whole job in 16 pages. The one to keep in the rack drawer for fast answers at load-in and during the show.',
    items: ['SX40 &amp; XD 10G hardware breakdown', '6-step on-site mapping workflow', 'Trunk-and-string topology rules', 'Bandwidth, bit-depth, power and distro math', 'Symptom-based live troubleshooting', 'Camera and broadcast survival', 'Pre-show, strike and crash-kit checklists'],
    price: '$19.99', checkout: 'https://svc.lulu.com/?items=a8a025f4-b145-4d77-ad7b-afb8b0451613' },
  { key: 'the-guide', img: 'fg-the-guide.jpg', name: 'The Guide', pages: '40 pages', tag: 'Full field guide', spec: 'Stapled · premium color',
    blurb: 'The complete reference, from the first look at a dark wall to the paperwork after the show.',
    items: ['Emergency decision tree for a dark wall', 'Signal flow, panels and redundancy loops', 'Data capacity and pixel math tables', 'Source setup and canvas mapping', 'Electrical planning principles', 'Camera sync and scan lines', 'Processor and input diagnostics, index and sources'],
    price: '$34.00', checkout: 'https://svc.lulu.com/?items=4765488f-af8b-4213-a752-7379c78a7c0f', featured: true },
  { key: 'worksheets', img: 'fg-worksheets.jpg', name: 'Worksheets', pages: '44 pages', tag: 'Write-in pad', spec: 'Coil-bound · standard color',
    blurb: 'A write-in pad with room for five shows, so every advance, patch and handoff ends up in one place. The coil lets it lie flat while you write.',
    items: ['Project advance form', 'Data patch schedule', 'Electrical handoff sheet', 'Pre-show and strike checklists', 'Incident log', 'Notes pages for each show'],
    price: '$17.99', checkout: 'https://svc.lulu.com/?items=69a3f6b4-c977-46aa-885c-02f37442b61f' },
];
const fgBuy = (bk) => {
  if (!bk.checkout) {
    const note = PREVIEW ? `<em class="swap fg-swap">Checkout link goes here once it exists</em>` : '';
    return `<span class="btn ${bk.featured ? 'solid' : ''} fg-buy is-soon" aria-disabled="true">${bk.name} coming soon</span>${note}`;
  }
  const label = `Buy ${bk.name}`;
  return `<a class="btn ${bk.featured ? 'solid' : ''} fg-buy" href="${bk.checkout}" target="_blank" rel="noopener">${label}<span class="a" aria-hidden="true">→</span></a>`;
};
const fgPrice = (bk) => bk.price ? `<p class="fg-price"><b>${bk.price}</b><small>USD</small></p>`
  : `<p class="fg-price soon"><b>Price coming soon</b>${PREVIEW ? '<em class="swap fg-swap" style="text-align:left">Price goes here</em>' : ''}</p>`;
const FG_INSIDE = [
  ['01 / Hardware', 'SX40 &amp; XD 10G Breakdown', 'Ports, trunking limits, 1G vs. 10G fiber and copper handoffs, and redundancy loops explained plainly.'],
  ['02 / Mapping', 'Step-by-Step Setup Workflow', 'From blank project and genlock sync to adding fixtures, assigning strings, and locking in your canvas.'],
  ['03 / Topology', 'Trunk-and-String Rules', 'Visual cabling layouts so you route panels cleanly without blowing your pixel or frame-rate budget.'],
  ['04 / Math', 'Bandwidth &amp; Bit-Depth Tables', 'Quick-reference limits for exact panel counts per port at 8-bit, 10-bit, and 12-bit before you run cable.'],
  ['05 / Faults', 'Symptom-Based Troubleshooting', 'Fast fault trees for dark columns, flickering tiles, mismatched color temperature, and dropped sync.'],
  ['06 / Show site', 'Pre-Show Checklists', 'Load-in, power distribution, processor verification, and strike routines you can run on autopilot.'],
];
const FG_FAQ = [
  ['Who are these books built for?', 'First-time LED wall engineers, freelance AV technicians, and V2s stepping up to operate Brompton Tessera SX40 racks and XD 10G data distribution units on live events.'],
  ['Which book do I need?', 'Field Notes is the fast reference, The Guide is the full detail, and Worksheets is the paperwork for each show. They’re made to work together, and each one stands on its own.'],
  ['Is this an official Brompton book?', 'No. It’s an independent field reference, not an official Brompton Technology publication. Always check the current Brompton documentation for the firmware you’re running, and your show’s approved power plan.'],
];

pages['field-guide'] = () => ({
  title: 'LED Wall Field Guide | Brompton Tessera Field Books | Frame by Frame Productions',
  desc: 'Three 5" × 8" field books for LED wall engineers and video techs: Field Notes, The Guide, and Worksheets for Brompton Tessera SX40 and XD 10G shows.',
  current: 'Work',
  body: `
<section class="showcase fg-hero"><div class="wrap fg-hero-grid">
<div><p class="kicker" style="color:var(--blue2)">Field Edition · Three 5" × 8" field books</p>
<h1>When the wall is dark and doors open in 20 minutes.</h1>
<p class="lede">The no-fluff field books for first-time LED wall engineers and video techs. Built for <b>Brompton Tessera SX40</b>, <b>XD 10G topology</b>, canvas mapping, and rapid live-show troubleshooting.</p>
<div class="btns"><a class="btn solid" href="#books">See the three books<span class="a" aria-hidden="true">→</span></a><a class="btn fg-ghost" href="#inside">See What’s Inside<span class="a" aria-hidden="true">↓</span></a></div>
<ul class="fg-checks"><li>5" × 8" pocket trim</li><li>Worksheets pad lays flat</li><li>Zero filler manual jargon</li></ul></div>
<div class="fg-fan" aria-hidden="true">${FG_BOOKS.map((bk) => `<img src="${A('images/' + bk.img)}" alt="" width="640" height="1024">`).join('')}</div>
</div></section>

<section class="sec dark grid-bg fg-pricing" id="books"><div class="wrap">
<div class="fg-center"><p class="kicker" style="color:var(--blue2);justify-content:center">Pick Your Book</p><h2>One small investment beats one bad load-in.</h2>
<p class="lede">A fast reference, the full guide, and a write-in pad for every show. Keep one in your Pelican, or carry all three.</p></div>
<div class="fg-tiers">
${FG_BOOKS.map((bk) => `<article class="fg-tier fg-book-card${bk.featured ? ' featured' : ''}" id="${bk.key}">
${bk.featured ? '<span class="fg-flag">The full reference</span>' : ''}
<figure class="fg-shot"><img src="${A('images/' + bk.img)}" alt="${esc(bk.name + ' cover, LED Wall Field Guide')}" loading="lazy" width="640" height="1024"></figure>
<span class="mono">${bk.tag} · ${bk.pages}</span><h3>${bk.name}</h3><p class="fg-spec">${bk.spec}</p>${fgPrice(bk)}<p class="fg-blurb">${bk.blurb}</p>
<ul class="fg-list">${bk.items.map((i) => `<li>${i}</li>`).join('')}</ul>${fgBuy(bk)}</article>`).join('\n')}
</div>
<p class="note fg-specs">All three: 5" × 8" trim · printed on demand by Lulu</p>
</div></section>

<section class="sec" id="inside"><div class="wrap">
<p class="kicker">Built for Load-In</p><h2 style="max-width:13em">Everything you need at the rack. Nothing you don’t.</h2>
<p class="lede">Skip the 400-page factory PDFs. Every section is formatted to scan fast under dim backstage work lights.</p>
<div class="fg-inside">${FG_INSIDE.map(([k, h, p]) => `<article><span class="mono">${k}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
</div></section>

<section class="sec" id="faq" style="border-top:0;padding-top:0"><div class="wrap fg-faq-wrap">
<div><p class="kicker">FAQ</p><h2>Quick FAQ</h2></div>
<div class="fg-faq">${FG_FAQ.map(([q, a]) => `<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div>
</div>
<div class="wrap"><p class="note fg-legal">LED Wall Field Guide · 5" × 8" field books. © 2026 ${BIZ.owner}. Independent field reference; not affiliated with Brompton Technology.</p></div></section>`,
});

pages.contact = () => ({
  title: 'Contact | Frame by Frame Productions',
  desc: `Email ${BIZ.email} or send your show details for LED, video crew, rentals, or a full video package.`,
  current: 'Contact',
  body: `
<section class="hero sec grid-bg">${plus}<div class="wrap">${secLabel('01', 'Contact')}
<p class="kicker">Contact</p><h1 style="max-width:11em">Email us or send the scope.</h1>
<div class="contact-big"><a href="mailto:${BIZ.email}">${BIZ.email}</a></div>${socials()}</div></section>
<section class="sec" id="inquiry"><div class="wrap two">
<div><p class="kicker plain">Availability</p><h2>Send the show details.</h2><p class="lede">Choose a route and share the essentials. The clearer the scope, the faster we can confirm fit, availability, and next steps.</p>
<div class="panel" style="margin-top:30px"><span class="mono">What helps</span>Dates, venue, position or gear, schedule, and budget or rate range.</div></div>
<form class="form" id="inquiry-form" data-email="${BIZ.email}" novalidate>
<span class="mono">Form / show details</span>
<fieldset><legend>Start with the closest route</legend><div class="routes">${[['01', 'Crew', SERVICE.crew], ['02', 'Rental', SERVICE.rental], ['03', 'Full production', SERVICE.full]].map(([n, t, v]) => `<button type="button" data-value="${v}" aria-pressed="false"><span>${n}</span>${t}</button>`).join('')}</div></fieldset>
<div class="row"><div class="field"><label for="name">Contact name</label><input id="name" name="name" autocomplete="name" placeholder="Your name" required></div>
<div class="field"><label for="company">Company</label><input id="company" name="company" autocomplete="organization" placeholder="Company or production"></div></div>
<div class="row"><div class="field"><label for="email">Work email</label><input id="email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required></div>
<div class="field"><label for="phone">Phone<em>Optional</em></label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="(000) 000-0000"></div></div>
<div class="row"><div class="field"><label for="dates">Event dates</label><input id="dates" name="dates" placeholder="MM/DD–MM/DD"></div>
<div class="field"><label for="venue">City / venue</label><input id="venue" name="venue" placeholder="City or venue"></div></div>
<div class="field"><label for="need">What do you need?</label><select id="need" name="need" required><option value="" disabled selected>Choose the closest route</option>${Object.values(SERVICE).map((v) => `<option>${v}</option>`).join('')}</select></div>
<div class="field"><label for="budget">Estimated AV budget or rate range</label><select id="budget" name="budget"><option value="" disabled selected>Select a range</option>${['Under $2,500', '$2,500–$5,000', '$5,000–$10,000', '$10,000–$25,000', '$25,000+', 'Not set yet'].map((o) => `<option>${o}</option>`).join('')}</select></div>
<div class="field"><label for="details">Project details</label><textarea id="details" name="details" placeholder="Schedule, equipment, deliverables, crew structure, and rate range" required></textarea></div>
<button class="btn solid" type="submit">Send the show details<span class="a" aria-hidden="true">→</span></button>
<p class="status" role="status" hidden></p>
<p class="small">Your project details are used only to answer this inquiry.</p>
</form></div></section>`,
});

pages['404'] = () => ({
  title: 'Page not found | Frame by Frame Productions',
  desc: 'This page is not on the plot.',
  body: `
<section class="hero sec grid-bg"><div class="wrap"><p class="kicker">404 / No route</p><h1>This page is not on the plot.</h1>
<p class="lede">The signal stops here. Try one of the live routes below.</p>
<div class="btns">${btn(L(''), 'Back to home', true)}${btn(L('contact', 'inquiry'), 'Send an inquiry')}</div>
<div class="tags" style="margin-top:40px">${NAV_FLAT.map(([t, s]) => `<a class="tlink" style="margin-right:18px" href="${L(s)}">${t}</a>`).join('')}</div></div></section>`,
});

// ---------- write ----------
fs.mkdirSync(OUT, { recursive: true });
for (const [slug, make] of Object.entries(pages)) {
  depth = slug.split('/').length - 1;
  figN = 0;
  const page = make();
  const html = layout({ slug, ...page });
  const file = path.join(OUT, slug + '.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
depth = 0;
if (PREVIEW) {
  for (const f of ['styles.css', 'site.js', 'favicon.svg']) fs.copyFileSync(path.join(PUB, f), path.join(OUT, f));
  fs.cpSync(path.join(PUB, 'fonts'), path.join(OUT, 'fonts'), { recursive: true });
  if (fs.existsSync(path.join(PUB, 'images'))) fs.cpSync(path.join(PUB, 'images'), path.join(OUT, 'images'), { recursive: true });
  if (fs.existsSync(path.join(PUB, 'pixel-mapper'))) fs.cpSync(path.join(PUB, 'pixel-mapper'), path.join(OUT, 'pixel-mapper'), { recursive: true });
  if (fs.existsSync(path.join(PUB, 'mirror-mirror'))) {
    fs.cpSync(path.join(PUB, 'mirror-mirror'), path.join(OUT, 'mirror-mirror'), { recursive: true });
    const f = path.join(OUT, 'mirror-mirror/index.html');
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(src="|url\()\/mirror-mirror\//g, '$1').replace('/work#mirror-mirror', '../work.html#mirror-mirror'));
  }
} else {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(pages).filter((s) => s !== '404').map((s) => `  <url><loc>${SITE}${s === 'index' ? '/' : '/' + s}</loc><lastmod>${today}</lastmod></url>`);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
}
console.log('Built', Object.keys(pages).length, 'pages into', path.relative(ROOT, OUT) || '.');
