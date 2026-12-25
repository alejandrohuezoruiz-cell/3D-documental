import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getPaintedMaterial, addSelectiveInkOutline } from '../materials/painted.js';
import { mulberry32 } from '../timeline.js';

/**
 * Luminous winter blue sky gradient dome (#4b749f -> #78a3cc -> #c8dced).
 * ZERO pure black #000000 so heroFlow's dark head & backwards cap ALWAYS pop sharply.
 */
function createLondonWinterSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#4b749f');
  g.addColorStop(0.32, '#6290be');
  g.addColorStop(0.58, '#78a3cc');
  g.addColorStop(0.82, '#bcd6eb');
  g.addColorStop(1.0, '#e5edf4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Soft painterly winter clouds
  const rng = mulberry32(1647);
  for (let i = 0; i < 18; i++) {
    const cx = rng() * 512;
    const cy = 110 + rng() * 190;
    const rx = 36 + rng() * 68;
    const ry = 12 + rng() * 20;
    ctx.fillStyle = `rgba(244, 248, 252, ${0.22 + rng() * 0.25})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painted signboard texture for the forced-open shop facade: "ABIERTO • 25 DIC".
 */
function createShopOpenSignTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 192;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f2e6cc';
  ctx.fillRect(0, 0, 640, 192);
  ctx.strokeStyle = '#5c4128';
  ctx.lineWidth = 14;
  ctx.strokeRect(8, 8, 624, 176);

  ctx.strokeStyle = '#a8342a';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, 592, 144);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#8e221b';
  ctx.font = '900 62px "Poppins", sans-serif';
  ctx.fillText('ABIERTO • 25 DIC', 320, 82);

  ctx.fillStyle = '#4a3828';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('POR ORDEN DEL PARLAMENTO', 320, 134);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Festive 1660 signboard texture replacing the 1647 shop sign in s21..s24: "¡FELIZ NAVIDAD!".
 */
function createShopChristmas1660SignTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 192;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 640, 192);
  g.addColorStop(0, '#a82226');
  g.addColorStop(0.5, '#c82b2f');
  g.addColorStop(1, '#8f1b20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 192);

  ctx.strokeStyle = '#ffd84a';
  ctx.lineWidth = 14;
  ctx.strokeRect(8, 8, 624, 176);

  ctx.strokeStyle = '#fff5db';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 592, 144);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd84a';
  ctx.font = '900 58px "Poppins", sans-serif';
  ctx.fillText('¡FELIZ NAVIDAD!', 320, 82);

  ctx.fillStyle = '#fff7e6';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('1660 • ¡VUELVE LA FIESTA!', 320, 134);

  // Decorative green holly corners
  for (const hx of [62, 578]) {
    ctx.fillStyle = '#2a7a4b';
    ctx.beginPath();
    ctx.ellipse(hx - 12, 96, 16, 8, -0.4, 0, Math.PI * 2);
    ctx.ellipse(hx + 12, 96, 16, 8, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd84a';
    ctx.beginPath();
    ctx.arc(hx, 96, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Royal decree parchment texture: "DECRETO 1647 · PROHIBIDA LA NAVIDAD".
 */
function createDecreeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 512, 640);
  g.addColorStop(0, '#f7ecd3');
  g.addColorStop(0.5, '#efe0be');
  g.addColorStop(1, '#e1cda4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#5c4028';
  ctx.lineWidth = 12;
  ctx.strokeRect(18, 18, 476, 604);
  ctx.strokeStyle = '#9c2c24';
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, 444, 572);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#3d2a1c';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('INGLATERRA · 1647', 256, 98);

  ctx.fillStyle = '#a8221d';
  ctx.fillRect(72, 128, 368, 8);

  ctx.fillStyle = '#b01e1a';
  ctx.font = '900 58px "Poppins", sans-serif';
  ctx.fillText('PROHIBIDA', 256, 224);
  ctx.fillText('LA NAVIDAD', 256, 290);

  ctx.fillStyle = '#3d2a1c';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('25 DE DICIEMBRE', 256, 360);

  // Decorative script lines
  ctx.fillStyle = 'rgba(61, 42, 28, 0.52)';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(78, 404 + i * 26, 356 - (i === 3 ? 64 : 0), 10);
  }

  // Red circular seal print base
  ctx.fillStyle = '#c42420';
  ctx.beginPath();
  ctx.arc(256, 540, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd84a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(256, 540, 32, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Calendar texture: "25 DIC • PROHIBIDO" with bold crimson X.
 */
function createCalendar1647Texture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f5ecd9';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = '#b82520';
  ctx.fillRect(0, 0, 512, 134);
  ctx.strokeStyle = '#3b291c';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 498, 498);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff3d6';
  ctx.font = '900 58px "Poppins", sans-serif';
  ctx.fillText('DICIEMBRE 1647', 256, 86);

  ctx.fillStyle = '#241b16';
  ctx.font = '900 184px "Poppins", sans-serif';
  ctx.fillText('25', 256, 324);

  // Bold red cross-out
  ctx.strokeStyle = 'rgba(210, 34, 28, 0.9)';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(118, 178);
  ctx.lineTo(394, 384);
  ctx.moveTo(394, 178);
  ctx.lineTo(118, 384);
  ctx.stroke();

  ctx.fillStyle = '#b82520';
  ctx.beginPath();
  ctx.roundRect(72, 412, 368, 66, 16);
  ctx.fill();
  ctx.fillStyle = '#fff8eb';
  ctx.font = '900 38px "Poppins", sans-serif';
  ctx.fillText('PROHIBIDO', 256, 458);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Classic stitched soccer ball canvas texture (cream leather panels + warm charcoal pentagons).
 */
function createSoccerBallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f2ece0';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#3d332b';
  ctx.lineWidth = 6;
  const centers = [
    [64, 64], [192, 64], [320, 64], [448, 64],
    [128, 192], [256, 192], [384, 192], [0, 192], [512, 192],
  ];
  for (const [cx, cy] of centers) {
    ctx.fillStyle = '#2d2824';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * 32;
      const py = cy + Math.sin(a) * 32;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Half-timbered Tudor stucco facade texture (cream plaster #dfd4be + oak beams #5c4532).
 */
function createTudorFacadeTexture(baseHex = '#dfd4be', seed = 101) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle warm plaster brush grain
  const rng = mulberry32(seed);
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255, 250, 238, 0.22)' : 'rgba(130, 110, 82, 0.08)';
    ctx.fillRect(rng() * 512, rng() * 512, 22 + rng() * 52, 8 + rng() * 14);
  }

  // Timber frame oak beams
  ctx.fillStyle = '#5c4532';
  // Horizontal beams
  for (const y of [0, 228, 490]) {
    ctx.fillRect(0, y, 512, 22);
  }
  // Vertical beams
  for (const x of [0, 120, 246, 372, 490]) {
    ctx.fillRect(x, 0, 22, 512);
  }
  // Subtle diagonal Tudor braces in upper story only (middle stays cream!)
  ctx.strokeStyle = '#5c4532';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(16, 228);
  ctx.lineTo(126, 20);
  ctx.moveTo(496, 228);
  ctx.lineTo(386, 20);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Lush green Christmas wreath with red ribbon bow.
 */
function buildChristmasWreath(radius = 0.42) {
  const g = new THREE.Group();
  const leafMat = new THREE.MeshStandardMaterial({ color: '#246b3e', roughness: 0.92, metalness: 0.0 });
  const redMat = new THREE.MeshStandardMaterial({ color: '#cc292b', roughness: 0.92, metalness: 0.0 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.72, metalness: 0.1 });

  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.28, 10, 20), leafMat);
  addSelectiveInkOutline(ring, 1.03, 0x1a261e);
  g.add(ring);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.11, 8, 8), i % 3 === 0 ? goldMat : redMat);
    berry.position.set(Math.cos(a) * radius, Math.sin(a) * radius, radius * 0.24);
    g.add(berry);
  }

  // Red bow at bottom
  const bowL = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.22, radius * 0.38, 6), redMat);
  bowL.rotation.z = Math.PI / 2;
  bowL.position.set(-radius * 0.2, -radius * 0.96, radius * 0.26);
  const bowR = bowL.clone();
  bowR.rotation.z = -Math.PI / 2;
  bowR.position.x = radius * 0.2;
  const knot = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.14, 8, 8), redMat);
  knot.position.set(0, -radius * 0.96, radius * 0.28);
  g.add(bowL, bowR, knot);

  return g;
}

/**
 * Giant golden roasted turkey (`pavo_dorado`) on a silver/pewter platter.
 */
function buildGoldenTurkey() {
  const g = new THREE.Group();
  g.name = 'pavo_dorado';

  const platterMat = new THREE.MeshStandardMaterial({ color: '#cbd4de', roughness: 0.55, metalness: 0.28 });
  const turkeyMat = getPaintedMaterial({ baseColor: '#c97b2c', accentColor: '#8f4d14', pattern: 'brush', seed: 1649, roughness: 0.85, metalness: 0.0, inkLines: false });
  const drumMat = new THREE.MeshStandardMaterial({ color: '#b8681f', roughness: 0.88, metalness: 0.0 });
  const boneMat = new THREE.MeshStandardMaterial({ color: '#f7f1e3', roughness: 0.92, metalness: 0.0 });
  const herbMat = new THREE.MeshStandardMaterial({ color: '#2e7d47', roughness: 0.92, metalness: 0.0 });

  // Platter
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.52, 0.06, 20), platterMat);
  platter.scale.set(1.25, 1, 0.88);
  platter.position.y = 0.03;
  platter.receiveShadow = true;
  platter.castShadow = true;
  g.add(platter);

  // Plump golden turkey body
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), turkeyMat);
  body.scale.set(1.32, 0.92, 0.96);
  body.position.set(0, 0.28, 0);
  body.castShadow = true;
  addSelectiveInkOutline(body, 1.032, 0x3b2210);
  g.add(body);

  // Two drumsticks with white bones & frills
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), drumMat);
    leg.scale.set(1.35, 0.85, 0.82);
    leg.position.set(0.28, 0.24, side * 0.24);
    leg.rotation.y = side * -0.45;
    leg.rotation.z = 0.3;
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.22, 8), boneMat);
    bone.rotation.z = Math.PI / 2 - 0.32;
    bone.position.set(0.49, 0.31, side * 0.33);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), boneMat);
    tip.position.set(0.58, 0.35, side * 0.36);
    g.add(leg, bone, tip);
  }

  // Fresh green rosemary garnish around platter
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const herb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), herbMat);
    herb.scale.set(1.3, 0.55, 0.9);
    herb.position.set(Math.cos(a) * 0.48, 0.08, Math.sin(a) * 0.34);
    g.add(herb);
  }

  return g;
}

/**
 * Festive Christmas Pudding with thick white cream icing & holly berry top.
 */
function buildChristmasPudding(name = 'pudin_navidad', scale = 1.0) {
  const g = new THREE.Group();
  g.name = name;

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.32, 0.05, 16),
    new THREE.MeshStandardMaterial({ color: '#ece6da', roughness: 0.9, metalness: 0.0 })
  );
  plate.position.y = 0.025;
  g.add(plate);

  const cake = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65),
    new THREE.MeshStandardMaterial({ color: '#5c3420', roughness: 0.92, metalness: 0.0 })
  );
  cake.position.y = 0.08;
  cake.scale.set(1.08, 0.95, 1.08);
  addSelectiveInkOutline(cake, 1.032, 0x26150d);
  g.add(cake);

  // Cream glaze cap
  const icing = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42),
    new THREE.MeshStandardMaterial({ color: '#fbf6ec', roughness: 0.9, metalness: 0.0 })
  );
  icing.position.y = 0.14;
  icing.scale.set(1.08, 0.9, 1.08);
  g.add(icing);

  // Holly leaves + red berries
  const leafMat = new THREE.MeshStandardMaterial({ color: '#267342', roughness: 0.92, metalness: 0.0 });
  const berryMat = new THREE.MeshStandardMaterial({ color: '#d4262b', roughness: 0.9, metalness: 0.0 });
  for (const side of [-1, 1]) {
    const lf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 6), leafMat);
    lf.scale.set(1.5, 0.35, 0.75);
    lf.position.set(side * 0.08, 0.36, 0);
    lf.rotation.z = side * 0.3;
    g.add(lf);
  }
  for (const [bx, bz] of [[0, 0], [0.05, 0.04], [-0.04, 0.04]]) {
    const br = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), berryMat);
    br.position.set(bx, 0.39, bz);
    g.add(br);
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * Multi-piece royal decree (`ley_1647`) designed to look crisp intact AND shatter radially via `exploded: true`!
 */
function buildRoyalDecree(name = 'ley_1647', width = 1.45, height = 1.82) {
  const g = new THREE.Group();
  g.name = name;

  const tex = createDecreeTexture();
  const scrollMat = new THREE.MeshStandardMaterial({ color: '#784e2e', roughness: 0.92, metalness: 0.0 });

  // Main parchment (split into 2 clean halves so explode separates them dramatically!)
  const leftMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
  const leftGeo = new THREE.PlaneGeometry(width * 0.5, height);
  // Adjust UV so left half shows 0..0.5
  const uvL = leftGeo.attributes.uv;
  for (let i = 0; i < uvL.count; i++) {
    uvL.setX(i, uvL.getX(i) * 0.5);
  }
  const leftPiece = new THREE.Mesh(leftGeo, leftMat);
  leftPiece.position.set(-width * 0.25, 0, 0);
  leftPiece.name = `${name}_left`;

  const rightGeo = new THREE.PlaneGeometry(width * 0.5, height);
  const uvR = rightGeo.attributes.uv;
  for (let i = 0; i < uvR.count; i++) {
    uvR.setX(i, 0.5 + uvR.getX(i) * 0.5);
  }
  const rightPiece = new THREE.Mesh(rightGeo, leftMat);
  rightPiece.position.set(width * 0.25, 0, 0);
  rightPiece.name = `${name}_right`;

  // Top & bottom scroll rods
  const rodTop = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, width * 1.18, 12), scrollMat);
  rodTop.rotation.z = Math.PI / 2;
  rodTop.position.set(0, height * 0.52, 0.02);
  rodTop.name = `${name}_rod_top`;

  const rodBot = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, width * 1.18, 12), scrollMat);
  rodBot.rotation.z = Math.PI / 2;
  rodBot.position.set(0, -height * 0.52, 0.02);
  rodBot.name = `${name}_rod_bot`;

  // Backing dark frame panel
  const backRim = new THREE.Mesh(
    new RoundedBoxGeometry(width + 0.14, height + 0.14, 0.06, 2, 0.02),
    new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.92, metalness: 0.0 })
  );
  backRim.position.z = -0.04;
  backRim.name = `${name}_back`;

  g.add(backRim, leftPiece, rightPiece, rodTop, rodBot);
  return g;
}

/**
 * Festive snow-dusted evergreen pine tree with optional warm glowing bulbs & top star.
 */
function buildSnowPine(rng, scale = 1.0, lit = true) {
  const g = new THREE.Group();
  const trunkMat = getPaintedMaterial({ baseColor: '#5c402a', pattern: 'wood-planks', seed: Math.floor(rng() * 900) + 11, roughness: 0.92, metalness: 0.0 });
  const leafMat = getPaintedMaterial({ baseColor: '#29633e', accentColor: '#1e4b2e', pattern: 'brush', seed: Math.floor(rng() * 900) + 42, roughness: 0.92, metalness: 0.0, inkLines: false });
  const snowMat = new THREE.MeshStandardMaterial({ color: '#edf3f8', roughness: 0.92, metalness: 0.0 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.05, 8), trunkMat);
  trunk.position.y = 0.52;
  trunk.castShadow = true;
  g.add(trunk);

  const tiers = [
    { y: 1.5, r: 1.28, h: 1.85 },
    { y: 2.65, r: 1.0, h: 1.6 },
    { y: 3.65, r: 0.72, h: 1.35 },
    { y: 4.4, r: 0.44, h: 1.0 },
  ];
  tiers.forEach((tier, idx) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 9), leafMat);
    cone.position.y = tier.y;
    cone.castShadow = true;
    g.add(cone);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(tier.r * 0.62, tier.h * 0.36, 9), snowMat);
    cap.position.y = tier.y + tier.h * 0.32;
    g.add(cap);

    if (lit && idx < 3) {
      const bulbCols = ['#ffd84a', '#ff5442', '#fff1b5'];
      const n = 5 - idx;
      for (let b = 0; b < n; b++) {
        const a = (b / n) * Math.PI * 2 + idx * 0.65;
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 8, 8),
          new THREE.MeshBasicMaterial({ color: bulbCols[(b + idx) % bulbCols.length] })
        );
        bulb.position.set(Math.cos(a) * tier.r * 0.82, tier.y - tier.h * 0.16, Math.sin(a) * tier.r * 0.82);
        g.add(bulb);
      }
    }
  });

  if (lit) {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshBasicMaterial({ color: '#ffe46a' }));
    star.position.y = 5.05;
    star.rotation.z = Math.PI / 4;
    g.add(star);
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * Warm London street lantern (matte charcoal iron + amber glass).
 */
function buildLondonLantern() {
  const g = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2b313d', roughness: 0.92, metalness: 0.0 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.3, 8), ironMat);
  base.position.y = 0.15;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 2.95, 8), ironMat);
  pole.position.y = 1.65;
  pole.castShadow = true;
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.42, 6), new THREE.MeshBasicMaterial({ color: '#ffe294' }));
  cage.position.y = 3.28;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.22, 6), ironMat);
  cap.position.y = 3.58;
  g.add(base, pole, cage, cap);
  return g;
}

/**
 * Builds a bright warm-cream Tudor house with snow-capped gable roof & glowing amber windows.
 */
function buildTudorHouse({ width = 4.6, height = 4.6, depth = 3.8, wallColor = '#dfd4be', seed = 201 } = {}) {
  const g = new THREE.Group();
  const wallTex = createTudorFacadeTexture(wallColor, seed);
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92, metalness: 0.0 });
  const sideMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.92, metalness: 0.0 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#eef4fa', roughness: 0.92, metalness: 0.0 });
  const slateMat = new THREE.MeshStandardMaterial({ color: '#536275', roughness: 0.92, metalness: 0.0 });
  const winGlowMat = new THREE.MeshBasicMaterial({ color: '#ffe09b' });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#5c422c', roughness: 0.92, metalness: 0.0 });

  const body = new THREE.Mesh(
    new RoundedBoxGeometry(width, height, depth, 2, 0.05),
    [sideMat, sideMat, sideMat, sideMat, wallMat, sideMat]
  );
  body.position.y = height * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  addSelectiveInkOutline(body, 1.01, 0x2c241d);
  g.add(body);

  // Pitched roof prism with thick snow cap
  const rShape = new THREE.Shape();
  rShape.moveTo(-width * 0.56, 0);
  rShape.lineTo(width * 0.56, 0);
  rShape.lineTo(0, 2.0);
  rShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(rShape, { depth: depth + 0.48, bevelEnabled: false });
  roofGeo.translate(0, 0, -(depth + 0.48) * 0.5);
  const roof = new THREE.Mesh(roofGeo, slateMat);
  roof.position.y = height - 0.04;
  roof.castShadow = true;
  g.add(roof);

  const snowCap = new THREE.Mesh(roofGeo, roofMat);
  snowCap.scale.set(1.01, 0.9, 1.01);
  snowCap.position.y = height + 0.24;
  g.add(snowCap);

  // Glowing mullioned upper windows
  for (const wx of [-width * 0.25, width * 0.25]) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.08, 0.12), woodMat);
    frame.position.set(wx, height * 0.72, depth * 0.5 + 0.03);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.88), winGlowMat);
    pane.position.set(wx, height * 0.72, depth * 0.5 + 0.1);
    const mullV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.04), woodMat);
    mullV.position.set(wx, height * 0.72, depth * 0.5 + 0.11);
    const mullH = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, 0.04), woodMat);
    mullH.position.set(wx, height * 0.72, depth * 0.5 + 0.11);
    g.add(frame, pane, mullV, mullH);
  }

  return g;
}

/**
 * Continuous 180m × 180m Puritan London 1647 / 1660 World (`puritanLondonWorld`):
 * - Zone 1 [0, 0, 0]: Calle Nevada de 1647 (Tudor houses, tienda_abierta, chimenea_humo, balon_futbol, corona_puerta)
 * - Zone 2 [26, 0, -18]: Sala Familiar Secreta (cream interior walls, mesa_cena, pavo_dorado, pudin_navidad, cortinas_sala)
 * - Zone 3 [-26, 0, -16]: Plaza del Parlamento / 1660 (stone steps, atril_ley, ley_1647, campana_1660 tower)
 * 100% matte (roughness: 0.92), luminous contrast behind heroFlow, ZERO pure black #000000, ZERO stick signs.
 */
export function buildPuritanLondonWorld() {
  const group = new THREE.Group();
  group.name = 'set_puritanLondonWorld';
  const rng = mulberry32(16471225);

  // --- SKY DOME ---
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(128, 24, 16),
    new THREE.MeshBasicMaterial({ map: createLondonWinterSkyTexture(), side: THREE.BackSide, depthWrite: false, fog: true })
  );
  group.add(skyDome);

  // --- CONTINUOUS 180m × 180m SNOW GROUND ---
  const snowMat = getPaintedMaterial({
    baseColor: '#e2ebf3',
    accentColor: '#cbd8e6',
    pattern: 'brush',
    repeat: [22, 22],
    seed: 1647,
    roughness: 0.92,
    metalness: 0.0,
    size: 512,
    inkLines: false,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), snowMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  // Distant snowy horizon hills around the perimeter
  const hillMat = new THREE.MeshStandardMaterial({ color: '#c8d8e6', roughness: 0.92, metalness: 0.0 });
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const dist = 64 + rng() * 14;
    const h = 7 + rng() * 11;
    const r = 16 + rng() * 12;
    const hill = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), hillMat);
    hill.position.set(Math.cos(ang) * dist, h * 0.42, Math.sin(ang) * dist);
    group.add(hill);
  }

  // --- COBBLESTONE ROADS CONNECTING ALL 3 ZONES ---
  const cobbleMat = getPaintedMaterial({
    baseColor: '#8d96a3',
    accentColor: '#737c89',
    pattern: 'brush',
    repeat: [14, 2],
    seed: 1648,
    roughness: 0.92,
    metalness: 0.0,
    size: 512,
    inkLines: false,
  });
  const mainStreet = new THREE.Mesh(new THREE.PlaneGeometry(80, 4.8), cobbleMat);
  mainStreet.rotation.x = -Math.PI / 2;
  mainStreet.position.set(0, 0.015, -0.8);
  mainStreet.receiveShadow = true;
  group.add(mainStreet);

  // Crisp bright snowy foreground sidewalk so white sneakers stand out 100%!
  const walkMat = getPaintedMaterial({
    baseColor: '#e6edf4',
    accentColor: '#d0dbe6',
    pattern: 'brush',
    repeat: [6, 2],
    seed: 1650,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
  });
  const sidewalk = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.4), walkMat);
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, 0.02, 2.5);
  sidewalk.receiveShadow = true;
  group.add(sidewalk);

  // Road East -> Sala Familiar [26, 0, -18]
  const pathEast = new THREE.Mesh(new THREE.PlaneGeometry(32, 3.6), cobbleMat);
  pathEast.rotation.x = -Math.PI / 2;
  pathEast.rotation.z = Math.atan2(18, 26);
  pathEast.position.set(13, 0.012, -9.2);
  group.add(pathEast);

  // Road West -> Plaza Parlamento [-26, 0, -16]
  const pathWest = new THREE.Mesh(new THREE.PlaneGeometry(31, 3.6), cobbleMat);
  pathWest.rotation.x = -Math.PI / 2;
  pathWest.rotation.z = -Math.atan2(16, 26);
  pathWest.position.set(-13, 0.012, -8.4);
  group.add(pathWest);

  // =========================================================================
  // ZONE 1: CALLE NEVADA DE 1647 (center [0, 0, 0])
  // =========================================================================
  // Warm cream/beige Tudor houses behind the street (100% crisp contrast behind heroFlow!)
  const houseLeft = buildTudorHouse({ width: 5.0, height: 4.8, depth: 3.8, wallColor: '#e5dac3', seed: 101 });
  houseLeft.position.set(-2.5, 0, -6.5);
  group.add(houseLeft);

  const houseMidLeft = buildTudorHouse({ width: 4.4, height: 5.2, depth: 3.6, wallColor: '#dfd4be', seed: 102 });
  houseMidLeft.position.set(-7.3, 0, -6.7);
  group.add(houseMidLeft);

  // Hero house door on houseLeft for wreath tearing (s02)
  const woodDoorMat = new THREE.MeshStandardMaterial({ color: '#6b4930', roughness: 0.92, metalness: 0.0 });
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 2.35, 0.14), new THREE.MeshStandardMaterial({ color: '#4c3422', roughness: 0.92 }));
  doorFrame.position.set(-2.5, 1.18, -4.58);
  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 2.18, 0.12), woodDoorMat);
  doorPanel.position.set(-2.5, 1.12, -4.54);
  group.add(doorFrame, doorPanel);

  // `corona_puerta` — Wreath on Tudor house door (ripped down by soldado1 in s02)
  const coronaPuerta = buildChristmasWreath(0.42);
  coronaPuerta.name = 'corona_puerta';
  coronaPuerta.position.set(-2.5, 1.72, -4.42);
  group.add(coronaPuerta);

  // `tienda_abierta` — Forced-open wooden shop facade ("ABIERTO • 25 DIC") on right side of Zone 1
  const tienda = new THREE.Group();
  tienda.name = 'tienda_abierta';
  tienda.position.set(2.9, 0, -6.5);

  const shopHouse = buildTudorHouse({ width: 5.2, height: 4.7, depth: 3.8, wallColor: '#ebe0cb', seed: 103 });
  tienda.add(shopHouse);

  // Bright warm storefront doorway interior alcove
  const alcove = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.25), new THREE.MeshBasicMaterial({ color: '#ffd98c' }));
  alcove.position.set(0, 1.14, 1.92);
  tienda.add(alcove);

  // Flush wall-mounted signboard ("ABIERTO • 25 DIC" — hidden in 1660 finale s21..s24!)
  const sign1647Group = new THREE.Group();
  sign1647Group.name = 'cartel_abierto_1647';
  const signFrame = new THREE.Mesh(
    new RoundedBoxGeometry(3.3, 1.0, 0.12, 2, 0.03),
    new THREE.MeshStandardMaterial({ color: '#5c422c', roughness: 0.92 })
  );
  signFrame.position.set(0, 2.75, 1.98);
  const signFace = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 0.86),
    new THREE.MeshBasicMaterial({ map: createShopOpenSignTexture() })
  );
  signFace.position.set(0, 2.75, 2.05);
  sign1647Group.add(signFrame, signFace);
  tienda.add(sign1647Group);

  // Festive 1660 replacement signboard ("¡FELIZ NAVIDAD!") — hidden until s21..s24!
  const sign1660Group = new THREE.Group();
  sign1660Group.name = 'cartel_navidad_1660';
  const s1660Frame = new THREE.Mesh(
    new RoundedBoxGeometry(3.5, 1.08, 0.14, 2, 0.03),
    new THREE.MeshStandardMaterial({ color: '#d4a23b', roughness: 0.5, metalness: 0.2 })
  );
  s1660Frame.position.set(0, 2.75, 1.98);
  const s1660Face = new THREE.Mesh(
    new THREE.PlaneGeometry(3.28, 0.92),
    new THREE.MeshBasicMaterial({ map: createShopChristmas1660SignTexture() })
  );
  s1660Face.position.set(0, 2.75, 2.06);
  sign1660Group.add(s1660Frame, s1660Face);
  sign1660Group.visible = false;
  tienda.add(sign1660Group);

  // Warm glowing festive string lights across Tudor street eaves (`luces_1660`, shown in s21..s24!)
  const luces1660 = new THREE.Group();
  luces1660.name = 'luces_1660';
  const bulbCols1660 = ['#ffd84a', '#ff5442', '#fff0b3', '#62ebff'];
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    const lx = -5.4 + t * 10.8;
    const ly = 3.92 - Math.sin(t * Math.PI * 2) * 0.18;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 8, 8),
      new THREE.MeshBasicMaterial({ color: bulbCols1660[i % bulbCols1660.length] })
    );
    bulb.position.set(lx, ly, 2.08);
    luces1660.add(bulb);
  }
  // Extra garland around the shop door
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 8, 8),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#ffd84a' : '#ff5442' })
    );
    bulb.position.set(-0.92 + t * 1.84, 2.28 + Math.sin(t * Math.PI) * 0.14, 2.08);
    luces1660.add(bulb);
  }
  luces1660.visible = false;
  tienda.add(luces1660);

  group.add(tienda);

  // Top-level hinged door `puerta_tienda` pivoted at left edge so soldado2 swings it open in s09!
  const puertaTienda = new THREE.Group();
  puertaTienda.name = 'puerta_tienda';
  puertaTienda.position.set(2.15, 1.12, -4.52);
  const ptMesh = new THREE.Mesh(new RoundedBoxGeometry(1.42, 2.2, 0.12, 2, 0.02), woodDoorMat);
  ptMesh.position.set(0.71, 0, 0);
  const ptKnob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.6 }));
  ptKnob.position.set(1.22, -0.05, 0.09);
  puertaTienda.add(ptMesh, ptKnob);
  group.add(puertaTienda);

  // Far right cream house
  const houseFarRight = buildTudorHouse({ width: 4.6, height: 4.9, depth: 3.6, wallColor: '#e2d7c0', seed: 104 });
  houseFarRight.position.set(7.9, 0, -6.7);
  group.add(houseFarRight);

  // `chimenea_humo` — Brick chimney atop houseLeft roof with aromatic white smoke puffs!
  const chimney = new THREE.Group();
  chimney.name = 'chimenea_humo';
  chimney.position.set(-0.85, 5.2, -5.85);
  const brickMat = getPaintedMaterial({ baseColor: '#9c5242', accentColor: '#783c30', pattern: 'brush', seed: 1652, roughness: 0.92, metalness: 0.0, inkLines: false });
  const stack = new THREE.Mesh(new RoundedBoxGeometry(0.95, 1.85, 0.95, 2, 0.03), brickMat);
  stack.position.y = 0.72;
  const crown = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.22, 1.12, 2, 0.03), new THREE.MeshStandardMaterial({ color: '#eef4fa', roughness: 0.92 }));
  crown.position.y = 1.68;
  chimney.add(stack, crown);
  // Aromatic golden-white smoke puffs rising above chimney (visible in every shot!)
  const smokeWhiteMat = new THREE.MeshBasicMaterial({ color: '#f4f7fb', transparent: true, opacity: 0.82 });
  const smokeGoldMat = new THREE.MeshBasicMaterial({ color: '#ffeab5', transparent: true, opacity: 0.72 });
  for (let i = 0; i < 6; i++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.32 + i * 0.11, 10, 8),
      i % 2 === 0 ? smokeWhiteMat : smokeGoldMat
    );
    puff.position.set((i % 2 === 0 ? -0.14 : 0.18) * (0.5 + i * 0.25), 2.05 + i * 0.52, (i - 2) * 0.06);
    chimney.add(puff);
  }
  group.add(chimney);

  // `aroma_humo` — Expressive animated golden-white swirling aroma orbs rising in s11!
  const aromaHumo = new THREE.Group();
  aromaHumo.name = 'aroma_humo';
  aromaHumo.position.set(-0.85, 6.9, -5.85);
  for (let i = 0; i < 5; i++) {
    const wisp = new THREE.Mesh(
      new THREE.SphereGeometry(0.24 + (i % 2) * 0.12, 10, 8),
      i % 2 === 0 ? smokeGoldMat : smokeWhiteMat
    );
    wisp.position.set(Math.sin(i * 1.4) * 0.36, i * 0.52, Math.cos(i * 1.2) * 0.16);
    aromaHumo.add(wisp);
  }
  aromaHumo.visible = false;
  group.add(aromaHumo);

  // `balon_futbol` — Classic stitched leather soccer ball (HIDDEN everywhere except s15!)
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 14),
    new THREE.MeshStandardMaterial({ map: createSoccerBallTexture(), roughness: 0.85, metalness: 0.0 })
  );
  ball.name = 'balon_futbol';
  ball.position.set(-0.2, 0.24, 1.05);
  ball.castShadow = true;
  ball.visible = false;
  addSelectiveInkOutline(ball, 1.05, 0x241d18);
  group.add(ball);

  // `regalo_cerrado` — Closed red/gold gift box on snowy sidewalk (visible in s08)
  const gift = new THREE.Group();
  gift.name = 'regalo_cerrado';
  gift.position.set(1.65, 0.26, 0.35);
  const giftBox = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.52, 0.54, 2, 0.03), new THREE.MeshStandardMaterial({ color: '#cc292b', roughness: 0.9 }));
  const ribbonV = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.55, 0.56), new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.7 }));
  const ribbonH = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.55, 0.11), new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.7 }));
  addSelectiveInkOutline(giftBox, 1.03, 0x241515);
  gift.add(giftBox, ribbonV, ribbonH);
  group.add(gift);

  // Street lanterns placed wide so zero characters are blocked
  for (const [lx, lz] of [[-5.6, 0.25], [5.8, 0.25], [0.25, -3.35], [-9.2, 0.25], [9.4, 0.25]]) {
    const l = buildLondonLantern();
    l.position.set(lx, 0, lz);
    group.add(l);
  }

  // Decorated pines around Zone 1 plaza
  for (const [px, pz, sc] of [[-8.5, -2.5, 1.18], [9.2, -2.6, 1.24], [-6.8, 4.4, 0.96], [7.2, 4.3, 1.02]]) {
    const p = buildSnowPine(rng, sc, true);
    p.position.set(px, 0, pz);
    group.add(p);
  }

  // --- MACRO / SPECIAL STORY PROPS (hidden by default, activated in specific shots) ---
  // `decreto_s01` + `sello_rojo` + `corona_s01` for s01 dramatic macro hook!
  const coronaS01 = buildChristmasWreath(0.95);
  coronaS01.name = 'corona_s01';
  coronaS01.position.set(0, 1.45, -0.35);
  coronaS01.visible = false;
  group.add(coronaS01);

  const decretoS01 = buildRoyalDecree('decreto_s01', 1.32, 1.65);
  decretoS01.position.set(0, 1.48, -0.18);
  decretoS01.visible = false;
  group.add(decretoS01);

  const selloRojo = new THREE.Group();
  selloRojo.name = 'sello_rojo';
  selloRojo.position.set(0, 2.2, 0.25);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.56, 12), new THREE.MeshStandardMaterial({ color: '#6b4428', roughness: 0.9 }));
  handle.position.y = 0.42;
  const stampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.2, 16), new THREE.MeshStandardMaterial({ color: '#cc2222', roughness: 0.6 }));
  stampBase.position.y = 0.08;
  const sealRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 8, 16), new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.5 }));
  sealRim.rotation.x = Math.PI / 2;
  sealRim.position.y = 0.02;
  selloRojo.add(handle, stampBase, sealRim);
  selloRojo.visible = false;
  group.add(selloRojo);

  // `calendario_1647` — Crisp calendar panel ("25 DIC · PROHIBIDO") for s05 & s19
  const calGroup = new THREE.Group();
  calGroup.name = 'calendario_1647';
  calGroup.position.set(0, 1.55, -0.6);
  const calBoard = new THREE.Mesh(
    new RoundedBoxGeometry(1.55, 1.55, 0.12, 2, 0.04),
    new THREE.MeshStandardMaterial({ color: '#4c3422', roughness: 0.92 })
  );
  const calFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 1.42),
    new THREE.MeshBasicMaterial({ map: createCalendar1647Texture() })
  );
  calFace.position.z = 0.07;
  calGroup.add(calBoard, calFace);
  calGroup.visible = false;
  group.add(calGroup);

  // Snowballs (`bola_nieve_1`..`bola_nieve_6`) for s18 rapid-fire snowball fight!
  const sbMat = new THREE.MeshStandardMaterial({ color: '#f8fbff', roughness: 0.88, metalness: 0.0 });
  for (let i = 1; i <= 6; i++) {
    const sb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), sbMat);
    sb.name = `bola_nieve_${i}`;
    addSelectiveInkOutline(sb, 1.1, 0x455a70);
    sb.visible = false;
    group.add(sb);
  }

  // Rebellion puddings (`pudin_rebel_1`, `pudin_rebel_2`) for s17
  const pudRebel1 = buildChristmasPudding('pudin_rebel_1', 0.9);
  pudRebel1.visible = false;
  const pudRebel2 = buildChristmasPudding('pudin_rebel_2', 0.9);
  pudRebel2.visible = false;
  group.add(pudRebel1, pudRebel2);

  // Falling 3D snow sheet `nieve_cayendo` (animated downward cleanly by propAnims across shots!)
  const snowSheet = new THREE.Group();
  snowSheet.name = 'nieve_cayendo';
  const flakeMat = new THREE.MeshBasicMaterial({ color: '#f6f9fc' });
  const flakeGeo = new THREE.SphereGeometry(0.055, 6, 5);
  for (let i = 0; i < 65; i++) {
    const f = new THREE.Mesh(flakeGeo, flakeMat);
    f.position.set((rng() - 0.5) * 18, rng() * 9.5, (rng() - 0.5) * 12);
    f.scale.setScalar(0.6 + rng() * 1.1);
    snowSheet.add(f);
  }
  group.add(snowSheet);

  // =========================================================================
  // ZONE 2: SALA FAMILIAR SECRETA ([26, 0, -18])
  // =========================================================================
  const zone2 = new THREE.Group();
  zone2.position.set(26, 0, -18);

  // Warm honey-oak floor
  const floorMat = getPaintedMaterial({
    baseColor: '#a87d52',
    accentColor: '#8c643c',
    pattern: 'wood-planks',
    repeat: [6, 5],
    seed: 1661,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
  });
  const roomFloor = new THREE.Mesh(new RoundedBoxGeometry(11.6, 0.1, 9.6, 2, 0.02), floorMat);
  roomFloor.position.y = 0.02;
  roomFloor.receiveShadow = true;
  zone2.add(roomFloor);

  // Bright warm cream/beige interior walls so heroFlow pops razor-sharp!
  const creamWallMat = getPaintedMaterial({
    baseColor: '#eae0cb',
    accentColor: '#d9ccb2',
    pattern: 'brush',
    repeat: [3, 2],
    seed: 1662,
    roughness: 0.92,
    metalness: 0.0,
    inkLines: false,
  });
  const wainscotMat = new THREE.MeshStandardMaterial({ color: '#785536', roughness: 0.92, metalness: 0.0 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.4, 4.8, 0.28), creamWallMat);
  backWall.position.set(0, 2.4, -4.4);
  backWall.receiveShadow = true;
  const backTrim = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.95, 0.34), wainscotMat);
  backTrim.position.set(0, 0.48, -4.36);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.8, 9.0), creamWallMat);
  leftWall.position.set(-5.6, 2.4, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.8, 9.0), creamWallMat);
  rightWall.position.set(5.6, 2.4, 0);
  zone2.add(backWall, backTrim, leftWall, rightWall);

  // Overhead Tudor rafters framing cozy room ceiling without blocking camera
  for (const rx of [-3.4, 0, 3.4]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 8.8), wainscotMat);
    beam.position.set(rx, 4.72, 0);
    zone2.add(beam);
  }

  // Glowing frosted window centered on back wall
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.0, 0.14), wainscotMat);
  winFrame.position.set(0, 2.55, -4.22);
  const winPane = new THREE.Mesh(new THREE.PlaneGeometry(2.38, 1.7), new THREE.MeshBasicMaterial({ color: '#b7d6f0' }));
  winPane.position.set(0, 2.55, -4.14);
  const mullV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.72, 0.05), wainscotMat);
  mullV.position.set(0, 2.55, -4.11);
  const mullH = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.05), wainscotMat);
  mullH.position.set(0, 2.55, -4.11);
  zone2.add(winFrame, winPane, mullV, mullH);

  // Cozy wreath mounted on right side of back wall
  const wallWreath = buildChristmasWreath(0.48);
  wallWreath.position.set(2.95, 2.65, -4.12);
  zone2.add(wallWreath);

  // Warm hearth fireplace on right wall with auto-flickering flames (`campfire_flames`)
  const hearth = new THREE.Mesh(new RoundedBoxGeometry(1.1, 1.65, 2.2, 2, 0.04), brickMat);
  hearth.position.set(4.95, 0.82, -1.2);
  const fFlames = new THREE.Group();
  fFlames.name = 'campfire_flames';
  fFlames.position.set(4.5, 0.35, -1.2);
  for (let i = 0; i < 3; i++) {
    const fl = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.52, 7),
      new THREE.MeshBasicMaterial({ color: i === 1 ? '#ffe47a' : '#ff8c2b' })
    );
    fl.position.z = (i - 1) * 0.25;
    fFlames.add(fl);
  }
  zone2.add(hearth, fFlames);

  // Dining table (`mesa_cena`)
  const tableMat = getPaintedMaterial({ baseColor: '#7a5230', pattern: 'wood-planks', seed: 1665, roughness: 0.92, metalness: 0.0 });
  const tableTop = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.14, 1.6, 2, 0.03), tableMat);
  tableTop.position.set(0, 0.84, -0.2);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  const runner = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.02, 0.86), new THREE.MeshStandardMaterial({ color: '#f4eee2', roughness: 0.92 }));
  runner.position.set(0, 0.92, -0.2);
  zone2.add(tableTop, runner);

  for (const [lx, lz] of [[-1.35, -0.72], [1.35, -0.72], [-1.35, 0.32], [1.35, 0.32]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, 0.14), tableMat);
    leg.position.set(lx, 0.41, lz);
    leg.castShadow = true;
    zone2.add(leg);
  }

  // Brass candles on dining table
  for (const cx of [-1.18, 1.18]) {
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.18, 10), new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.6 }));
    holder.position.set(cx, 1.0, -0.2);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8), new THREE.MeshStandardMaterial({ color: '#f8f2e4', roughness: 0.9 }));
    wick.position.set(cx, 1.18, -0.2);
    const glow = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 8), new THREE.MeshBasicMaterial({ color: '#ffe87a' }));
    glow.position.set(cx, 1.35, -0.2);
    zone2.add(holder, wick, glow);
  }

  group.add(zone2);

  // Curtain rod above Zone 2 window
  const curtainRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 4.9, 10),
    new THREE.MeshStandardMaterial({ color: '#d4a23b', roughness: 0.5, metalness: 0.2 })
  );
  curtainRod.rotation.z = Math.PI / 2;
  curtainRod.position.set(26.0, 3.82, -21.92);
  group.add(curtainRod);

  // Top-level movable curtains inside Zone 2 (`cortinas_sala_L`, `cortinas_sala_R`) — wide panels closing completely!
  const curtainMat = new THREE.MeshStandardMaterial({ color: '#a8222a', roughness: 0.92, metalness: 0.0 });
  const curtainL = new THREE.Mesh(new RoundedBoxGeometry(1.56, 2.55, 0.16, 2, 0.04), curtainMat);
  curtainL.name = 'cortinas_sala_L';
  curtainL.position.set(23.85, 2.54, -21.95);
  addSelectiveInkOutline(curtainL, 1.02, 0x3b1214);
  const curtainR = new THREE.Mesh(new RoundedBoxGeometry(1.56, 2.55, 0.16, 2, 0.04), curtainMat);
  curtainR.name = 'cortinas_sala_R';
  curtainR.position.set(28.15, 2.54, -21.95);
  addSelectiveInkOutline(curtainR, 1.02, 0x3b1214);
  group.add(curtainL, curtainR);

  // Top-level hinged room door (`puerta_sala`) on left wall of Zone 2 (soldado1 kicks open in s12!)
  const puertaSala = new THREE.Group();
  puertaSala.name = 'puerta_sala';
  puertaSala.position.set(20.6, 1.12, -19.2);
  const psMesh = new THREE.Mesh(new RoundedBoxGeometry(0.14, 2.22, 1.38, 2, 0.02), woodDoorMat);
  psMesh.position.set(0, 0, 0.69);
  puertaSala.add(psMesh);
  group.add(puertaSala);

  // Top-level hero `pavo_dorado` (sits on Zone 2 dining table by default, also animated in s03, s12, s24!)
  const pavo = buildGoldenTurkey();
  pavo.position.set(26.0, 0.93, -18.2);
  group.add(pavo);

  // Top-level hero `pudin_navidad` (tucked under table by default, revealed in s14!)
  const pudin = buildChristmasPudding('pudin_navidad', 1.08);
  pudin.position.set(26.0, 0.25, -17.35);
  group.add(pudin);

  // =========================================================================
  // ZONE 3: PLAZA DEL PARLAMENTO / 1660 ([-26, 0, -16])
  // =========================================================================
  const zone3 = new THREE.Group();
  zone3.position.set(-26, 0, -16);

  const stonePlaza = new THREE.Mesh(
    new THREE.CircleGeometry(8.8, 28),
    getPaintedMaterial({ baseColor: '#dad0be', accentColor: '#c4b8a2', pattern: 'brush', seed: 1670, roughness: 0.92, metalness: 0.0, inkLines: false })
  );
  stonePlaza.rotation.x = -Math.PI / 2;
  stonePlaza.position.y = 0.02;
  stonePlaza.receiveShadow = true;
  zone3.add(stonePlaza);

  // Monumental bright limestone Parliament facade + bell tower
  const limeMat = getPaintedMaterial({ baseColor: '#e4dac6', accentColor: '#cfc2a8', pattern: 'brush', repeat: [4, 2], seed: 1671, roughness: 0.92, metalness: 0.0, inkLines: false });
  const trimStoneMat = new THREE.MeshStandardMaterial({ color: '#c8baa0', roughness: 0.92, metalness: 0.0 });
  const roofSlateMat = new THREE.MeshStandardMaterial({ color: '#4d6078', roughness: 0.92, metalness: 0.0 });

  const parlBody = new THREE.Mesh(new RoundedBoxGeometry(11.8, 5.2, 3.8, 2, 0.06), limeMat);
  parlBody.position.set(0, 2.6, -6.2);
  parlBody.castShadow = true;
  parlBody.receiveShadow = true;
  addSelectiveInkOutline(parlBody, 1.01, 0x2c261f);
  zone3.add(parlBody);

  // Broad stone steps
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new RoundedBoxGeometry(8.2 - s * 0.7, 0.2, 2.6 - s * 0.5, 2, 0.02), trimStoneMat);
    step.position.set(0, 0.1 + s * 0.2, -3.1 - s * 0.25);
    step.receiveShadow = true;
    zone3.add(step);
  }

  // Tall glowing Parliament arched windows
  for (const wx of [-4.0, -2.0, 2.0, 4.0]) {
    const wGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.4), new THREE.MeshBasicMaterial({ color: '#ffe19e' }));
    wGlow.position.set(wx, 2.65, -4.27);
    zone3.add(wGlow);
  }

  // Bell Tower rising cleanly behind center (top at y=7.5 so bell hangs completely unobstructed!)
  const towerBase = new THREE.Mesh(new RoundedBoxGeometry(3.2, 4.2, 3.2, 2, 0.05), limeMat);
  towerBase.position.set(0, 5.4, -6.0);
  addSelectiveInkOutline(towerBase, 1.015, 0x2c261f);
  zone3.add(towerBase);

  // Open belfry arch pillars + roof spire
  for (const [px, pz] of [[-1.15, -4.75], [1.15, -4.75], [-1.15, -7.25], [1.15, -7.25]]) {
    const pillar = new THREE.Mesh(new RoundedBoxGeometry(0.45, 2.75, 0.45, 2, 0.03), trimStoneMat);
    pillar.position.set(px, 8.85, pz);
    zone3.add(pillar);
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.6, 4), roofSlateMat);
  spire.position.set(0, 11.45, -6.0);
  spire.rotation.y = Math.PI / 4;
  const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.35, 4), new THREE.MeshStandardMaterial({ color: '#f0f5fa', roughness: 0.92 }));
  spireSnow.position.set(0, 12.15, -6.0);
  spireSnow.rotation.y = Math.PI / 4;
  zone3.add(spire, spireSnow);

  // Official lectern (`atril_ley`) on top stone step
  const lectern = new THREE.Mesh(new RoundedBoxGeometry(0.85, 1.05, 0.65, 2, 0.03), woodDoorMat);
  lectern.position.set(0, 1.02, -2.55);
  zone3.add(lectern);

  // Festive pines flanking Parliament Plaza
  for (const [px, pz, sc] of [[-6.5, -2.2, 1.25], [6.5, -2.2, 1.25], [-6.2, 3.8, 1.05], [6.2, 3.8, 1.05]]) {
    const p = buildSnowPine(rng, sc, true);
    p.position.set(px, 0, pz);
    zone3.add(p);
  }

  group.add(zone3);

  // Top-level `ley_1647` decree sitting proudly above Parliament lectern (animated/exploded in s04 & s20!)
  const ley1647 = buildRoyalDecree('ley_1647', 1.48, 1.85);
  ley1647.position.set(-26.0, 2.48, -18.35);
  group.add(ley1647);

  // Festive small street banquet table `mesa_plaza` (hidden by default, shown in s24 street finale with pavo_dorado!)
  const mesaPlaza = new THREE.Group();
  mesaPlaza.name = 'mesa_plaza';
  mesaPlaza.position.set(0, 0, 0.45);
  const mpTop = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.12, 1.25, 2, 0.03), tableMat);
  mpTop.position.set(0, 0.84, 0);
  mpTop.receiveShadow = true;
  const mpCloth = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.025, 0.78), new THREE.MeshStandardMaterial({ color: '#f4eee2', roughness: 0.92 }));
  mpCloth.position.set(0, 0.91, 0);
  mesaPlaza.add(mpTop, mpCloth);
  for (const [lx, lz] of [[-0.92, -0.48], [0.92, -0.48], [-0.92, 0.48], [0.92, 0.48]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.82, 0.12), tableMat);
    leg.position.set(lx, 0.41, lz);
    mesaPlaza.add(leg);
  }
  mesaPlaza.visible = false;
  group.add(mesaPlaza);

  // Top-level `campana_1660` golden bell pivoted at top yoke inside belfry arch (swings in s21!)
  const bellPivot = new THREE.Group();
  bellPivot.name = 'campana_1660';
  bellPivot.position.set(-26.0, 9.85, -21.95);
  const bellGoldMat = new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.35, metalness: 0.45, emissive: '#6b4800', emissiveIntensity: 0.25 });
  const bellPts = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.28, -0.18),
    new THREE.Vector2(0.45, -0.58),
    new THREE.Vector2(0.56, -1.08),
    new THREE.Vector2(0.84, -1.48),
    new THREE.Vector2(0.92, -1.58),
    new THREE.Vector2(0.76, -1.58),
  ];
  const bellMesh = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 20), bellGoldMat);
  addSelectiveInkOutline(bellMesh, 1.035, 0x3b2a10);
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.4 }));
  clapper.position.set(0, -1.62, 0);
  bellPivot.add(bellMesh, clapper);
  group.add(bellPivot);

  // Scatter outer snow pines across the 180m × 180m continuous winter world
  for (let i = 0; i < 44; i++) {
    const ang = rng() * Math.PI * 2;
    const dist = 24 + rng() * 34;
    const tx = Math.cos(ang) * dist;
    const tz = Math.sin(ang) * dist;
    if (Math.hypot(tx, tz) < 13) continue;
    if (Math.hypot(tx - 26, tz + 18) < 10.5) continue;
    if (Math.hypot(tx + 26, tz + 16) < 11) continue;
    const pine = buildSnowPine(rng, 0.95 + rng() * 0.9, i % 3 === 0);
    pine.position.set(tx, 0, tz);
    group.add(pine);
  }

  return group;
}
