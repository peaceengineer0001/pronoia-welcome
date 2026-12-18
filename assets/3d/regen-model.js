// Procedural 3D model of the six autonomous VTOL Regenerators (concept, after the solutionaries.club renders)
import * as THREE from 'three';

export const TYPES = {
  energy:  { name: 'Energy',  body: 0xD9A21B, trim: 0x6b4a08, accent: 0xFFC94A, glow: 0xFFB020, logo: '#ffffff' },
  water:   { name: 'Water',   body: 0x1F78C1, trim: 0xE8EEF4, accent: 0x7FD4FF, glow: 0x4FC3FF, logo: '#1F78C1', panel: '#f2f5f8' },
  food:    { name: 'Food',    body: 0x4C7A2E, trim: 0x2c4a1a, accent: 0x9BF06A, glow: 0xB070FF, logo: '#ffffff' },
  health:  { name: 'Health',  body: 0xEDEFF2, trim: 0xC8282E, accent: 0xff5a5f, glow: 0xff4d5a, logo: '#c8282e', panel: '#ffffff' },
  shelter: { name: 'Shelter', body: 0x7B3FA0, trim: 0x3a1f4d, accent: 0xC79BFF, glow: 0xB57BFF, logo: '#ffffff' },
  waste:   { name: 'Waste',   body: 0x9A7B5B, trim: 0x4a3826, accent: 0x6fe3ff, glow: 0x5fd6ff, logo: '#3a2a1a', panel: '#d9c9b2' },
};

function logoTexture(color, label, bg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 512, 512);
  x.save(); x.translate(256, 210); x.fillStyle = color;
  for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.beginPath(); x.ellipse(0, -62, 44, 62, 0, 0, Math.PI * 2); x.fill(); }
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(0, 0, 22, 0, 7); x.fill(); x.restore();
  x.fillStyle = color; x.font = '600 46px "Space Grotesk", Arial'; x.textAlign = 'center'; x.letterSpacing = '6px';
  x.fillText(label.toUpperCase(), 256, 400); x.font = '500 26px "Space Grotesk", Arial'; x.fillText('REGENERATOR', 256, 446);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function chamferBox(w, h, d, ch) { // octagonal side profile (in x/y), extruded along z
  const s = new THREE.Shape(); const W = w / 2, H = h / 2;
  s.moveTo(-W + ch, -H); s.lineTo(W - ch, -H); s.lineTo(W, -H + ch); s.lineTo(W, H - ch); s.lineTo(W - ch, H);
  s.lineTo(-W + ch, H); s.lineTo(-W, H - ch); s.lineTo(-W, -H + ch); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
  g.translate(0, 0, -d / 2); return g;
}

function track(len, r, width, mats) {
  const g = new THREE.Group();
  const path = new THREE.Shape(); const L = len / 2;
  path.absarc(L, 0, r, -Math.PI / 2, Math.PI / 2, false); path.absarc(-L, 0, r, Math.PI / 2, Math.PI * 1.5, false);
  const outer = path; const inner = new THREE.Path(); inner.absarc(L, 0, r - 0.07, -Math.PI / 2, Math.PI / 2, false); inner.absarc(-L, 0, r - 0.07, Math.PI / 2, Math.PI * 1.5, false);
  outer.holes.push(inner);
  const band = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, { depth: width, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 2, curveSegments: 24 }), mats.rubber);
  band.position.z = -width / 2; g.add(band);
  // treads
  const tg = new THREE.BoxGeometry(0.05, 0.035, width + 0.02);
  for (let i = 0; i < 16; i++) { const t = new THREE.Mesh(tg, mats.rubber); t.position.set(-L + i * (len / 15), -r - 0.01, 0); g.add(t); const t2 = t.clone(); t2.position.y = r + 0.01; g.add(t2); }
  const n = 5; const wg = new THREE.CylinderGeometry(r * 0.72, r * 0.72, width * 0.9, 28); wg.rotateX(Math.PI / 2);
  const hg = new THREE.CylinderGeometry(r * 0.34, r * 0.34, width * 0.95, 20); hg.rotateX(Math.PI / 2);
  for (let i = 0; i < n; i++) { const wx = -L + i * (len / (n - 1)); const w = new THREE.Mesh(wg, mats.wheel); w.position.x = wx; g.add(w); const h = new THREE.Mesh(hg, mats.hub); h.position.x = wx; g.add(h); }
  return g;
}

