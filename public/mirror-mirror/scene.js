/* Mirror Mirror 3D: builds the wedding entrance scene. Shared by the page and the .glb export. */
function buildWorld(THREE, opts) {
  opts = opts || {};
  const forExport = !!opts.forExport;
  let seed = 20270614;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = (a, b) => a + (b - a) * rnd();
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const root = new THREE.Group(); root.name = 'MirrorMirrorScene';
  const out = { root, flames: [], candleLights: [], sprites: [], dust: null };

  const std = (color, rough, metal, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: rough, metalness: metal || 0 }, extra || {}));
  const M = {
    gold: std(0xc9a45c, 0.28, 1, { name: 'BrushedGold', envMapIntensity: 1.1 }),
    frame: std(0x15130f, 0.45, 0.4, { name: 'MirrorFrame' }),
    floor: std(0x2b211d, 0.82, 0, { name: 'Floor' }),
    runner: std(0xb9aa98, 0.95, 0, { name: 'AisleRunner' }),
    wax: std(0xf3ead9, 0.55, 0, { name: 'CandleWax', emissive: 0x3a2410, emissiveIntensity: 0.35 }),
    chiffon: std(0xfbf6ef, 0.9, 0, { name: 'Chiffon', transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }),
    plinth: std(0xd9cfc2, 0.6, 0, { name: 'Plinth' }),
  };
  const add = (mesh, parent, shadow) => { if (shadow !== false) { mesh.castShadow = true; mesh.receiveShadow = true; } (parent || root).add(mesh); return mesh; };
  const box = (w, h, d, mat, x, y, z, parent, name) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (name) m.name = name; return add(m, parent); };
  const rod = (a, b, r, mat, parent, name) => {
    const len = a.distanceTo(b); const g = new THREE.CylinderGeometry(r, r, len, 12);
    const m = new THREE.Mesh(g, mat); m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); if (name) m.name = name; return add(m, parent);
  };

  // Floor and aisle runner
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), M.floor); floor.rotation.x = -Math.PI / 2; floor.name = 'Floor'; floor.receiveShadow = true; root.add(floor);
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 6), M.runner); runner.rotation.x = -Math.PI / 2; runner.position.set(1.05, 0.002, -1.9); runner.name = 'AisleRunner'; runner.receiveShadow = true; root.add(runner);

  // Easel (gold)
  const easel = new THREE.Group(); easel.name = 'GoldEasel'; root.add(easel);
  rod(V(-0.34, 0, 0.04), V(-0.06, 2.02, -0.16), 0.014, M.gold, easel, 'EaselLegL');
  rod(V(0.34, 0, 0.04), V(0.06, 2.02, -0.16), 0.014, M.gold, easel, 'EaselLegR');
  rod(V(0, 1.98, -0.17), V(0, 0, -0.78), 0.012, M.gold, easel, 'EaselBackLeg');
  rod(V(-0.27, 0.48, 0.0), V(0.27, 0.48, 0.0), 0.009, M.gold, easel, 'EaselBar');
  box(0.78, 0.028, 0.1, M.gold, 0, 0.33, 0.04, easel, 'EaselLedge');
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), M.gold); fin.position.set(0, 2.04, -0.17); add(fin, easel);

  // The mirror, leaning back on the ledge
  const mirror = new THREE.Group(); mirror.name = 'MirrorMirror'; mirror.position.set(0, 0.345, 0.03); mirror.rotation.x = -0.075; root.add(mirror);
  const SW = 0.56, SH = 1.40, B = 0.024;
  box(SW + B * 2, SH + B * 2, 0.04, M.frame, 0, SH / 2 + B, -0.02, mirror, 'MirrorFrame');
  // thin gold bezel
  const bz = 0.004, bt = 0.004;
  box(SW + bz * 2, bz, bt, M.gold, 0, B + SH + bz / 2, 0.001, mirror, 'BezelTop');
  box(SW + bz * 2, bz, bt, M.gold, 0, B - bz / 2, 0.001, mirror, 'BezelBottom');
  box(bz, SH, bt, M.gold, -SW / 2 - bz / 2, B + SH / 2, 0.001, mirror, 'BezelLeft');
  box(bz, SH, bt, M.gold, SW / 2 + bz / 2, B + SH / 2, 0.001, mirror, 'BezelRight');
  const screenMat = opts.screenMaterial || std(0x080808, 0.06, 1, { name: 'MirrorScreen', emissive: 0x000000 });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), screenMat); screen.name = 'MirrorScreen';
  screen.position.set(0, B + SH / 2, 0.0015); screen.receiveShadow = false; mirror.add(screen);
  out.screen = screen; out.mirror = mirror; out.screenCenter = V(0, B + SH / 2, 0.06);

  // Arch with chiffon, behind and to the right
  const arch = new THREE.Group(); arch.name = 'FloralArch'; arch.position.set(1.05, 0, -2.3); root.add(arch);
  const AR = 0.95, AH = 1.55;
  const torus = new THREE.Mesh(new THREE.TorusGeometry(AR, 0.018, 10, 72, Math.PI), M.gold); torus.position.y = AH; torus.name = 'ArchTop'; add(torus, arch);
  rod(V(-AR, 0, 0), V(-AR, AH, 0), 0.018, M.gold, arch, 'ArchPostL');
  rod(V(AR, 0, 0), V(AR, AH, 0), 0.018, M.gold, arch, 'ArchPostR');
  [[-AR, 0], [AR, 0]].forEach(([x], i) => { box(0.16, 0.05, 0.16, M.gold, x, 0.025, 0, arch, 'ArchFoot' + i); });
  const drape = (x, flip) => {
    const g = new THREE.PlaneGeometry(0.75, 2.5, 14, 30); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = (p.getX(i) + 0.375) / 0.75, v = (p.getY(i) + 1.25) / 2.5; // v=1 top
      const gather = 0.35 + 0.65 * (1 - v) ; // narrow at top, wide at bottom
      p.setX(i, (u - 0.5) * 0.75 * gather + flip * (1 - v) * 0.18);
      p.setZ(i, Math.sin(u * Math.PI * 6) * 0.045 * (0.4 + (1 - v)) + (1 - v) * 0.08);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, M.chiffon); m.position.set(x, 1.25, 0.06); m.name = 'Chiffon'; arch.add(m);
  };
  drape(-0.78, -1); drape(0.78, 1);

  // Pillar candles
  const candles = (cx, cz, list, parent) => {
    list.forEach(([dx, dz, h, r]) => {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), M.wax); c.position.set(cx + dx, h / 2, cz + dz); c.name = 'Candle'; add(c, parent);
      out.flames.push({ pos: V(cx + dx, h + 0.035, cz + dz), phase: rnd() * 10 });
      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.02, 4), std(0x111111, 1)); wick.position.set(cx + dx, h + 0.01, cz + dz); root.add(wick);
    });
    out.candleLights.push(V(cx, 0.45, cz + 0.1));
  };
  candles(-0.62, 0.32, [[0, 0, 0.42, 0.055], [-0.13, 0.08, 0.28, 0.05], [0.08, 0.14, 0.17, 0.045], [-0.05, -0.12, 0.34, 0.048]]);
  candles(1.95, -1.9, [[0, 0, 0.5, 0.06], [0.14, 0.1, 0.3, 0.05], [-0.1, 0.12, 0.2, 0.045]]);
  candles(0.15, -2.15, [[0, 0, 0.36, 0.05], [0.12, 0.08, 0.22, 0.045]]);
  box(0.36, 0.24, 0.36, M.plinth, 1.65, 0.12, 0.55, root, 'Plinth');

  // Flowers: one entry per flower/leaf, drawn as instances on the page and merged in the export
  const items = [];
  const peony = new THREE.SphereGeometry(1, 28, 18);
  { const p = peony.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const th = Math.atan2(v.z, v.x), ph = Math.acos(Math.max(-1, Math.min(1, v.y)));
      let r = 1 + 0.11 * Math.sin(th * 7 + ph * 6) * Math.sin(ph * 2.5) + 0.05 * Math.sin(th * 13 - ph * 9);
      if (v.y < 0) r *= 0.82; p.setXYZ(i, v.x * r, v.y * r * 0.72, v.z * r); }
    peony.computeVertexNormals(); }
  const dot = new THREE.SphereGeometry(1, 8, 6);
  const leafG = new THREE.SphereGeometry(1, 10, 6);
  const geos = { peony, dot, leaf: leafG };
  const palette = [[0xf4ede4, 5], [0xeab9ae, 4], [0xd39a92, 3], [0xe8d2a4, 2], [0x7a2232, 1], [0xfaf3f0, 3]];
  const pick = () => { const tot = palette.reduce((s, p) => s + p[1], 0); let x = rnd() * tot; for (const [c, w] of palette) { if ((x -= w) < 0) return c; } return palette[0][0]; };
  const leafCols = [0x5d6e4e, 0x7a8b68, 0x8f9e86, 0x4b5a40];
  const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler();
  const pushItem = (geo, color, pos, quat, scl, parentMatrix) => {
    const m = new THREE.Matrix4().compose(pos, quat, scl); if (parentMatrix) m.premultiply(parentMatrix); items.push({ geo, color, matrix: m });
  };
  const cluster = (c, rad, n, parentMatrix) => {
    for (let i = 0; i < n; i++) {
      const d = V(R(-1, 1), R(-1, 1), R(-0.2, 1)).normalize(); const k = Math.pow(rnd(), 0.5);
      const pos = V(c.x + d.x * rad.x * k, c.y + d.y * rad.y * k, c.z + d.z * rad.z * k);
      const s = R(0.032, 0.07); const out2 = d.clone().add(V(0, 0, 0.6)).normalize();
      tmpQ.setFromUnitVectors(V(0, 1, 0), out2);
      pushItem('peony', pick(), pos, tmpQ.clone(), V(s, s, s), parentMatrix);
    }
    for (let i = 0; i < n * 1.6; i++) {
      const d = V(R(-1, 1), R(-1, 1), R(-0.6, 0.8)).normalize(); const k = R(0.8, 1.25);
      const pos = V(c.x + d.x * rad.x * k, c.y + d.y * rad.y * k, c.z + d.z * rad.z * k);
      tmpQ.setFromUnitVectors(V(0, 0, 1), d); tmpE.set(0, 0, R(0, 6.28)); const q = tmpQ.clone().multiply(new THREE.Quaternion().setFromEuler(tmpE));
      const L = R(0.05, 0.1); pushItem('leaf', leafCols[(rnd() * 4) | 0], pos, q, V(L * 0.38, L * 0.08, L), parentMatrix);
    }
    for (let i = 0; i < n * 2.2; i++) {
      const d = V(R(-1, 1), R(-1, 1), R(-0.3, 1)).normalize(); const k = R(0.85, 1.3);
      const pos = V(c.x + d.x * rad.x * k, c.y + d.y * rad.y * k, c.z + d.z * rad.z * k); const s = R(0.006, 0.012);
      pushItem('dot', 0xfffbf2, pos, new THREE.Quaternion(), V(s, s, s), parentMatrix);
    }
  };
  mirror.updateMatrixWorld(true); arch.updateMatrixWorld(true);
  cluster(V(-0.27, 1.43, 0.05), V(0.2, 0.15, 0.08), 16, mirror.matrixWorld);   // top-left corner spray
  cluster(V(-0.1, 1.5, 0.04), V(0.12, 0.06, 0.05), 5, mirror.matrixWorld);
  cluster(V(0.3, 0.02, 0.07), V(0.13, 0.06, 0.07), 9, mirror.matrixWorld);    // ledge spray
  cluster(V(-0.55, 1.95, 0.02), V(0.38, 0.3, 0.12), 26, arch.matrixWorld);        // arch top-left
  cluster(V(-0.95, 1.3, 0.02), V(0.12, 0.3, 0.12), 10, arch.matrixWorld);
  cluster(V(0.92, 0.18, 0.05), V(0.3, 0.18, 0.2), 18, arch.matrixWorld);          // arch base right
  cluster(V(1.65, 0.36, 0.55), V(0.2, 0.12, 0.2), 14);                            // plinth arrangement
  cluster(V(-0.5, 0.06, 0.42), V(0.2, 0.05, 0.14), 8);                            // around candles
  // petals on the floor and runner
  for (let i = 0; i < 260; i++) {
    const onRunner = i < 170; const x = onRunner ? 1.05 + R(-0.4, 0.4) : R(-1.1, 0.8), z = onRunner ? R(-4.6, 1.0) : R(-0.3, 1.1);
    tmpE.set(R(-0.25, 0.25), R(0, 6.28), R(-0.25, 0.25));
    const s = R(0.012, 0.022); pushItem('leaf', [0xeab9ae, 0xf6ece6, 0xd39a92, 0xf4ede4][(rnd() * 4) | 0], V(x, 0.004, z), new THREE.Quaternion().setFromEuler(tmpE), V(s, 0.0015, s * 1.2));
  }
  out.items = items; out.geos = geos;

  if (opts.addInstances) opts.addInstances(items, geos, root);

  if (!forExport) {
    // bokeh: warm lights all around (also shows in the mirror's reflection)
    for (let i = 0; i < 170; i++) {
      const a = rnd() * Math.PI * 2, r = R(5, 11); const behind = i < 110;
      const ang = behind ? R(-2.6, -0.55) : a;
      out.sprites.push({ pos: V(Math.cos(ang) * r, R(0.3, 4.6), Math.sin(ang) * r), size: R(0.12, 0.55), hue: rnd(), phase: rnd() * 10 });
    }
    // two strands of string lights
    for (let s = 0; s < 2; s++) for (let i = 0; i <= 26; i++) {
      const u = i / 26; const x = -4 + u * 8; const sag = 4 * u * (1 - u);
      out.sprites.push({ pos: V(x, 3.4 - sag * (0.7 + s * 0.3) + s * 0.25, -3.8 - s * 1.3), size: 0.09, hue: 0.15, phase: rnd() * 10, bulb: true });
    }
  }
  return out;
}
if (typeof globalThis !== 'undefined') globalThis.buildWorld = buildWorld;
