import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mulberry32 } from '../timeline.js';

function createSeededRng(seed) {
  return mulberry32(seed);
}

const _texCache = new Map();

/**
 * 1) Chucky rainbow-striped knit sweater (512x512) with 12 exact bands,
 * deep grime/fold shading, and procedural knitted V-stitches + matching bump map.
 */
function createChuckySweaterTextures() {
  if (_texCache.has('sweaterPair')) return _texCache.get('sweaterPair');

  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  const rng = createSeededRng(2025);

  const stripes = [
    '#9e1b1b',
    '#cfc8bb',
    '#1b44b0',
    '#0d635d',
    '#b57906',
    '#193070',
    '#821717',
    '#d1cabf',
    '#126833',
    '#1a368c',
    '#b86506',
    '#9e1b1b',
  ];

  const bandH = size / stripes.length;
  for (let i = 0; i < stripes.length; i++) {
    const y0 = i * bandH;
    ctx.fillStyle = stripes[i];
    ctx.fillRect(0, y0, size, bandH + 1);

    const g = ctx.createLinearGradient(0, y0, 0, y0 + bandH);
    g.addColorStop(0, 'rgba(8,6,12,0.42)');
    g.addColorStop(0.2, 'rgba(255,255,255,0.05)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.0)');
    g.addColorStop(0.86, 'rgba(8,6,12,0.22)');
    g.addColorStop(1, 'rgba(8,6,12,0.48)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, size, bandH + 1);

    bctx.fillStyle = 'rgba(40,40,40,0.45)';
    bctx.fillRect(0, y0, size, 3);
  }

  for (let x = 0; x < size; x += 8) {
    const dark = (rng() * 0.1 + 0.04).toFixed(3);
    ctx.fillStyle = `rgba(10,8,14,${dark})`;
    ctx.fillRect(x, 0, 2, size);
  }

  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  bctx.lineWidth = 1.9;
  bctx.lineCap = 'round';
  const stepX = 12;
  const stepY = 10;
  for (let y = 2; y < size; y += stepY) {
    for (let x = 2; x < size; x += stepX) {
      const jitter = (rng() - 0.5) * 1.4;
      const isHi = rng() > 0.45;
      ctx.strokeStyle = isHi ? 'rgba(255,248,236,0.14)' : 'rgba(14,10,18,0.28)';
      ctx.beginPath();
      ctx.moveTo(x - 3.6, y - 3.2 + jitter);
      ctx.lineTo(x, y + 3.4 + jitter);
      ctx.lineTo(x + 3.6, y - 3.2 + jitter);
      ctx.stroke();

      bctx.strokeStyle = isHi ? 'rgba(220,220,220,0.55)' : 'rgba(55,55,55,0.55)';
      bctx.beginPath();
      bctx.moveTo(x - 3.6, y - 3.2 + jitter);
      bctx.lineTo(x, y + 3.4 + jitter);
      bctx.lineTo(x + 3.6, y - 3.2 + jitter);
      bctx.stroke();
    }
  }

  // Subtle grime & dust wear
  for (let i = 0; i < 950; i++) {
    ctx.fillStyle = rng() > 0.35 ? 'rgba(16,10,12,0.13)' : 'rgba(230,220,205,0.05)';
    ctx.fillRect(rng() * size, rng() * size, 2 + rng() * 3.5, 2 + rng() * 2.5);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  const pair = { map, bumpMap };
  _texCache.set('sweaterPair', pair);
  return pair;
}

/**
 * 2) Grimy indigo denim texture (512x512) with radial wash, twill weave,
 * wear specks, double ochre dashed stitching, and matching bump map.
 */
function createDenimTextures() {
  if (_texCache.has('denimPair')) return _texCache.get('denimPair');

  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#707070';
  bctx.fillRect(0, 0, size, size);

  const rng = createSeededRng(3088);

  ctx.fillStyle = '#153469';
  ctx.fillRect(0, 0, size, size);

  const wash = ctx.createRadialGradient(size * 0.5, size * 0.45, 32, size * 0.5, size * 0.5, size * 0.65);
  wash.addColorStop(0, 'rgba(72,114,178,0.28)');
  wash.addColorStop(0.55, 'rgba(20,48,98,0.08)');
  wash.addColorStop(1, 'rgba(6,14,34,0.52)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 3) {
    const a = (0.05 + rng() * 0.08).toFixed(3);
    ctx.fillStyle = rng() > 0.5 ? `rgba(165,190,232,${a})` : `rgba(6,14,32,${a})`;
    ctx.fillRect(x, 0, 1.5, size);
  }

  ctx.strokeStyle = 'rgba(205,220,245,0.08)';
  ctx.lineWidth = 1.2;
  bctx.strokeStyle = 'rgba(185,185,185,0.28)';
  bctx.lineWidth = 1.1;
  for (let d = -size; d < size * 2; d += 6) {
    ctx.beginPath();
    ctx.moveTo(d, 0);
    ctx.lineTo(d + size, size);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(d, 0);
    bctx.lineTo(d + size, size);
    bctx.stroke();
  }

  for (let i = 0; i < 1500; i++) {
    const px = rng() * size;
    const py = rng() * size;
    ctx.fillStyle = rng() > 0.42 ? 'rgba(148,176,214,0.08)' : 'rgba(8,10,18,0.20)';
    ctx.fillRect(px, py, 1 + rng() * 2.8, 1 + rng() * 1.8);
  }

  const drawDoubleStitch = (x1, y1, x2, y2, nx, ny) => {
    ctx.save();
    ctx.setLineDash([12, 8]);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#c46c0a';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.lineWidth = 2.6;
    ctx.strokeStyle = 'rgba(235,148,16,0.72)';
    ctx.beginPath();
    ctx.moveTo(x1 + nx * 10, y1 + ny * 10);
    ctx.lineTo(x2 + nx * 10, y2 + ny * 10);
    ctx.stroke();
    ctx.restore();
  };
  drawDoubleStitch(14, 24, size - 14, 24, 0, 1);
  drawDoubleStitch(18, 12, 18, size - 12, 1, 0);
  drawDoubleStitch(size - 18, 12, size - 18, size - 12, -1, 0);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  const pair = { map, bumpMap };
  _texCache.set('denimPair', pair);
  return pair;
}

/**
 * 3) Rolled denim cuff reverse side (256x256) with light indigo weave and ochre seam.
 */
function createDenimCuffTexture() {
  if (_texCache.has('denimCuff')) return _texCache.get('denimCuff');

  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const rng = createSeededRng(3191);

  ctx.fillStyle = '#5c6f8a';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(225,232,245,0.14)';
  ctx.lineWidth = 1.4;
  for (let d = -size; d < size * 2; d += 5) {
    ctx.beginPath();
    ctx.moveTo(d, 0);
    ctx.lineTo(d + size, size);
    ctx.stroke();
  }
  for (let i = 0; i < 480; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(18,24,42,0.16)';
    ctx.fillRect(rng() * size, rng() * size, 2, 1.5);
  }

  ctx.save();
  ctx.strokeStyle = '#b47808';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.5);
  ctx.lineTo(size, size * 0.5);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  _texCache.set('denimCuff', tex);
  return tex;
}

/**
 * 4) Sinister sculpted Chucky face texture (512x512):
 * Deeper warm-dark sockets/temples rgba(18,5,4,0.92), wrinkled nose bridge,
 * compact snarling grimace with downward corners and realistic shaded teeth,
 * and 3 razor-crisp stitched red scars with metallic staples.
 */
function createChuckyFaceTexture() {
  if (_texCache.has('chuckyFaceHorror')) return _texCache.get('chuckyFaceHorror');

  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const rng = createSeededRng(4011);

  // Grimy warm doll vinyl skin
  ctx.fillStyle = '#bd8769';
  ctx.fillRect(0, 0, size, size);

  const mapX = (px) => 256 + (px - 128) * 1.18;
  const mapY = (py) => 256 + (py - 128) * 1.24;

  // Strong radial face modeling + dark temple vignette
  const skinShade = ctx.createRadialGradient(256, 250, 22, 256, 260, 170);
  skinShade.addColorStop(0, 'rgba(222,175,146,0.34)');
  skinShade.addColorStop(0.52, 'rgba(189,135,105,0.0)');
  skinShade.addColorStop(0.84, 'rgba(54,22,16,0.48)');
  skinShade.addColorStop(1, 'rgba(18,5,4,0.78)');
  ctx.fillStyle = skinShade;
  ctx.fillRect(0, 0, size, size);

  // Deep warm-dark horror shadows in eye sockets, brow hollow, temples, and cheekbones
  for (const [cx, cy, rx, ry, alpha] of [
    [mapX(102), mapY(120), 34, 24, 0.90],
    [mapX(154), mapY(120), 34, 24, 0.90],
    [mapX(102), mapY(104), 30, 15, 0.85],
    [mapX(154), mapY(104), 30, 15, 0.85],
    [mapX(128), mapY(106), 24, 18, 0.72],
    [mapX(72), mapY(112), 28, 38, 0.75],
    [mapX(184), mapY(112), 28, 38, 0.75],
    [mapX(84), mapY(156), 24, 22, 0.45],
    [mapX(172), mapY(156), 24, 22, 0.45],
  ]) {
    const sg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
    sg.addColorStop(0, `rgba(18,5,4,${alpha})`);
    sg.addColorStop(0.58, `rgba(38,10,8,${(alpha * 0.55).toFixed(2)})`);
    sg.addColorStop(1, 'rgba(18,5,4,0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle grime & doll freckles across cheeks/nose
  for (let i = 0; i < 62; i++) {
    const side = rng() > 0.5 ? 1 : -1;
    const fx = 256 + side * (16 + rng() * 62);
    const fy = 268 + (rng() - 0.5) * 48;
    ctx.fillStyle = `rgba(74,30,18,${(0.22 + rng() * 0.30).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 1.2 + rng() * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Deep scowling forehead & wrinkled nose-bridge creases
  ctx.strokeStyle = 'rgba(24,8,6,0.88)';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  for (const off of [-11, -3, 5, 12]) {
    ctx.beginPath();
    ctx.moveTo(mapX(128) + off, mapY(88));
    ctx.quadraticCurveTo(mapX(128) + off * 0.45, mapY(104), mapX(128) + off * 0.72, mapY(115));
    ctx.stroke();
  }
  // Horizontal nose bridge snarl wrinkles
  ctx.lineWidth = 2.8;
  ctx.strokeStyle = 'rgba(30,10,8,0.74)';
  for (const wy of [118, 123]) {
    ctx.beginPath();
    ctx.moveTo(mapX(118), mapY(wy));
    ctx.quadraticCurveTo(mapX(128), mapY(wy - 3), mapX(138), mapY(wy));
    ctx.stroke();
  }

  // Painted aggressive V-shaped eyebrows underneath 3D brows for depth
  ctx.strokeStyle = '#180904';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mapX(82), mapY(93));
  ctx.quadraticCurveTo(mapX(104), mapY(95), mapX(120), mapY(110));
  ctx.moveTo(mapX(174), mapY(93));
  ctx.quadraticCurveTo(mapX(152), mapY(95), mapX(136), mapY(110));
  ctx.stroke();

  // Nose shadow & menacing nostrils
  const noseY = mapY(134);
  ctx.fillStyle = 'rgba(34,12,8,0.58)';
  ctx.beginPath();
  ctx.ellipse(mapX(128), noseY + 5, 16, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c0906';
  ctx.beginPath();
  ctx.ellipse(mapX(120), noseY + 4, 5.4, 3.6, -0.28, 0, Math.PI * 2);
  ctx.ellipse(mapX(136), noseY + 4, 5.4, 3.6, 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Deep nasolabial snarl folds flanking mouth
  ctx.strokeStyle = 'rgba(30,10,7,0.82)';
  ctx.lineWidth = 5.0;
  ctx.beginPath();
  ctx.moveTo(mapX(111), mapY(135));
  ctx.quadraticCurveTo(mapX(95), mapY(152), mapX(93), mapY(171));
  ctx.moveTo(mapX(145), mapY(135));
  ctx.quadraticCurveTo(mapX(161), mapY(152), mapX(163), mapY(171));
  ctx.stroke();

  // Crisp stitched red scars with metallic staples:
  // (133,89)->(149,108), (105,138)->(114,163), (144,151)->(152,169)
  const drawStitchedScar = (ax, ay, bx, by, stapleCount) => {
    const x1 = mapX(ax);
    const y1 = mapY(ay);
    const x2 = mapX(bx);
    const y2 = mapY(by);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    // Inflamed bruised rim
    ctx.strokeStyle = 'rgba(48,8,12,0.72)';
    ctx.lineWidth = 10.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Dark blood seam
    ctx.strokeStyle = '#681115';
    ctx.lineWidth = 5.0;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Fresh crimson inner tear
    ctx.strokeStyle = '#b91c1c';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Metallic staples with dark puncture holes + steel glint
    for (let i = 1; i <= stapleCount; i++) {
      const t = i / (stapleCount + 1);
      const sx = x1 + dx * t;
      const sy = y1 + dy * t;
      const span = 6.8;

      ctx.fillStyle = '#09090d';
      ctx.beginPath();
      ctx.arc(sx - nx * span, sy - ny * span, 2.0, 0, Math.PI * 2);
      ctx.arc(sx + nx * span, sy + ny * span, 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#1f232c';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(sx - nx * span, sy - ny * span);
      ctx.lineTo(sx + nx * span, sy + ny * span);
      ctx.stroke();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(sx - nx * (span - 0.8), sy - ny * (span - 0.8) - 0.6);
      ctx.lineTo(sx + nx * (span - 0.8), sy + ny * (span - 0.8) - 0.6);
      ctx.stroke();
    }
  };
  drawStitchedScar(133, 89, 149, 108, 4);
  drawStitchedScar(105, 138, 114, 163, 5);
  drawStitchedScar(144, 151, 152, 169, 4);

  // Compact fierce grimace: downward corners, tense upper lip, shorter realistic clenched teeth
  const mx = mapX(128);
  const my = mapY(163);
  const mw = 31;
  const mh = 11.5;

  // Dark tense lips pulling sharply downward at corners
  ctx.fillStyle = '#4a1514';
  ctx.beginPath();
  ctx.moveTo(mx - mw - 7, my + mh + 2);
  ctx.quadraticCurveTo(mx - mw * 0.45, my - mh - 4, mx, my - mh - 2);
  ctx.quadraticCurveTo(mx + mw * 0.45, my - mh - 4, mx + mw + 7, my + mh + 2);
  ctx.quadraticCurveTo(mx, my + mh + 6, mx - mw - 7, my + mh + 2);
  ctx.closePath();
  ctx.fill();

  // Inner dark mouth cavity
  ctx.fillStyle = '#180608';
  ctx.beginPath();
  ctx.moveTo(mx - mw, my + mh * 0.72);
  ctx.quadraticCurveTo(mx, my - mh - 2, mx + mw, my + mh * 0.72);
  ctx.quadraticCurveTo(mx, my + mh + 2, mx - mw, my + mh * 0.72);
  ctx.closePath();
  ctx.fill();

  // Realistic shorter ivory teeth strip shaded dark at outer corners
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx - mw + 3, my + mh * 0.55);
  ctx.quadraticCurveTo(mx, my - mh + 1, mx + mw - 3, my + mh * 0.55);
  ctx.quadraticCurveTo(mx, my + mh - 1, mx - mw + 3, my + mh * 0.55);
  ctx.clip();

  const teethGrad = ctx.createLinearGradient(mx - mw, my, mx + mw, my);
  teethGrad.addColorStop(0, '#594238');
  teethGrad.addColorStop(0.22, '#cbbba6');
  teethGrad.addColorStop(0.5, '#dfd5c3');
  teethGrad.addColorStop(0.78, '#cbbba6');
  teethGrad.addColorStop(1, '#594238');
  ctx.fillStyle = teethGrad;
  ctx.fillRect(mx - mw, my - mh, mw * 2, mh * 2);

  // Horizontal bite line & subtle vertical divisions
  ctx.strokeStyle = '#291512';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(mx - mw, my + 1.5);
  ctx.quadraticCurveTo(mx, my - 1, mx + mw, my + 1.5);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(42,20,16,0.75)';
  for (let tx = -2.5; tx <= 2.5; tx += 1) {
    const px = mx + tx * 9.5;
    ctx.beginPath();
    ctx.moveTo(px, my - mh);
    ctx.lineTo(px, my + mh);
    ctx.stroke();
  }
  ctx.restore();

  // Tense downward corner creases & chin hollow
  ctx.strokeStyle = 'rgba(24,8,6,0.78)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(mx - mw - 6, my + mh + 1);
  ctx.quadraticCurveTo(mx - mw - 9, my + mh + 7, mx - mw - 5, my + mh + 13);
  ctx.moveTo(mx + mw + 6, my + mh + 1);
  ctx.quadraticCurveTo(mx + mw + 9, my + mh + 7, mx + mw + 5, my + mh + 13);
  ctx.moveTo(mx - 14, my + mh + 11);
  ctx.quadraticCurveTo(mx, my + mh + 6, mx + 14, my + mh + 11);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  _texCache.set('chuckyFaceHorror', tex);
  return tex;
}

/**
 * Curved tapered hair lock ribbon with rounded cross-section (ZERO pointy cones!).
 */
function createHairLockGeo(width = 0.085, length = 0.28, depth = 0.048, curlX = 0, curlZ = 0.05) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(curlX * 0.35, -length * 0.36, curlZ * 0.6),
    new THREE.Vector3(curlX * 0.85, -length * 0.72, curlZ * 1.15),
    new THREE.Vector3(curlX * 1.12, -length, curlZ * 0.82),
  ]);

  const segsU = 10;
  const segsV = 8;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segsU; i++) {
    const t = i / segsU;
    const pt = curve.getPoint(t);
    const tan = curve.getTangent(t).normalize();
    const side = new THREE.Vector3(1, 0, 0);
    if (Math.abs(tan.dot(side)) > 0.9) side.set(0, 0, 1);
    const norm = new THREE.Vector3().crossVectors(tan, side).normalize();
    const binorm = new THREE.Vector3().crossVectors(norm, tan).normalize();

    const taper = t < 0.85
      ? 1.0 - Math.pow(t / 0.85, 2) * 0.44
      : 0.56 * Math.sqrt(Math.max(0.06, (1 - t) / 0.15));
    const hw = width * 0.5 * taper;
    const hd = depth * 0.5 * taper;

    for (let j = 0; j <= segsV; j++) {
      const a = (j / segsV) * Math.PI * 2;
      const cx = Math.cos(a) * hw;
      const cz = Math.sin(a) * hd;
      positions.push(
        pt.x + binorm.x * cx + norm.x * cz,
        pt.y + binorm.y * cx + norm.y * cz,
        pt.z + binorm.z * cx + norm.z * cz
      );
      uvs.push(j / segsV, t);
    }
  }

  const row = segsV + 1;
  for (let i = 0; i < segsU; i++) {
    for (let j = 0; j < segsV; j++) {
      const a = i * row + j;
      const b = a + row;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Horror-grade Chucky 3D figure with predatory Kubrick stare, wild dense copper hair,
 * PBR fabric bump maps (envMapIntensity: 0.38), and cold steel knife blade.
 * Shoe soles rest cleanly on y = 0.
 */
export function buildChucky() {
  const root = new THREE.Group();
  root.name = 'chucky_3d_root';

  const sweaterPair = createChuckySweaterTextures();
  const denimPair = createDenimTextures();
  const denimCuffTex = createDenimCuffTexture();
  const faceTex = createChuckyFaceTexture();

  const ENV_INT = 0.18;

  const sweaterMat = new THREE.MeshStandardMaterial({
    map: sweaterPair.map,
    bumpMap: sweaterPair.bumpMap,
    bumpScale: 0.012,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const redKnitMat = new THREE.MeshStandardMaterial({
    color: 0x881717,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const denimMat = new THREE.MeshStandardMaterial({
    map: denimPair.map,
    bumpMap: denimPair.bumpMap,
    bumpScale: 0.014,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const denimCuffMat = new THREE.MeshStandardMaterial({
    map: denimCuffTex,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xbd8769,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const lidSkinMat = new THREE.MeshStandardMaterial({
    color: 0xa16a4f,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0x160d0f,
    roughness: 0.95,
    metalness: 0.0,
    envMapIntensity: 0.14,
  });
  const shoeRedMat = new THREE.MeshStandardMaterial({
    color: 0x821717,
    roughness: 0.90,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const soleWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xb2ada4,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const buttonRedMat = new THREE.MeshStandardMaterial({
    color: 0xc81e1e,
    roughness: 0.28,
    metalness: 0.14,
    envMapIntensity: 0.55,
  });

  // Wild copper hair palette (#7c2008 / #c23808 / #ea580c)
  const hairDeepMat = new THREE.MeshStandardMaterial({
    color: 0x7c2008,
    roughness: 0.78,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const hairCopperMat = new THREE.MeshStandardMaterial({
    color: 0xc23808,
    roughness: 0.70,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const hairTipMat = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    roughness: 0.64,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });

  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xdfe4ed,
    roughness: 0.22,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.0,
    envMapIntensity: 0.35,
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x05070c });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xeaf6ff });
  const browMat = new THREE.MeshStandardMaterial({
    color: 0x1b0b04,
    roughness: 0.84,
    metalness: 0.0,
    envMapIntensity: 0.25,
  });

  // Cold realistic steel knife materials (catches real glint without bloom blowout)
  const knifeGripMat = new THREE.MeshStandardMaterial({
    color: 0x14161b,
    roughness: 0.76,
    metalness: 0.15,
    envMapIntensity: 0.38,
  });
  const knifeGuardMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.48,
    metalness: 0.65,
    envMapIntensity: 0.75,
  });
  const knifeSteelMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.35,
    metalness: 0.78,
    envMapIntensity: 0.95,
  });

  // --- LEGS & RED SNEAKERS (soles flush on y = 0) ---
  const legPivots = [];
  for (const side of [-1, 1]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.145, 0.65, 0);
    root.add(legPivot);
    legPivots.push(legPivot);

    const legMesh = new THREE.Mesh(
      new RoundedBoxGeometry(0.205, 0.48, 0.215, 3, 0.045),
      denimMat
    );
    legMesh.position.set(0, -0.22, 0);
    legMesh.castShadow = true;
    legMesh.receiveShadow = true;
    legPivot.add(legMesh);

    const cuff = new THREE.Mesh(
      new RoundedBoxGeometry(0.232, 0.09, 0.242, 2, 0.025),
      denimCuffMat
    );
    cuff.position.set(0, -0.455, 0.004);
    cuff.castShadow = true;
    legPivot.add(cuff);

    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -0.65, 0.055);
    legPivot.add(shoeGroup);

    const sole = new THREE.Mesh(
      new RoundedBoxGeometry(0.222, 0.058, 0.34, 2, 0.018),
      soleWhiteMat
    );
    sole.position.set(0, 0.029, 0);
    sole.castShadow = true;
    sole.receiveShadow = true;
    shoeGroup.add(sole);

    const upper = new THREE.Mesh(
      new RoundedBoxGeometry(0.205, 0.115, 0.275, 3, 0.032),
      shoeRedMat
    );
    upper.position.set(0, 0.102, -0.02);
    upper.castShadow = true;
    shoeGroup.add(upper);

    const toeCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.102, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      soleWhiteMat
    );
    toeCap.scale.set(1.0, 0.72, 1.05);
    toeCap.position.set(0, 0.056, 0.075);
    toeCap.castShadow = true;
    shoeGroup.add(toeCap);

    for (let li = 0; li < 3; li++) {
      const lz = 0.005 + li * 0.036;
      const ly = 0.145 - li * 0.014;
      for (const tilt of [-0.42, 0.42]) {
        const lace = new THREE.Mesh(
          new THREE.BoxGeometry(0.118, 0.014, 0.016),
          soleWhiteMat
        );
        lace.position.set(0, ly, lz);
        lace.rotation.y = tilt;
        shoeGroup.add(lace);
      }
    }
  }

  // --- HIPS, WAISTBAND & STRIPED SWEATER TORSO ---
  const hips = new THREE.Mesh(
    new RoundedBoxGeometry(0.54, 0.21, 0.34, 3, 0.06),
    denimMat
  );
  hips.position.set(0, 0.695, 0);
  hips.castShadow = true;
  hips.receiveShadow = true;
  root.add(hips);

  const waistband = new THREE.Mesh(
    new RoundedBoxGeometry(0.562, 0.075, 0.358, 2, 0.02),
    denimMat
  );
  waistband.position.set(0, 0.79, 0);
  waistband.castShadow = true;
  root.add(waistband);

  const torso = new THREE.Mesh(
    new RoundedBoxGeometry(0.545, 0.49, 0.33, 3, 0.08),
    sweaterMat
  );
  torso.position.set(0, 1.035, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  root.add(torso);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.042, 12, 24),
    redKnitMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.27, 0);
  collar.castShadow = true;
  root.add(collar);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.122, 0.15, 16),
    skinMat
  );
  neck.position.set(0, 1.32, 0);
  neck.castShadow = true;
  root.add(neck);

  const chinShadow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.142, 0.125, 0.032, 16),
    shadeMat
  );
  chinShadow.position.set(0, 1.30, 0.02);
  root.add(chinShadow);

  // --- DENIM OVERALLS BIB, POCKET, STRAPS & RED BUTTONS ---
  const frontBib = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.295, 0.052, 2, 0.015),
    denimMat
  );
  frontBib.position.set(0, 0.96, 0.165);
  frontBib.castShadow = true;
  root.add(frontBib);

  const bibPocket = new THREE.Mesh(
    new RoundedBoxGeometry(0.19, 0.145, 0.028, 2, 0.01),
    denimMat
  );
  bibPocket.position.set(0, 0.945, 0.194);
  root.add(bibPocket);

  const backBib = new THREE.Mesh(
    new RoundedBoxGeometry(0.31, 0.275, 0.048, 2, 0.014),
    denimMat
  );
  backBib.position.set(0, 0.955, -0.164);
  backBib.castShadow = true;
  root.add(backBib);

  for (const side of [-1, 1]) {
    const strapFront = new THREE.Mesh(
      new RoundedBoxGeometry(0.072, 0.25, 0.038, 2, 0.008),
      denimMat
    );
    strapFront.position.set(side * 0.132, 1.17, 0.162);
    strapFront.rotation.x = -0.14;
    strapFront.castShadow = true;
    root.add(strapFront);

    const strapTop = new THREE.Mesh(
      new RoundedBoxGeometry(0.074, 0.042, 0.31, 2, 0.01),
      denimMat
    );
    strapTop.position.set(side * 0.132, 1.288, 0.0);
    strapTop.castShadow = true;
    root.add(strapTop);

    const strapBack = new THREE.Mesh(
      new RoundedBoxGeometry(0.072, 0.26, 0.038, 2, 0.008),
      denimMat
    );
    strapBack.position.set(side * 0.132, 1.16, -0.16);
    strapBack.rotation.x = 0.14;
    strapBack.castShadow = true;
    root.add(strapBack);

    const btnGroup = new THREE.Group();
    btnGroup.position.set(side * 0.125, 1.072, 0.198);
    const btnDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.016, 16),
      buttonRedMat
    );
    btnDisc.rotation.x = Math.PI / 2;
    btnGroup.add(btnDisc);
    for (const [hx, hy] of [[-0.009, -0.009], [0.009, -0.009], [-0.009, 0.009], [0.009, 0.009]]) {
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0045, 6), shadeMat);
      hole.position.set(hx, hy, 0.009);
      btnGroup.add(hole);
    }
    root.add(btnGroup);
  }

  // --- ARMPIT SHADING & ARMS WITH REALISTIC COLD STEEL KNIFE ---
  const armpitShadeGeo = new THREE.SphereGeometry(0.088, 12, 10);
  for (const side of [-1, 1]) {
    const pit = new THREE.Mesh(armpitShadeGeo, shadeMat);
    pit.position.set(side * 0.26, 1.16, 0);
    pit.scale.set(0.85, 1.1, 1.0);
    root.add(pit);
  }

  function buildArm(side, withKnife = false) {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.305, 1.185, 0);
    root.add(armPivot);

    const shoulder = new THREE.Mesh(
      new THREE.SphereGeometry(0.098, 16, 12),
      sweaterMat
    );
    shoulder.castShadow = true;
    armPivot.add(shoulder);

    const upperSleeve = new THREE.Mesh(
      new RoundedBoxGeometry(0.158, 0.255, 0.162, 3, 0.048),
      sweaterMat
    );
    upperSleeve.position.set(side * 0.025, -0.115, 0);
    upperSleeve.castShadow = true;
    armPivot.add(upperSleeve);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(side * 0.032, -0.245, 0);
    armPivot.add(elbowPivot);

    const forearmSleeve = new THREE.Mesh(
      new RoundedBoxGeometry(0.145, 0.215, 0.148, 3, 0.045),
      sweaterMat
    );
    forearmSleeve.position.set(0, -0.105, 0);
    forearmSleeve.castShadow = true;
    elbowPivot.add(forearmSleeve);

    const cuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.068, 0.05, 14),
      redKnitMat
    );
    cuff.position.set(0, -0.215, 0);
    elbowPivot.add(cuff);

    const hand = new THREE.Mesh(
      new RoundedBoxGeometry(0.118, 0.122, 0.098, 3, 0.032),
      skinMat
    );
    hand.position.set(0, -0.285, 0.008);
    hand.castShadow = true;
    elbowPivot.add(hand);

    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.022, 0.048, 4, 8),
      skinMat
    );
    thumb.position.set(-side * 0.062, -0.272, 0.038);
    thumb.rotation.z = side * 0.55;
    elbowPivot.add(thumb);

    if (withKnife) {
      const knife = new THREE.Group();
      knife.name = 'chucky_steel_knife';
      knife.position.set(0.015, -0.305, 0.045);
      knife.rotation.set(Math.PI * 0.44, 0.08, -0.06);

      const grip = new THREE.Mesh(
        new RoundedBoxGeometry(0.040, 0.14, 0.050, 2, 0.01),
        knifeGripMat
      );
      grip.position.set(0, 0.02, 0);
      knife.add(grip);

      const guard = new THREE.Mesh(
        new RoundedBoxGeometry(0.046, 0.018, 0.086, 2, 0.005),
        knifeGuardMat
      );
      guard.position.set(0, 0.098, 0.005);
      knife.add(guard);

      // Sharp butcher-style cold steel blade
      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(-0.030, 0);
      bladeShape.lineTo(0.038, 0);
      bladeShape.quadraticCurveTo(0.034, 0.21, 0.0, 0.295);
      bladeShape.quadraticCurveTo(-0.028, 0.20, -0.030, 0);
      bladeShape.closePath();
      const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.011,
        bevelEnabled: true,
        bevelThickness: 0.003,
        bevelSize: 0.002,
        bevelSegments: 2,
      });
      bladeGeo.center();
      const blade = new THREE.Mesh(bladeGeo, knifeSteelMat);
      blade.rotation.y = Math.PI / 2;
      blade.position.set(0, 0.25, 0.004);
      blade.castShadow = true;
      knife.add(blade);

      elbowPivot.add(knife);
    }

    return { armPivot, elbowPivot };
  }

  const rightArm = buildArm(-1, true);
  const leftArm = buildArm(1, false);
  const rightArmPivot = rightArm.armPivot;
  const rightElbowPivot = rightArm.elbowPivot;
  const leftArmPivot = leftArm.armPivot;
  const leftElbowPivot = leftArm.elbowPivot;

  // --- HEAD (r = 0.345 at y = 1.505) ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.505, 0);
  root.add(headGroup);

  const headMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.345, 32, 24),
    faceMat
  );
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.scale.set(1.0, 1.04, 0.96);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Subtle sculpted nose tip
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.044, 14, 12),
    skinMat
  );
  nose.scale.set(1.05, 0.85, 1.15);
  nose.position.set(0, -0.025, 0.335);
  headGroup.add(nose);

  // Ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 12, 10),
      skinMat
    );
    ear.scale.set(0.42, 1.08, 0.88);
    ear.position.set(side * 0.335, -0.015, -0.025);
    ear.castShadow = true;
    headGroup.add(ear);
  }

  // Deep copper hair cap hugging cranium
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.365, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairDeepMat
  );
  hairCap.scale.set(1.03, 1.05, 1.03);
  hairCap.position.set(0, 0.042, -0.032);
  hairCap.rotation.x = -0.28;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  const backHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.348, 20, 16),
    hairDeepMat
  );
  backHair.scale.set(1.06, 0.98, 0.76);
  backHair.position.set(0, -0.01, -0.17);
  backHair.castShadow = true;
  headGroup.add(backHair);

  // Wild, dense asymmetric copper hair locks (double density: 44+ layered locks + forehead wisps!)
  const rngHair = createSeededRng(5099);
  const hairMats = [hairDeepMat, hairCopperMat, hairTipMat];
  const addLock = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    headGroup.add(m);
  };

  // Front layered bangs cleanly parted to sides so zero polygons overlap center forehead in close-ups
  const bangConfigs = [
    [-0.265, 0.238, 0.235, 0.19, 0.125, -0.06, 0.30, -0.44],
    [-0.20, 0.272, 0.268, 0.21, 0.115, -0.10, 0.22, -0.34],
    [-0.132, 0.296, 0.292, 0.195, 0.105, -0.14, 0.12, -0.24],
    [-0.072, 0.308, 0.298, 0.185, 0.082, -0.16, 0.06, -0.16], // parted left of glabella
    [0.072, 0.308, 0.298, 0.185, 0.082, -0.16, -0.06, 0.16],  // parted right of forehead scar
    [0.134, 0.296, 0.292, 0.195, 0.105, -0.14, -0.12, 0.24],
    [0.202, 0.272, 0.268, 0.21, 0.115, -0.10, -0.22, 0.34],
    [0.265, 0.238, 0.235, 0.19, 0.125, -0.06, -0.30, 0.44],
    // Secondary upper layer swept cleanly back/aside behind front bangs
    [-0.105, 0.335, 0.258, 0.18, 0.092, -0.24, 0.14, -0.26],
    [0.105, 0.335, 0.258, 0.18, 0.092, -0.24, -0.14, 0.26],
  ];
  bangConfigs.forEach(([x, y, z, len, w, rx, ry, rz], idx) => {
    const g = createHairLockGeo(w, len, 0.048, (idx - 4.5) * 0.012, 0.044 + rngHair() * 0.016);
    const mat = idx === 3 || idx === 4 ? hairTipMat : hairMats[(idx + 1) % 3];
    addLock(g, mat, x, y, z, rx, ry, rz);
  });

  // Two clean thin wisps flanking brow/temple without crossing center forehead
  addLock(createHairLockGeo(0.038, 0.16, 0.022, -0.025, 0.034), hairCopperMat, -0.092, 0.265, 0.314, -0.14, 0.08, -0.22);
  addLock(createHairLockGeo(0.038, 0.155, 0.022, 0.025, 0.034), hairTipMat, 0.112, 0.262, 0.308, -0.14, -0.10, 0.22);

  // Side wild curtains framing both cheeks (double layer!)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const zOff = 0.20 - i * 0.075;
      const g = createHairLockGeo(
        0.105 + (i % 2) * 0.02,
        0.34 + rngHair() * 0.11,
        0.064,
        side * (0.048 + rngHair() * 0.035),
        0.028 + (rngHair() - 0.5) * 0.03
      );
      addLock(
        g,
        hairMats[(i + (side > 0 ? 1 : 0)) % 3],
        side * (0.312 - i * 0.012 + (i % 2) * 0.018),
        0.21 - i * 0.018 + (rngHair() - 0.5) * 0.03,
        zOff,
        0.04 + (rngHair() - 0.5) * 0.1,
        side * (0.42 + i * 0.22),
        side * (0.14 + rngHair() * 0.12)
      );
    }
    // Flicked cheek tips
    const tipGeo = createHairLockGeo(0.092, 0.22, 0.054, side * 0.088, 0.046);
    addLock(tipGeo, hairTipMat, side * 0.335, -0.05, 0.075, 0.12, side * 0.38, side * 0.34);
    const tipGeo2 = createHairLockGeo(0.082, 0.20, 0.048, side * 0.078, -0.02);
    addLock(tipGeo2, hairCopperMat, side * 0.342, -0.01, -0.06, 0.08, side * 0.6, side * 0.28);
  }

  // Crown messy swept-back layers (12 locks)
  for (let i = 0; i < 12; i++) {
    const tx = (i - 5.5) * 0.064;
    const g = createHairLockGeo(
      0.098 + rngHair() * 0.025,
      0.27 + rngHair() * 0.08,
      0.064,
      tx * 0.28 + (rngHair() - 0.5) * 0.04,
      -0.065
    );
    addLock(
      g,
      hairMats[(i + 1) % 3],
      tx,
      0.375 - Math.abs(tx) * 0.20,
      0.05 + (i % 2) * 0.05,
      1.26 + (rngHair() - 0.5) * 0.18,
      tx * 0.26,
      (rngHair() - 0.5) * 0.16
    );
  }

  // Back dense nape locks (14 locks)
  for (let i = 0; i < 14; i++) {
    const ang = ((i / 13) - 0.5) * 2.05;
    const g = createHairLockGeo(
      0.118,
      0.38 + rngHair() * 0.08,
      0.068,
      Math.sin(ang) * 0.055,
      -0.055
    );
    addLock(
      g,
      hairMats[i % 3],
      Math.sin(ang) * 0.32,
      0.17 - (i % 2) * 0.04,
      -Math.cos(ang) * 0.305,
      0.14 + rngHair() * 0.08,
      ang,
      Math.sin(ang) * 0.16
    );
  }

  // --- PREDATORY BLUE 3D EYES ("KUBRICK STARE"), LOW LIDS & FIERCE 3D V-BROWS ---
  const lids = [];
  const eyes = [];
  for (const side of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * 0.104, 0.022, 0.282);
    headGroup.add(eyeGroup);

    // Enlarged menacing sclera (r = 0.078)
    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.078, 22, 18),
      scleraMat
    );
    sclera.scale.set(1.0, 0.94, 0.68);
    eyeGroup.add(sclera);

    // Intense blue iris (r = 0.048) shifted slightly lower so top lid cleanly cuts upper 25%
    const iris = new THREE.Mesh(
      new THREE.CircleGeometry(0.048, 22),
      irisMat
    );
    iris.position.set(0, -0.006, 0.0545);
    eyeGroup.add(iris);

    // Pinpoint dark predator pupil (r = 0.019)
    const pupil = new THREE.Mesh(
      new THREE.CircleGeometry(0.019, 16),
      pupilMat
    );
    pupil.position.set(0, -0.006, 0.0565);
    eyeGroup.add(pupil);

    // Subtle cool catchlights just beneath lid shadow
    const glint = new THREE.Mesh(
      new THREE.CircleGeometry(0.0072, 10),
      glintMat
    );
    glint.position.set(-0.015, 0.005, 0.0585);
    eyeGroup.add(glint);

    // Animated upper eyelid shell covering upper 25% at all times (ZERO white above iris!)
    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.084, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      lidSkinMat
    );
    lid.scale.set(1.06, 0.98, 0.74);
    lid.position.set(0, 0.020, 0.0);
    lid.rotation.x = 0.40;
    eyeGroup.add(lid);

    lids.push(lid);
    eyes.push(eyeGroup);
  }

  // Thick 3D eyebrows dropped low directly against upper eye edge in aggressive V (±0.48)
  const browGeo = new RoundedBoxGeometry(0.165, 0.040, 0.042, 2, 0.012);
  const browL = new THREE.Mesh(browGeo, browMat);
  browL.position.set(-0.106, 0.068, 0.312);
  browL.rotation.set(0.14, 0.24, -0.48);
  headGroup.add(browL);

  const browR = new THREE.Mesh(browGeo, browMat);
  browR.position.set(0.106, 0.068, 0.312);
  browR.rotation.set(0.14, -0.24, 0.48);
  headGroup.add(browR);

  // Deterministic procedural animation update
  const update = (t = 0, idleAmp = 0.4, lookAtMix = 0.85, openMix = 0.55, punchAmount = 0, stepForward = 0, crouchCrawl = false) => {
    const breath = Math.sin(t * 2.4) * 0.012 * idleAmp;
    const stride = stepForward > 0.001 ? Math.sin(t * 11.5) * 0.48 * Math.min(1, stepForward * 1.4) : 0;

    // Slight chin-down Kubrick stare head tilt toward camera
    headGroup.rotation.x = THREE.MathUtils.lerp(0.08, 0.20, lookAtMix) + breath * 1.2;
    headGroup.rotation.y = Math.sin(t * 1.3) * 0.07 * (1 - lookAtMix * 0.55);
    headGroup.rotation.z = Math.sin(t * 1.7) * 0.045 * lookAtMix;

    // Predatory lids ALWAYS cover top 25% of eye (no wide cartoon eyes ever!)
    const blinkCycle = (t * 0.28) % 1;
    const blinkAmt = blinkCycle > 0.965 ? Math.sin(((blinkCycle - 0.965) / 0.035) * Math.PI) : 0;
    const lidY = THREE.MathUtils.lerp(0.018, 0.028, openMix);
    const lidRotX = THREE.MathUtils.lerp(0.44, 0.24, openMix);
    for (const lid of lids) {
      lid.position.y = lidY;
      lid.rotation.x = THREE.MathUtils.lerp(lidRotX, 0.92, blinkAmt);
    }

    // Fierce low V-brows locked to upper eye rim
    browL.position.y = 0.068 + (1 - openMix) * 0.004;
    browR.position.y = 0.068 + (1 - openMix) * 0.004;
    browL.rotation.z = -0.48 - (1 - openMix) * 0.05;
    browR.rotation.z = 0.48 + (1 - openMix) * 0.05;

    // Controlled luminous piercing blue iris (never blown out white)
    irisMat.emissiveIntensity = 0.45 + openMix * 0.65;

    if (crouchCrawl) {
      // Hunched stalking crawl pose for under-bed gap
      headGroup.rotation.x = -0.26 + Math.sin(t * 1.8) * 0.03;
      rightArmPivot.rotation.x = -0.98 + Math.sin(t * 2.4) * 0.04;
      rightArmPivot.rotation.z = -0.26;
      rightElbowPivot.rotation.x = -0.68;
      leftArmPivot.rotation.x = -0.92 - Math.sin(t * 2.4) * 0.04;
      leftArmPivot.rotation.z = 0.26;
      leftElbowPivot.rotation.x = -0.68;
      if (legPivots.length === 2) {
        legPivots[0].rotation.x = -0.82;
        legPivots[1].rotation.x = 0.56;
      }
      torso.position.y = 1.035 + breath * 0.4;
      return;
    }

    // Right arm (knife arm)
    rightArmPivot.rotation.x = -0.20 - punchAmount * 1.18 + stride * 0.65 + breath * 1.8;
    rightArmPivot.rotation.z = -0.14 - punchAmount * 0.18;
    rightElbowPivot.rotation.x = -0.48 - punchAmount * 0.34 + Math.sin(t * 2.1) * 0.05;

    // Left arm counter-balance
    leftArmPivot.rotation.x = -0.14 + punchAmount * 0.44 - stride * 0.65 - breath * 1.5;
    leftArmPivot.rotation.z = 0.14 + punchAmount * 0.12;
    leftElbowPivot.rotation.x = -0.35 + Math.cos(t * 1.9) * 0.05;

    if (legPivots.length === 2) {
      legPivots[0].rotation.x = stride + punchAmount * 0.32;
      legPivots[1].rotation.x = -stride - punchAmount * 0.28;
    }

    torso.position.y = 1.035 + breath * 0.5;
  };

  return {
    group: root,
    headGroup,
    rightArmPivot,
    rightElbowPivot,
    leftArmPivot,
    leftElbowPivot,
    legPivots,
    lids,
    eyes,
    browL,
    browR,
    update,
  };
}

/**
 * FilmEngine-compatible 3D actor wrapper for Chucky (scale 0.48 => ~0.90m vs ~1.62m hero human).
 */
export class ChuckyActor3D {
  constructor(id = 'chucky', config = {}) {
    this.id = id;
    this.config = config;
    this.isStickCharacter = false;
    this.H = 0.36;

    this.group = new THREE.Group();
    this.group.name = `char_${id}`;

    this.billboard = new THREE.Group();
    this.group.add(this.billboard);

    this.bodyGroup = new THREE.Group();
    this.billboard.add(this.bodyGroup);

    this.chuckyHandle = buildChucky();
    this.chuckyHandle.group.scale.setScalar(config.scale ?? 0.48);
    this.bodyGroup.add(this.chuckyHandle.group);

    this.faceMesh = { visible: true };

    // Soft radial contact shadow flush on y = 0.012
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    const sgrad = sctx.createRadialGradient(64, 64, 8, 64, 64, 58);
    sgrad.addColorStop(0, 'rgba(0,0,0,0.68)');
    sgrad.addColorStop(1, 'rgba(0,0,0,0.0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);

    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.72, 0.56),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.y = 0.012;
    this.group.add(this.contactShadow);
  }

  update({
    frameIndex = 0,
    fps = 60,
    pose = 'stand',
    cycle = null,
    facing = 1,
    yaw = null,
  } = {}) {
    const t = frameIndex / Math.max(1, fps);

    if (yaw != null) {
      this.billboard.rotation.y = yaw;
    } else if (pose === 'stare' || pose === 'lunge-camera') {
      this.billboard.rotation.y = 0;
    } else if (cycle === 'scurry' || cycle === 'panic-run') {
      this.billboard.rotation.y = facing >= 0 ? 1.25 : -1.25;
    } else {
      this.billboard.rotation.y = facing >= 0 ? 0.28 : -0.28;
    }

    const chGroup = this.chuckyHandle.group;
    chGroup.position.set(0, 0, 0);
    chGroup.rotation.set(0, 0, 0);

    let lookAtMix = 0.85;
    let openMix = 0.45;
    let punchAmount = 0;
    let stepForward = cycle ? ((t * (cycle === 'panic-run' || cycle === 'scurry' ? 1.85 : 1.15)) % 1.0) : 0;

    let crouchCrawl = false;
    if (pose === 'crouch-crawl') {
      // Crouched low stalking crawl underneath the bed (head well below 0.48m bed rail!)
      chGroup.scale.setScalar((this.config.scale ?? 0.48) * 0.72);
      chGroup.position.y = -0.22;
      chGroup.rotation.x = 0.32;
      lookAtMix = 1.0;
      openMix = 0.80;
      crouchCrawl = true;
    } else if (pose === 'under-bed') {
      chGroup.scale.setScalar((this.config.scale ?? 0.48) * 0.56);
      chGroup.position.y = -0.02;
      chGroup.rotation.x = 0.28;
      lookAtMix = 1.0;
      openMix = 0.78;
      punchAmount = 0.24;
    } else {
      chGroup.scale.setScalar(this.config.scale ?? 0.48);
    }

    if (pose === 'sneak') {
      chGroup.position.y = -0.10;
      chGroup.rotation.x = 0.22;
      lookAtMix = 1.0;
      openMix = 0.65;
    } else if (pose === 'lunge' || pose === 'lunge-camera') {
      punchAmount = 0.96;
      stepForward = 0.48;
      lookAtMix = 1.0;
      openMix = 0.88;
      chGroup.position.y = 0;
      chGroup.rotation.x = 0.14;
    } else if (pose === 'knife-raise' || pose === 'stare') {
      stepForward = 0.52;
      lookAtMix = 1.0;
      openMix = 0.80;
      punchAmount = pose === 'knife-raise' ? 0.34 : 0;
    } else if (pose === 'trapped') {
      chGroup.position.x = Math.sin(t * 28) * 0.025;
      chGroup.rotation.z = Math.cos(t * 24) * 0.06;
      openMix = 0.9;
      lookAtMix = 0.95;
      punchAmount = 0.35;
    }

    this.chuckyHandle.update(t, 0.4, lookAtMix, openMix, punchAmount, stepForward, crouchCrawl);
  }
}