function rotor(mats, glowMat, radius) {
  const g = new THREE.Group();
  const nac = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.5, radius * 0.56, 0.14, 32), mats.body); g.add(nac);
  const duct = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.02, 0.035, 10, 48), mats.body); duct.rotation.x = Math.PI / 2; duct.position.y = 0.1; g.add(duct);
  for (let i = 0; i < 3; i++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(radius, 0.02, 0.03), mats.body); sp.rotation.y = i * 2.094; sp.position.y = 0.1; sp.geometry.translate(radius / 2, 0, 0); g.add(sp); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.36, 0.018, 8, 40), glowMat); ring.rotation.x = Math.PI / 2; ring.position.y = -0.065; g.add(ring);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), mats.dark); cap.position.y = 0.09; g.add(cap);
  const blades = new THREE.Group(); blades.position.y = 0.1;
  const bg = new THREE.BoxGeometry(radius * 1.95, 0.012, 0.075); bg.translate(0, 0, 0);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(bg, mats.dark); b.rotation.y = i * Math.PI / 2 + 0.3; b.rotation.x = 0.12; blades.add(b); }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(radius * 1.05, 40), new THREE.MeshBasicMaterial({ color: 0x9fb0cc, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; blades.add(disc);
  g.add(blades); g.userData.blades = blades; return g;
}

function payload(type, T, mats, glowMat) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
  if (type === 'energy') { for (let i = 0; i < 2; i++) { add(new THREE.BoxGeometry(0.34, 0.5, 0.2), mats.dark, -0.22 + i * 0.42, 0, 0); add(new THREE.BoxGeometry(0.22, 0.09, 0.02), mats.screen, -0.22 + i * 0.42, 0.12, 0.11); add(new THREE.BoxGeometry(0.26, 0.03, 0.02), glowMat, -0.22 + i * 0.42, -0.16, 0.11); } }
  if (type === 'water') { const cg = new THREE.CylinderGeometry(0.12, 0.12, 0.56, 24); for (let i = 0; i < 3; i++) { add(cg, mats.glass, -0.3 + i * 0.3, 0, 0); add(new THREE.CylinderGeometry(0.105, 0.105, 0.4, 24), new THREE.MeshStandardMaterial({ color: 0x3fa9ff, emissive: 0x0a4f9a, emissiveIntensity: .6, roughness: .1, transparent: true, opacity: .85 }), -0.3 + i * 0.3, -0.06, 0); add(new THREE.CylinderGeometry(0.125, 0.125, 0.05, 24), mats.metal, -0.3 + i * 0.3, 0.27, 0); } }
  if (type === 'food') { for (let r = 0; r < 2; r++) { add(new THREE.BoxGeometry(0.9, 0.03, 0.3), mats.metal, 0, -0.18 + r * 0.3, 0); for (let i = 0; i < 9; i++) add(new THREE.SphereGeometry(0.055 + (i % 3) * 0.01, 10, 8), new THREE.MeshStandardMaterial({ color: [0x4caf50, 0x7bc043, 0x2e7d32][i % 3], roughness: .8 }), -0.4 + i * 0.1, -0.12 + r * 0.3, 0.02); add(new THREE.BoxGeometry(0.9, 0.02, 0.02), glowMat, 0, -0.02 + r * 0.3, 0.12); } }
  if (type === 'health') { for (let i = 0; i < 3; i++) { add(new THREE.BoxGeometry(0.24, 0.2, 0.2), mats.red, -0.3 + i * 0.3, -0.12, 0); add(new THREE.BoxGeometry(0.24, 0.2, 0.2), mats.white, -0.3 + i * 0.3, 0.12, 0); add(new THREE.BoxGeometry(0.09, 0.03, 0.01), mats.white, -0.3 + i * 0.3, -0.12, 0.105); add(new THREE.BoxGeometry(0.03, 0.09, 0.01), mats.white, -0.3 + i * 0.3, -0.12, 0.105); } }
  if (type === 'shelter') { const cols = [0xC8945A, 0x8a8f99, 0xB07840]; for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.26, 0.15, 0.22), new THREE.MeshStandardMaterial({ color: cols[(r + i) % 3], roughness: .7 }), -0.29 + i * 0.29, -0.18 + r * 0.17, 0); }
  if (type === 'waste') { add(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24), mats.metal, -0.25, 0, 0).rotation.z = Math.PI / 2; add(new THREE.TorusGeometry(0.12, 0.03, 10, 24), glowMat, 0.2, 0.08, 0.06); add(new THREE.BoxGeometry(0.3, 0.2, 0.2), mats.dark, 0.25, -0.14, 0); add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), mats.metal, 0, 0.2, 0.08).rotation.z = Math.PI / 2; }
  return g;
}

