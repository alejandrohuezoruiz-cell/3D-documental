import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mulberry32 } from '../timeline.js';

const _setTexCache = new Map();

/**
 * Procedural dark aged hardwood floorboards with matching bumpMap and roughnessMap (0.45..0.78)
 * so real SpotLight and red alarm reflections rake naturally across worn planks.
 */
function createAgedWoodFloorTextures(seed = 7101, repeatX = 3, repeatY = 3) {
  const key = `woodFloor_${seed}_${repeatX}_${repeatY}`;
  if (_setTexCache.has(key)) return _setTexCache.get(key);

  const size = 512;
  const albedoC = document.createElement('canvas');
  albedoC.width = size;
  albedoC.height = size;
  const ctx = albedoC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bctx = bumpC.getContext('2d');

  const roughC = document.createElement('canvas');
  roughC.width = size;
  roughC.height = size;
  const rctx = roughC.getContext('2d');

  const rng = mulberry32(seed);
  ctx.fillStyle = '#291b13';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#a0a0a0'; // ~0.63 base
  rctx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;

  for (let p = 0; p < plankCount; p++) {
    const y0 = p * plankH;
    const toneShift = (rng() - 0.5) * 14;
    const r = Math.max(18, Math.min(72, 41 + toneShift));
    const g = Math.max(12, Math.min(54, 27 + toneShift * 0.7));
    const b = Math.max(8, Math.min(40, 19 + toneShift * 0.5));
    ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
    ctx.fillRect(0, y0, size, plankH);

    // Varying plank sheen (roughness 0.45..0.78 => 115..199 grayscale)
    const roughVal = Math.round(115 + rng() * 84);
    rctx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
    rctx.fillRect(0, y0, size, plankH);

    // Longitudinal wood grain streaks
    for (let s = 0; s < 38; s++) {
      const gy = y0 + rng() * plankH;
      const dark = rng() > 0.35;
      ctx.fillStyle = dark
        ? `rgba(12,7,5,${(0.14 + rng() * 0.25).toFixed(2)})`
        : `rgba(88,58,38,${(0.08 + rng() * 0.14).toFixed(2)})`;
      ctx.fillRect(0, gy, size, 1 + rng() * 2.2);

      bctx.fillStyle = dark ? 'rgba(60,60,60,0.45)' : 'rgba(170,170,170,0.35)';
      bctx.fillRect(0, gy, size, 1.2);
    }

    // Subtle knot
    if (rng() > 0.45) {
      const kx = rng() * size;
      const ky = y0 + plankH * (0.28 + rng() * 0.44);
      const kg = ctx.createRadialGradient(kx, ky, 1, kx, ky, 12);
      kg.addColorStop(0, 'rgba(10,6,4,0.65)');
      kg.addColorStop(1, 'rgba(10,6,4,0.0)');
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.ellipse(kx, ky, 16, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Staggered vertical plank butt seam
    const seamX = ((p * 197 + 80) % (size - 64)) + 32;
    ctx.fillStyle = '#0e0906';
    ctx.fillRect(seamX, y0, 3, plankH);
    bctx.fillStyle = '#202020';
    bctx.fillRect(seamX, y0, 3, plankH);
    rctx.fillStyle = '#dcdcdc';
    rctx.fillRect(seamX, y0, 3, plankH);

    // Horizontal plank gap
    ctx.fillStyle = '#0c0705';
    ctx.fillRect(0, y0, size, 2.5);
    bctx.fillStyle = '#181818';
    bctx.fillRect(0, y0, size, 2.5);
    rctx.fillStyle = '#e0e0e0';
    rctx.fillRect(0, y0, size, 2.5);
  }

  // Fine scuff marks & dust patches for specular breakup
  for (let i = 0; i < 420; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const isScuff = rng() > 0.5;
    rctx.fillStyle = isScuff ? 'rgba(95,95,95,0.22)' : 'rgba(215,215,215,0.20)';
    rctx.fillRect(px, py, 3 + rng() * 14, 1.5);
  }

  const wrap = (tex, isColor) => {
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    return tex;
  };

  const set = {
    map: wrap(new THREE.CanvasTexture(albedoC), true),
    bumpMap: wrap(new THREE.CanvasTexture(bumpC), false),
    roughnessMap: wrap(new THREE.CanvasTexture(roughC), false),
  };
  _setTexCache.set(key, set);
  return set;
}

/**
 * Desaturated dark haunted wallpaper (#161b26) with subtle faded stripes, damp stains, and bump map.
 */
function createHauntedWallpaperTextures(seed = 7202, repeatX = 2, repeatY = 1) {
  const key = `wallpaper_${seed}_${repeatX}_${repeatY}`;
  if (_setTexCache.has(key)) return _setTexCache.get(key);

  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d');

  const rng = mulberry32(seed);
  ctx.fillStyle = '#161b26';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle vertical faded damask stripes
  for (let x = 0; x < size; x += 32) {
    ctx.fillStyle = 'rgba(34,42,60,0.48)';
    ctx.fillRect(x, 0, 12, size);
    ctx.fillStyle = 'rgba(10,12,18,0.28)';
    ctx.fillRect(x + 16, 0, 4, size);

    bctx.fillStyle = 'rgba(148,148,148,0.35)';
    bctx.fillRect(x, 0, 12, size);
  }

  // Damp mildew stains near ceiling & floor
  const topG = ctx.createLinearGradient(0, 0, 0, size * 0.28);
  topG.addColorStop(0, 'rgba(6,8,12,0.72)');
  topG.addColorStop(1, 'rgba(6,8,12,0.0)');
  ctx.fillStyle = topG;
  ctx.fillRect(0, 0, size, size * 0.28);

  const botG = ctx.createLinearGradient(0, size * 0.68, 0, size);
  botG.addColorStop(0, 'rgba(6,8,12,0.0)');
  botG.addColorStop(1, 'rgba(8,6,8,0.78)');
  ctx.fillStyle = botG;
  ctx.fillRect(0, size * 0.68, size, size * 0.32);

  for (let i = 0; i < 24; i++) {
    const sx = rng() * size;
    const sy = rng() * size;
    const sr = 28 + rng() * 68;
    const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, sr);
    sg.addColorStop(0, 'rgba(8,10,14,0.38)');
    sg.addColorStop(1, 'rgba(8,10,14,0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  const wrap = (tex, isColor) => {
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    return tex;
  };

  const set = {
    map: wrap(new THREE.CanvasTexture(c), true),
    bumpMap: wrap(new THREE.CanvasTexture(bc), false),
  };
  _setTexCache.set(key, set);
  return set;
}

/**
 * Dark grained furniture wood with bump map for bed frame, closet, trunk, doors, and wainscot.
 */
function createDarkFurnitureWoodTextures(seed = 7204, baseHex = '#23160f') {
  const key = `furnWood_${seed}_${baseHex}`;
  if (_setTexCache.has(key)) return _setTexCache.get(key);

  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d');

  const rng = mulberry32(seed);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const dark = rng() > 0.4;
    ctx.fillStyle = dark ? 'rgba(6,4,3,0.28)' : 'rgba(78,50,34,0.12)';
    ctx.fillRect(0, y, size, 1.5);
    bctx.fillStyle = dark ? 'rgba(55,55,55,0.45)' : 'rgba(170,170,170,0.35)';
    bctx.fillRect(0, y, size, 1.5);
  }

  const wrap = (tex, isColor) => {
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  };
  const set = {
    map: wrap(new THREE.CanvasTexture(c), true),
    bumpMap: wrap(new THREE.CanvasTexture(bc), false),
  };
  _setTexCache.set(key, set);
  return set;
}

/**
 * Thick dark plaid/burgundy blanket texture (#3b1d26).
 */
function createBlanketTexture() {
  if (_setTexCache.has('blanket')) return _setTexCache.get('blanket');
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const rng = mulberry32(7218);

  ctx.fillStyle = '#3b1d26';
  ctx.fillRect(0, 0, size, size);

  // Subtle dark woven plaid checks
  ctx.fillStyle = 'rgba(18,8,12,0.55)';
  for (let i = 0; i < size; i += 48) {
    ctx.fillRect(i, 0, 14, size);
    ctx.fillRect(0, i, size, 14);
  }
  ctx.fillStyle = 'rgba(112,56,64,0.32)';
  for (let i = 24; i < size; i += 48) {
    ctx.fillRect(i, 0, 3, size);
    ctx.fillRect(0, i, size, 3);
  }
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,235,230,0.04)' : 'rgba(0,0,0,0.14)';
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  _setTexCache.set('blanket', tex);
  return tex;
}

