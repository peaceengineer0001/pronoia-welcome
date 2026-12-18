// Interactive 3D viewer for the six Regenerators (concept models)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildRegen, animateRegen, TYPES } from './regen-model.js';

const INFO = {
  energy: ['Flies clean power to communities that have only known diesel. Plugs into a home, a clinic or a microgrid and keeps it running.', 'Delivers power'],
  water: ['Draws clean water from the air and carries it where wells have run dry, filling community tanks on arrival.', 'Delivers water'],
  food: ['A living greenhouse on tracks: grows microgreens and vegetables in flight and on site, then restocks the trading post.', 'Delivers food'],
  health: ['A clinic that comes to you: emergency supplies, clean water, power and telehealth for remote communities.', 'Delivers care'],
  shelter: ['Carries dome-home kits, basalt rebar and the tools to raise a home in a day, after a disaster or for a new hub.', 'Delivers shelter'],
  waste: ['Collects plastics, tyres and organics and turns them into hydrogen, power, compost and biochar.', 'Regenerates waste'],
};

export function mountViewer(el, ui) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true; el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100); cam.position.set(7.6, 3.6, 7.9);
  const ctl = new OrbitControls(cam, renderer.domElement); ctl.target.set(0, 1.5, 0); ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 1.1; ctl.enablePan = false; ctl.minDistance = 5; ctl.maxDistance = 16; ctl.maxPolarAngle = Math.PI * 0.55;
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(4, 9, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8E7CFF, 1.4); rim.position.set(-6, 4, -6); scene.add(rim);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(3.2, 64), new THREE.ShadowMaterial({ opacity: 0.35 })); pad.rotation.x = -Math.PI / 2; pad.receiveShadow = true; scene.add(pad);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.9, 3.0, 96), new THREE.MeshBasicMaterial({ color: 0x34E3C4, transparent: true, opacity: 0.5 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
  const models = {}; let cur = null, curKey = 'energy';
  function select(k) {
    curKey = k; if (cur) scene.remove(cur); cur = models[k] || (models[k] = buildRegen(k)); scene.add(cur);
    ring.material.color.set(TYPES[k].glow);
    if (ui) ui(k, TYPES[k], INFO[k]);
  }
  function resize() { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(el); resize();
  let visible = true; new IntersectionObserver(es => visible = es[0].isIntersecting).observe(el);
  const t0 = performance.now(); let hover = 0;
  renderer.setAnimationLoop(() => {
    if (!visible) return; const t = (performance.now() - t0) / 1000;
    if (cur) { hover = 0.35 + Math.sin(t * 1.4) * 0.12; cur.position.y = hover; animateRegen(cur, t); }
    ctl.update(); renderer.render(scene, cam);
  });
  select('energy');
  return { select, get current() { return curKey; } };
}