export function buildRegen(type) {
  const T = TYPES[type];
  const mats = {
    body: new THREE.MeshPhysicalMaterial({ color: T.body, metalness: 0.35, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25 }),
    trim: new THREE.MeshStandardMaterial({ color: T.trim, metalness: 0.4, roughness: 0.45 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1a1d24, metalness: 0.4, roughness: 0.5 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.92 }),
    wheel: new THREE.MeshStandardMaterial({ color: 0x23252b, roughness: 0.7, metalness: .2 }),
    hub: new THREE.MeshStandardMaterial({ color: type === 'food' ? 0x6a9a3a : (type === 'waste' ? 0xB88A55 : 0x8a8f99), metalness: 0.6, roughness: 0.35 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xb8c0cc, metalness: 0.85, roughness: 0.25 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xddeeff, metalness: 0, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.35 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x0b1a2a, emissive: 0x7fd4ff, emissiveIntensity: 0.9 }),
    red: new THREE.MeshStandardMaterial({ color: 0xC8282E, roughness: .5 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: .5 }),
    bay: new THREE.MeshStandardMaterial({ color: 0x0f1115, roughness: .8, emissive: T.glow, emissiveIntensity: 0.06 }),
  };
  const glowMat = new THREE.MeshStandardMaterial({ color: T.glow, emissive: T.glow, emissiveIntensity: 2.2 });
  const root = new THREE.Group(); root.userData.type = type;
  const BW = 2.0, BH = 1.25, BD = 1.35, Y0 = 0.62;
  // tracks
  for (const s of [-1, 1]) { const tr = track(1.55, 0.26, 0.34, mats); tr.position.set(0, 0.27, s * (BD / 2 - 0.02)); root.add(tr); }
  // chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.18, BD - 0.3), mats.dark); chassis.position.y = 0.45; root.add(chassis);
  // body
  const body = new THREE.Mesh(chamferBox(BW, BH, BD, 0.28), mats.body); body.position.y = Y0 + BH / 2; root.add(body);
  // side bay (front-left side, +z) showing payload
  const bay = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.78, 0.05), mats.bay); bay.position.set(-0.36, Y0 + BH / 2 + 0.02, BD / 2 + 0.01); root.add(bay);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.1, 2, 4), mats.trim); // unused placeholder
  const fr = [[1.08, 0.05, -0.36, 0.42], [1.08, 0.05, -0.36, -0.38]]; for (const [w, h, x, y] of fr) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), mats.trim); m.position.set(x, Y0 + BH / 2 + y, BD / 2 + 0.03); root.add(m); }
  for (const x of [-0.9, 0.18]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.84, 0.08), mats.trim); m.position.set(x, Y0 + BH / 2 + 0.02, BD / 2 + 0.03); root.add(m); }
  const pl = payload(type, T, mats, glowMat); pl.position.set(-0.36, Y0 + BH / 2 + 0.02, BD / 2 + 0.16); pl.scale.setScalar(0.95); root.add(pl);
  const light = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.02, 0.02), glowMat); light.position.set(-0.36, Y0 + BH / 2 + 0.38, BD / 2 + 0.08); root.add(light);
  // logo panels
  const tex = logoTexture(T.logo, T.name, T.panel || ('#' + new THREE.Color(T.body).getHexString()));
  const lp = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78), new THREE.MeshStandardMaterial({ map: tex, roughness: .4 }));
  lp.position.set(0.5, Y0 + BH / 2 + 0.03, BD / 2 + 0.035); root.add(lp);
  const lp2 = lp.clone(); lp2.position.set(0, Y0 + BH / 2 + 0.03, -BD / 2 - 0.035); lp2.rotation.y = Math.PI; lp2.scale.setScalar(1.3); root.add(lp2);
  const lp3 = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), lp.material); lp3.position.set(BW / 2 + 0.035, Y0 + BH / 2, 0); lp3.rotation.y = Math.PI / 2; root.add(lp3);
  if (type === 'health') { const st = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.06, 0.16, BD + 0.06), mats.red); st.position.y = Y0 + BH / 2 - 0.25; root.add(st); }
  // sensor eye + status lights
  const eye = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.5), new THREE.MeshStandardMaterial({ color: 0x0a0f18, emissive: 0x5cc8ff, emissiveIntensity: 1.4 })); eye.position.set(-BW / 2 - 0.02, Y0 + BH / 2 + 0.2, 0); root.add(eye);
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), glowMat); l.position.set(BW / 2 + 0.03, Y0 + 0.35 + i * 0.08, -0.5); root.add(l); }
  // top deck: EnergiCell core window + solar panel
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 8), mats.trim); deck.position.y = Y0 + BH + 0.1; root.add(deck);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0xffb3c6, emissive: 0xff6f91, emissiveIntensity: 2.4 })); core.position.y = Y0 + BH + 0.2; root.add(core); root.userData.core = core;
  const solar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.5), new THREE.MeshStandardMaterial({ color: 0x14203a, metalness: .6, roughness: .2, emissive: 0x0a1630, emissiveIntensity: .4 })); solar.position.set(0.6, Y0 + BH + 0.015, 0); root.add(solar);
  // arms + rotors
  const rotors = []; const armY = Y0 + BH + 0.32;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.3, 12), mats.dark); mast.position.y = Y0 + BH + 0.18; root.add(mast);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.12, 32), mats.body); hub.position.y = armY + 0.02; root.add(hub);
  const hubRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 8, 40), glowMat); hubRing.rotation.x = Math.PI / 2; hubRing.position.y = armY - 0.05; root.add(hubRing);
  const pos = [[1.15, 0.85], [1.15, -0.85], [-1.15, 0.85], [-1.15, -0.85]];
  for (const [px, pz] of pos) {
    const len = Math.hypot(px, pz); const arm = new THREE.Mesh(new THREE.BoxGeometry(len, 0.07, 0.11), mats.body);
    arm.position.set(px / 2, armY, pz / 2); arm.rotation.y = -Math.atan2(pz, px); root.add(arm);
    const r = rotor(mats, glowMat, 0.55); r.position.set(px, armY + 0.04, pz); root.add(r); rotors.push(r.userData.blades);
  }
  root.userData.rotors = rotors; root.userData.glowMat = glowMat;
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // centre the model
  root.position.y = 0; return root;
}

export function animateRegen(r, t, spin = 1) { r.userData.rotors.forEach((b, i) => b.rotation.y = t * 40 * spin * (i % 2 ? 1 : -1)); if (r.userData.core) r.userData.core.material.emissiveIntensity = 2 + Math.sin(t * 3) * 0.6; }