/**
 * Realistic dark night moon sky (#040712) with cold moon halo & faint wisps (ZERO cartoon clouds!).
 */
function createNightMoonSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#02040a');
  g.addColorStop(0.55, '#040712');
  g.addColorStop(1, '#0d182e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const rng = mulberry32(6611);
  for (let i = 0; i < 72; i++) {
    const sx = rng() * 512;
    const sy = rng() * 340;
    const sr = 0.6 + rng() * 1.4;
    ctx.fillStyle = `rgba(210, 224, 250, ${(0.22 + rng() * 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Realistic cold lunar disc & atmospheric haze
  const mx = 186;
  const my = 152;
  const halo = ctx.createRadialGradient(mx, my, 24, mx, my, 175);
  halo.addColorStop(0, 'rgba(205, 222, 255, 0.45)');
  halo.addColorStop(0.35, 'rgba(84, 118, 186, 0.22)');
  halo.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, 175, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d4e0f2';
  ctx.beginPath();
  ctx.arc(mx, my, 38, 0, Math.PI * 2);
  ctx.fill();

  // Subtle lunar maria craters
  ctx.fillStyle = 'rgba(110, 128, 158, 0.36)';
  ctx.beginPath();
  ctx.arc(mx - 10, my - 6, 9, 0, Math.PI * 2);
  ctx.arc(mx + 12, my + 8, 11, 0, Math.PI * 2);
  ctx.arc(mx + 10, my - 12, 6, 0, Math.PI * 2);
  ctx.fill();

  // Faint moody stratus haze bands (NOT puffy cartoon clouds)
  for (let i = 0; i < 6; i++) {
    const wy = 190 + i * 48;
    const wg = ctx.createLinearGradient(0, wy - 24, 0, wy + 24);
    wg.addColorStop(0, 'rgba(8,14,28,0)');
    wg.addColorStop(0.5, `rgba(22,36,64,${(0.18 + rng() * 0.2).toFixed(2)})`);
    wg.addColorStop(1, 'rgba(8,14,28,0)');
    ctx.fillStyle = wg;
    ctx.fillRect(0, wy - 24, 512, 48);
  }

  // Dark silhouette treeline along window bottom
  ctx.fillStyle = '#03050a';
  ctx.fillRect(0, 456, 512, 56);
  for (let x = 0; x < 512; x += 28) {
    const th = 22 + rng() * 44;
    ctx.beginPath();
    ctx.moveTo(x - 18, 458);
    ctx.lineTo(x + 6, 458 - th);
    ctx.lineTo(x + 28, 458);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Warm golden dawn sunrise sky for s22-s24 relief contrast.
 */
function createDawnSunriseSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#3a68ad');
  g.addColorStop(0.36, '#c9784d');
  g.addColorStop(0.72, '#f4b868');
  g.addColorStop(1, '#ffefb8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const sx = 285;
  const sy = 355;
  const halo = ctx.createRadialGradient(sx, sy, 28, sx, sy, 230);
  halo.addColorStop(0, 'rgba(255, 252, 224, 0.98)');
  halo.addColorStop(0.32, 'rgba(255, 206, 114, 0.62)');
  halo.addColorStop(1, 'rgba(244, 184, 104, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sx, sy, 230, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff9d6';
  ctx.beginPath();
  ctx.arc(sx, sy, 58, 0, Math.PI * 2);
  ctx.fill();

  // Warm atmospheric horizon haze
  const haze = ctx.createLinearGradient(0, 320, 0, 480);
  haze.addColorStop(0, 'rgba(255,220,175,0)');
  haze.addColorStop(1, 'rgba(255,228,180,0.45)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 320, 512, 160);

  // Distant treeline silhouette
  ctx.fillStyle = '#40291e';
  ctx.fillRect(0, 456, 512, 56);
  const rng = mulberry32(6699);
  for (let x = 0; x < 512; x += 26) {
    const th = 16 + rng() * 34;
    ctx.beginPath();
    ctx.moveTo(x - 16, 458);
    ctx.lineTo(x + 4, 458 - th);
    ctx.lineTo(x + 26, 458);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createClockFaceTexture(timeText, digitColor, borderColor = '#2a3346') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 248, 120);

  ctx.fillStyle = digitColor;
  ctx.shadowColor = digitColor;
  ctx.shadowBlur = 16;
  ctx.font = '800 72px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(timeText, 128, 66);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrookedPaintingTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 320);
  g.addColorStop(0, '#121824');
  g.addColorStop(1, '#090b10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 320);

  ctx.fillStyle = '#9aa3b2';
  ctx.beginPath();
  ctx.arc(178, 86, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#191e28';
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.quadraticCurveTo(85, 165, 165, 228);
  ctx.quadraticCurveTo(215, 188, 256, 232);
  ctx.lineTo(256, 320);
  ctx.lineTo(0, 320);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowSilhouetteTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 118);
  g.addColorStop(0, 'rgba(2, 3, 6, 0.85)');
  g.addColorStop(0.55, 'rgba(2, 3, 6, 0.48)');
  g.addColorStop(1, 'rgba(2, 3, 6, 0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(128, 128, 112, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(c);
}

/**
 * Dark PBR haunted horror house (`chuckyHouseWorld`):
 * - ZONA A (x = -14, width x=-16.2..-11.8): Dark hallway, front door + chain at [-14.0, 0, -4.45],
 *   wall switch with red LED at [-11.88, 1.28, 0.2], worn runner rug, crooked painting.
 * - ZONA B (x = 0, room 8.0m x 7.6m): Dark hardwood floorboards, desaturated wallpaper #161b26,
 *   elevated bed (gap y=0..0.48) on left at (-2.6, 0, -1.7), nightstand + digital clock (-0.95, 0, -3.1),
 *   night/dawn window (+0.6, 2.45, -3.72), ajar closet (+2.75, 0, -2.45), heavy trunk (+1.45, 0, +0.55),
 *   and 100% open central floor (x: -1.1..+0.9, z: +0.1..+2.3) for collision-free combat & blocking.
 */
export function buildChuckyHouseWorld() {
  const group = new THREE.Group();
  group.name = 'set_chuckyHouseWorld';

  const ENV_INT = 0.28;

  const hallFloorTex = createAgedWoodFloorTextures(7101, 2, 4);
  const hallFloorMat = new THREE.MeshStandardMaterial({
    map: hallFloorTex.map,
    bumpMap: hallFloorTex.bumpMap,
    bumpScale: 0.025,
    roughnessMap: hallFloorTex.roughnessMap,
    roughness: 1.0,
    metalness: 0.04,
    envMapIntensity: ENV_INT,
  });

  const bedFloorTex = createAgedWoodFloorTextures(7201, 3, 3);
  const bedFloorMat = new THREE.MeshStandardMaterial({
    map: bedFloorTex.map,
    bumpMap: bedFloorTex.bumpMap,
    bumpScale: 0.026,
    roughnessMap: bedFloorTex.roughnessMap,
    roughness: 1.0,
    metalness: 0.04,
    envMapIntensity: ENV_INT,
  });

  const hallWallTex = createHauntedWallpaperTextures(7102, 2, 1);
  const hallWallMat = new THREE.MeshStandardMaterial({
    map: hallWallTex.map,
    bumpMap: hallWallTex.bumpMap,
    bumpScale: 0.015,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.22,
  });

  const bedWallTex = createHauntedWallpaperTextures(7202, 3, 1);
  const bedWallMat = new THREE.MeshStandardMaterial({
    map: bedWallTex.map,
    bumpMap: bedWallTex.bumpMap,
    bumpScale: 0.016,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.22,
  });

  const baseboardTex = createDarkFurnitureWoodTextures(7103, '#1f140e');
  const baseboardMat = new THREE.MeshStandardMaterial({
    map: baseboardTex.map,
    bumpMap: baseboardTex.bumpMap,
    bumpScale: 0.016,
    roughness: 0.72,
    metalness: 0.02,
    envMapIntensity: ENV_INT,
  });

  const darkWoodTex = createDarkFurnitureWoodTextures(7204, '#241610');
  const darkWoodMat = new THREE.MeshStandardMaterial({
    map: darkWoodTex.map,
    bumpMap: darkWoodTex.bumpMap,
    bumpScale: 0.02,
    roughness: 0.68,
    metalness: 0.02,
    envMapIntensity: ENV_INT,
  });

  const midWoodTex = createDarkFurnitureWoodTextures(7205, '#332016');
  const midWoodMat = new THREE.MeshStandardMaterial({
    map: midWoodTex.map,
    bumpMap: midWoodTex.bumpMap,
    bumpScale: 0.018,
    roughness: 0.66,
    metalness: 0.02,
    envMapIntensity: ENV_INT,
  });

  const ceilingMat = new THREE.MeshStandardMaterial({
    color: '#0e1118',
    roughness: 0.95,
    metalness: 0.0,
    envMapIntensity: 0.14,
  });

  const ironMat = new THREE.MeshStandardMaterial({
    color: '#28303d',
    roughness: 0.56,
    metalness: 0.72,
    envMapIntensity: 0.65,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#9b7b38',
    roughness: 0.42,
    metalness: 0.78,
    envMapIntensity: 0.75,
  });

  // =========================================================================
  // ZONA A — Pasillo Oscuro (x = -14.0, width x = -16.2..-11.8, z = -4.6..+4.2)
  // =========================================================================
  const hallway = new THREE.Group();
  hallway.name = 'zone_hallway';

  const hallFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 9.2), hallFloorMat);
  hallFloor.rotation.x = -Math.PI / 2;
  hallFloor.position.set(-14.0, 0, -0.2);
  hallFloor.receiveShadow = true;
  hallway.add(hallFloor);

  const hallBackWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 4.4, 0.24), hallWallMat);
  hallBackWall.position.set(-14.0, 2.2, -4.62);
  hallBackWall.receiveShadow = true;
  hallway.add(hallBackWall);

  const hallBackWainscot = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.85, 0.28), baseboardMat);
  hallBackWainscot.position.set(-14.0, 0.425, -4.59);
  hallBackWainscot.receiveShadow = true;
  hallway.add(hallBackWainscot);

  const hallLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.4, 9.2), hallWallMat);
  hallLeftWall.position.set(-16.28, 2.2, -0.2);
  hallLeftWall.receiveShadow = true;
  hallway.add(hallLeftWall);

  const hallLeftWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 9.2), baseboardMat);
  hallLeftWainscot.position.set(-16.25, 0.425, -0.2);
  hallLeftWainscot.receiveShadow = true;
  hallway.add(hallLeftWainscot);

  const hallRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.4, 9.2), hallWallMat);
  hallRightWall.position.set(-11.72, 2.2, -0.2);
  hallRightWall.receiveShadow = true;
  hallway.add(hallRightWall);

  const hallRightWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 9.2), baseboardMat);
  hallRightWainscot.position.set(-11.75, 0.425, -0.2);
  hallRightWainscot.receiveShadow = true;
  hallway.add(hallRightWainscot);

  const hallCeiling = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 9.2), ceilingMat);
  hallCeiling.rotation.x = Math.PI / 2;
  hallCeiling.position.set(-14.0, 4.3, -0.2);
  hallway.add(hallCeiling);

  // Worn dark runner rug along hallway center
  const runnerMat = new THREE.MeshStandardMaterial({
    color: '#2c161b',
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.18,
  });
  const runnerRug = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.014, 5.2), runnerMat);
  runnerRug.position.set(-14.0, 0.007, -1.2);
  runnerRug.receiveShadow = true;
  hallway.add(runnerRug);

  // Front door (`front_door` at [-14.0, 0, -4.45]) facing +Z down the hallway
  const frontDoor = new THREE.Group();
  frontDoor.name = 'front_door';
  frontDoor.position.set(-14.0, 0, -4.45);

  const doorSlab = new THREE.Mesh(new RoundedBoxGeometry(1.18, 2.38, 0.12, 2, 0.015), darkWoodMat);
  doorSlab.position.set(0, 1.19, 0);
  doorSlab.castShadow = true;
  doorSlab.receiveShadow = true;
  frontDoor.add(doorSlab);

  for (const py of [0.68, 1.66]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.145), baseboardMat);
    panel.position.set(0, py, 0.005);
    frontDoor.add(panel);
  }
  // Casing frame
  for (const [cx, cy, cw, ch] of [
    [0, 2.44, 1.38, 0.12],
    [-0.64, 1.22, 0.12, 2.48],
    [0.64, 1.22, 0.12, 2.48],
  ]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, 0.16), baseboardMat);
    trim.position.set(cx, cy, 0.01);
    frontDoor.add(trim);
  }

  // Brass doorknob, deadbolt & heavy security chain
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), brassMat);
  knob.position.set(0.42, 1.04, 0.10);
  frontDoor.add(knob);
  const deadbolt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.06, 12), brassMat);
  deadbolt.rotation.x = Math.PI / 2;
  deadbolt.position.set(0.42, 1.26, 0.09);
  frontDoor.add(deadbolt);
  const chainPlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.065, 0.04), ironMat);
  chainPlate.position.set(0.46, 1.50, 0.08);
  frontDoor.add(chainPlate);
  const chainArc = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.013, 8, 16, Math.PI), ironMat);
  chainArc.position.set(0.54, 1.46, 0.10);
  chainArc.rotation.x = Math.PI;
  frontDoor.add(chainArc);
  hallway.add(frontDoor);

  // Wall switch with glowing red LED on right hallway wall (`wall_switch` at [-11.88, 1.28, 0.2])
  const wallSwitch = new THREE.Group();
  wallSwitch.name = 'wall_switch';
  wallSwitch.position.set(-11.88, 1.28, 0.2);
  wallSwitch.rotation.y = -Math.PI / 2;

  const switchPlate = new THREE.Mesh(
    new RoundedBoxGeometry(0.16, 0.26, 0.035, 2, 0.01),
    new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.72, metalness: 0.12, envMapIntensity: ENV_INT })
  );
  wallSwitch.add(switchPlate);

  const toggle = new THREE.Mesh(
    new THREE.BoxGeometry(0.048, 0.085, 0.05),
    new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.65, metalness: 0.18 })
  );
  toggle.position.set(0, 0.02, 0.022);
  toggle.rotation.x = 0.28;
  wallSwitch.add(toggle);

  const ledDot = new THREE.Mesh(
    new THREE.CircleGeometry(0.018, 12),
    new THREE.MeshBasicMaterial({ color: '#ff2828' })
  );
  ledDot.position.set(0, -0.072, 0.024);
  wallSwitch.add(ledDot);
  hallway.add(wallSwitch);

  // Crooked painting on left hallway wall
  const painting = new THREE.Group();
  painting.position.set(-16.12, 1.95, -1.8);
  painting.rotation.y = Math.PI / 2;
  painting.rotation.z = -0.14;
  const pFrame = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.96, 0.06, 2, 0.012), darkWoodMat);
  const pArt = new THREE.Mesh(
    new THREE.PlaneGeometry(0.60, 0.80),
    new THREE.MeshStandardMaterial({
      map: createCrookedPaintingTexture(),
      roughness: 0.82,
      metalness: 0.0,
      envMapIntensity: 0.2,
    })
  );
  pArt.position.z = 0.034;
  painting.add(pFrame, pArt);
  hallway.add(painting);

  // Animatable floor shadow silhouette (`chucky_shadow_silhouette`)
  const shadowSil = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.72),
    new THREE.MeshBasicMaterial({
      map: createShadowSilhouetteTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.88,
    })
  );
  shadowSil.name = 'chucky_shadow_silhouette';
  shadowSil.rotation.x = -Math.PI / 2;
  shadowSil.position.set(-14.0, 0.026, -2.5);
  shadowSil.visible = false;
  hallway.add(shadowSil);

  group.add(hallway);

  // =========================================================================
  // ZONA B — Dormitorio Nocturno (8.0m x 7.6m centered at x = 0, z = 0)
  // =========================================================================
  const bedFloor = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 7.8), bedFloorMat);
  bedFloor.rotation.x = -Math.PI / 2;
  bedFloor.position.set(0, 0, 0);
  bedFloor.receiveShadow = true;
  group.add(bedFloor);

  // Subtle dark worn rug tucked near back-center (keeping foreground center bare for PBR light bounces!)
  const rugMat = new THREE.MeshStandardMaterial({
    color: '#201e2b',
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.16,
  });
  const backRug = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.012, 1.8), rugMat);
  backRug.position.set(0.3, 0.006, -1.65);
  backRug.receiveShadow = true;
  group.add(backRug);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.8, 0.24), bedWallMat);
  backWall.position.set(0, 2.4, -3.82);
  backWall.receiveShadow = true;
  group.add(backWall);

  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.88, 0.28), baseboardMat);
  wainscot.position.set(0, 0.44, -3.79);
  wainscot.receiveShadow = true;
  group.add(wainscot);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.8, 7.8), bedWallMat);
  leftWall.position.set(-4.05, 2.4, 0);
  leftWall.receiveShadow = true;
  group.add(leftWall);

  const leftWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.88, 7.8), baseboardMat);
  leftWainscot.position.set(-4.02, 0.44, 0);
  leftWainscot.receiveShadow = true;
  group.add(leftWainscot);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.8, 7.8), bedWallMat);
  rightWall.position.set(4.05, 2.4, 0);
  rightWall.receiveShadow = true;
  group.add(rightWall);

  const rightWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.88, 7.8), baseboardMat);
  rightWainscot.position.set(4.02, 0.44, 0);
  rightWainscot.receiveShadow = true;
  group.add(rightWainscot);

  const bedCeiling = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 7.8), ceilingMat);
  bedCeiling.rotation.x = Math.PI / 2;
  bedCeiling.position.set(0, 4.75, 0);
  group.add(bedCeiling);

  // --- BEDROOM WINDOW at [+0.6, 2.45, -3.72] ---
  const windowGroup = new THREE.Group();
  windowGroup.name = 'bedroom_window';

  const wx = 0.6;
  const wy = 2.45;
  const wz = -3.72;

  const nightPane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 1.82),
    new THREE.MeshBasicMaterial({ map: createNightMoonSkyTexture() })
  );
  nightPane.name = 'window_night_pane';
  nightPane.position.set(wx, wy, wz);
  nightPane.visible = true;
  windowGroup.add(nightPane);

  const dawnPane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 1.82),
    new THREE.MeshBasicMaterial({ map: createDawnSunriseSkyTexture() })
  );
  dawnPane.name = 'window_dawn_pane';
  dawnPane.position.set(wx, wy, wz + 0.004);
  dawnPane.visible = false;
  windowGroup.add(dawnPane);

  // Dark weathered window frame & mullions
  const winFrameMat = new THREE.MeshStandardMaterial({
    color: '#252932',
    roughness: 0.78,
    metalness: 0.08,
    envMapIntensity: ENV_INT,
  });
  for (const [fx, fy, fw, fh] of [
    [wx, wy + 0.94, 2.58, 0.12],
    [wx, wy - 0.94, 2.58, 0.12],
    [wx - 1.22, wy, 0.12, 2.0],
    [wx + 1.22, wy, 0.12, 2.0],
    [wx, wy, 0.065, 1.82],
    [wx, wy, 2.35, 0.065],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.14), winFrameMat);
    bar.position.set(fx, fy, wz + 0.06);
    windowGroup.add(bar);
  }

  // Heavy dark curtains flanking window
  const curtainMat = new THREE.MeshStandardMaterial({
    color: '#1b1d29',
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.2,
  });
  for (const cx of [wx - 1.38, wx + 1.38]) {
    const curt = new THREE.Mesh(new RoundedBoxGeometry(0.42, 2.35, 0.16, 2, 0.05), curtainMat);
    curt.position.set(cx, wy - 0.05, wz + 0.14);
    curt.castShadow = true;
    windowGroup.add(curt);
  }
  group.add(windowGroup);

  // --- ELEVATED BED (`bed_group` at x = -2.6, z = -1.7; x: -3.65..-1.55, z: -3.15..-0.25) ---
  // Tall 0.48m clearance underneath so Chucky visibly lurks inside the dark cavity!
  const bedGroup = new THREE.Group();
  bedGroup.name = 'bed_group';
  const bx = -2.6;
  const bz = -1.7;

  // Four tall dark wood corner legs (bottom y=0, top y=0.50)
  for (const [lx, lz] of [
    [bx - 0.98, bz - 1.36],
    [bx + 0.98, bz - 1.36],
    [bx - 0.98, bz + 1.36],
    [bx + 0.98, bz + 1.36],
  ]) {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.50, 0.12, 2, 0.016), darkWoodMat);
    leg.position.set(lx, 0.25, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    bedGroup.add(leg);
  }

  // Bed frame rail (y = 0.48..0.58 => REAL OPEN 0.48m under-bed gap over shadowed hardwood floorboards!)
  const bedRail = new THREE.Mesh(new RoundedBoxGeometry(2.10, 0.10, 2.90, 2, 0.02), midWoodMat);
  bedRail.position.set(bx, 0.53, bz);
  bedRail.castShadow = true;
  bedRail.receiveShadow = true;
  bedGroup.add(bedRail);

  // Tall gothic/vintage wooden headboard against back wall
  const headboard = new THREE.Mesh(new RoundedBoxGeometry(2.16, 1.32, 0.12, 2, 0.03), darkWoodMat);
  headboard.position.set(bx, 1.12, bz - 1.42);
  headboard.castShadow = true;
  bedGroup.add(headboard);

  // Low footboard kept high above y = 0.48 so front under-bed view stays unobstructed
  const footboard = new THREE.Mesh(new RoundedBoxGeometry(2.10, 0.24, 0.10, 2, 0.02), darkWoodMat);
  footboard.position.set(bx, 0.62, bz + 1.42);
  footboard.castShadow = true;
  bedGroup.add(footboard);

  // Stained off-white mattress (y = 0.58..0.78)
  const mattress = new THREE.Mesh(
    new RoundedBoxGeometry(1.98, 0.20, 2.74, 3, 0.06),
    new THREE.MeshStandardMaterial({ color: '#9c968d', roughness: 0.94, metalness: 0.0, envMapIntensity: 0.22 })
  );
  mattress.position.set(bx, 0.68, bz);
  mattress.receiveShadow = true;
  mattress.castShadow = true;
  bedGroup.add(mattress);

  // Pillow
  const pillow = new THREE.Mesh(
    new RoundedBoxGeometry(1.38, 0.18, 0.54, 3, 0.08),
    new THREE.MeshStandardMaterial({ color: '#aca69c', roughness: 0.92, metalness: 0.0, envMapIntensity: 0.22 })
  );
  pillow.position.set(bx, 0.85, bz - 1.04);
  pillow.castShadow = true;
  bedGroup.add(pillow);

  group.add(bedGroup);

  // Thick textured dark burgundy blanket (`throw_blanket` at [-2.6, 0.80, -1.2], direct root child for world moveTo)
  const blanketMat = new THREE.MeshStandardMaterial({
    map: createBlanketTexture(),
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.24,
  });
  const throwBlanket = new THREE.Mesh(new RoundedBoxGeometry(1.96, 0.20, 1.56, 3, 0.08), blanketMat);
  throwBlanket.name = 'throw_blanket';
  throwBlanket.position.set(-2.6, 0.80, -1.2);
  throwBlanket.castShadow = true;
  throwBlanket.receiveShadow = true;
  group.add(throwBlanket);

  // --- NIGHTSTAND (`nightstand` at [-0.95, 0, -3.1]) + DIGITAL CLOCK (03:00 / 05:58 / 06:00) ---
  const nightstand = new THREE.Group();
  nightstand.name = 'nightstand';
  nightstand.position.set(-0.95, 0, -3.1);

  const standBody = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.66, 0.58, 2, 0.025), midWoodMat);
  standBody.position.set(0, 0.33, 0);
  standBody.castShadow = true;
  standBody.receiveShadow = true;
  nightstand.add(standBody);

  const standKnob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), brassMat);
  standKnob.position.set(0, 0.46, 0.31);
  nightstand.add(standKnob);

  const clockGroup = new THREE.Group();
  clockGroup.name = 'digital_clock';
  clockGroup.position.set(0, 0.66, 0.08);
  clockGroup.rotation.y = 0.10;

  const clockBody = new THREE.Mesh(
    new RoundedBoxGeometry(0.42, 0.22, 0.16, 2, 0.025),
    new THREE.MeshStandardMaterial({ color: '#14171f', roughness: 0.68, metalness: 0.22, envMapIntensity: 0.4 })
  );
  clockBody.position.y = 0.11;
  clockBody.castShadow = true;
  clockGroup.add(clockBody);

  const makeClockFace = (name, text, digitHex, borderHex, zOff, visible) => {
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.17),
      new THREE.MeshBasicMaterial({ map: createClockFaceTexture(text, digitHex, borderHex) })
    );
    face.name = name;
    face.position.set(0, 0.11, zOff);
    face.visible = visible;
    return face;
  };
  clockGroup.add(
    makeClockFace('clock_0300', '03:00', '#ff3b3b', '#2d354a', 0.083, true),
    makeClockFace('clock_0558', '05:58', '#ff1e1e', '#6e1b1b', 0.084, false),
    makeClockFace('clock_0600', '06:00', '#ffd84a', '#3d704a', 0.085, false)
  );
  nightstand.add(clockGroup);
  group.add(nightstand);

  // --- CLOSET (`closet_cabinet` at [+2.75, 0, -2.45]) with deep dark interior & ajar doors ---
  const closet = new THREE.Group();
  closet.name = 'closet_cabinet';
  closet.position.set(2.75, 0, -2.45);

  const cW = 1.62;
  const cH = 2.52;
  const cD = 0.92;

  const cBack = new THREE.Mesh(new THREE.BoxGeometry(cW, cH, 0.1), darkWoodMat);
  cBack.position.set(0, cH * 0.5, -cD * 0.5 + 0.05);
  const cDarkCavity = new THREE.Mesh(
    new THREE.PlaneGeometry(cW - 0.16, cH - 0.2),
    new THREE.MeshBasicMaterial({ color: '#030408' })
  );
  cDarkCavity.position.set(0, cH * 0.5, -cD * 0.5 + 0.11);
  const cLeft = new THREE.Mesh(new THREE.BoxGeometry(0.1, cH, cD), darkWoodMat);
  cLeft.position.set(-cW * 0.5 + 0.05, cH * 0.5, 0);
  cLeft.castShadow = true;
  const cRight = new THREE.Mesh(new THREE.BoxGeometry(0.1, cH, cD), darkWoodMat);
  cRight.position.set(cW * 0.5 - 0.05, cH * 0.5, 0);
  cRight.castShadow = true;
  const cTop = new THREE.Mesh(new RoundedBoxGeometry(cW + 0.14, 0.14, cD + 0.10, 2, 0.02), darkWoodMat);
  cTop.position.set(0, cH + 0.04, 0.02);
  cTop.castShadow = true;
  const cBot = new THREE.Mesh(new THREE.BoxGeometry(cW, 0.12, cD), darkWoodMat);
  cBot.position.set(0, 0.06, 0);
  closet.add(cBack, cDarkCavity, cLeft, cRight, cTop, cBot);

  const doorW = (cW - 0.18) * 0.5;
  const doorH = cH - 0.22;

  const closetDoorL = new THREE.Group();
  closetDoorL.name = 'closet_door_L';
  closetDoorL.position.set(-cW * 0.5 + 0.09, cH * 0.5, cD * 0.5 - 0.02);
  const dlSlab = new THREE.Mesh(new RoundedBoxGeometry(doorW, doorH, 0.06, 2, 0.014), midWoodMat);
  dlSlab.position.set(doorW * 0.5, 0, 0);
  dlSlab.castShadow = true;
  const dlKnob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), brassMat);
  dlKnob.position.set(doorW - 0.10, -0.05, 0.055);
  closetDoorL.add(dlSlab, dlKnob);
  closetDoorL.rotation.y = -0.38;
  closet.add(closetDoorL);

  const closetDoorR = new THREE.Group();
  closetDoorR.name = 'closet_door_R';
  closetDoorR.position.set(cW * 0.5 - 0.09, cH * 0.5, cD * 0.5 - 0.02);
  const drSlab = new THREE.Mesh(new RoundedBoxGeometry(doorW, doorH, 0.06, 2, 0.014), midWoodMat);
  drSlab.position.set(-doorW * 0.5, 0, 0);
  drSlab.castShadow = true;
  const drKnob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), brassMat);
  drKnob.position.set(-doorW + 0.10, -0.05, 0.055);
  closetDoorR.add(drSlab, drKnob);
  closetDoorR.rotation.y = 0.46;
  closet.add(closetDoorR);

  group.add(closet);

  // --- HEAVY TRUNK (`heavy_trunk` at [+1.45, 0, +0.55]) with riveted iron straps, hinged lid & padlock ---
  const heavyTrunk = new THREE.Group();
  heavyTrunk.name = 'heavy_trunk';
  heavyTrunk.position.set(1.45, 0, 0.55);

  const trunkBody = new THREE.Mesh(new RoundedBoxGeometry(1.16, 0.62, 0.66, 2, 0.028), darkWoodMat);
  trunkBody.position.set(0, 0.31, 0);
  trunkBody.castShadow = true;
  trunkBody.receiveShadow = true;
  heavyTrunk.add(trunkBody);

  // Iron reinforcing straps + rivets
  for (const sx of [-0.40, 0.40]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.64, 0.69), ironMat);
    strap.position.set(sx, 0.31, 0);
    heavyTrunk.add(strap);
    for (const ry of [0.12, 0.32, 0.52]) {
      const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), ironMat);
      rivet.position.set(sx, ry, 0.35);
      heavyTrunk.add(rivet);
    }
  }

  const clasp = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.16, 0.06, 2, 0.01), ironMat);
  clasp.position.set(0, 0.56, 0.34);
  heavyTrunk.add(clasp);

  // Hinged lid pivoted at rear edge
  const trunkLid = new THREE.Group();
  trunkLid.name = 'trunk_lid';
  trunkLid.position.set(0, 0.62, -0.32);

  const lidSlab = new THREE.Mesh(new RoundedBoxGeometry(1.20, 0.16, 0.69, 2, 0.032), darkWoodMat);
  lidSlab.position.set(0, 0.08, 0.32);
  lidSlab.castShadow = true;
  lidSlab.receiveShadow = true;
  trunkLid.add(lidSlab);

  for (const sx of [-0.40, 0.40]) {
    const lStrap = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.18, 0.71), ironMat);
    lStrap.position.set(sx, 0.08, 0.32);
    trunkLid.add(lStrap);
  }
  heavyTrunk.add(trunkLid);

  // Heavy metallic padlock (`trunk_padlock`)
  const padlock = new THREE.Group();
  padlock.name = 'trunk_padlock';
  padlock.position.set(0, 0.49, 0.375);
  padlock.visible = false;

  const lockBodyMat = new THREE.MeshStandardMaterial({
    color: '#9e843c',
    roughness: 0.38,
    metalness: 0.78,
    envMapIntensity: 0.85,
  });
  const lockBody = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.18, 0.07, 2, 0.02), lockBodyMat);
  const shackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.056, 0.018, 8, 16, Math.PI),
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.35, metalness: 0.85 })
  );
  shackle.position.set(0, 0.08, 0);
  const keyhole = new THREE.Mesh(new THREE.CircleGeometry(0.022, 10), new THREE.MeshBasicMaterial({ color: '#0b0d12' }));
  keyhole.position.set(0, 0.01, 0.038);
  padlock.add(lockBody, shackle, keyhole);
  heavyTrunk.add(padlock);

  // Subtle cold-blue crying waves around closed trunk (`crying_waves_group`)
  const cryingWaves = new THREE.Group();
  cryingWaves.name = 'crying_waves_group';
  cryingWaves.position.set(0, 0.56, 0.02);
  cryingWaves.visible = false;
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45 + i * 0.16, 0.485 + i * 0.16, 32),
      new THREE.MeshBasicMaterial({
        color: '#6bb4ff',
        transparent: true,
        opacity: 0.48 - i * 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = i * 0.08;
    cryingWaves.add(ring);
  }
  heavyTrunk.add(cryingWaves);
  group.add(heavyTrunk);

  // Optional floor light spill helper (`flashlight_floor_beam`, hidden by default because real SpotLight handles illumination)
  const floorBeam = new THREE.Group();
  floorBeam.name = 'flashlight_floor_beam';
  floorBeam.position.set(0, 0.025, 0.5);
  floorBeam.visible = false;
  const beamDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 24),
    new THREE.MeshBasicMaterial({
      color: '#ffeec0',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  beamDisc.rotation.x = -Math.PI / 2;
  floorBeam.add(beamDisc);
  group.add(floorBeam);

  return group;
}
