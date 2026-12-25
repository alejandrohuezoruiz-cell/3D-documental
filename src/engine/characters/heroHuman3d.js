import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mulberry32 } from '../timeline.js';

const _heroTexCache = new Map();
const _tmpVec = new THREE.Vector3();

function createFleeceHoodieTextures() {
  if (_heroTexCache.has('hoodiePair')) return _heroTexCache.get('hoodiePair');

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

  const rng = mulberry32(8101);

  // Off-white / muted bone heavy cotton fleece (#c6cbd4) — never blows out under SpotLight
  ctx.fillStyle = '#c6cbd4';
  ctx.fillRect(0, 0, size, size);

  // Soft fold shading gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, 'rgba(255,255,255,0.12)');
  grad.addColorStop(0.55, 'rgba(180,188,200,0.0)');
  grad.addColorStop(1, 'rgba(42,50,68,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle vertical cotton rib weave + specks
  for (let x = 0; x < size; x += 4) {
    const a = (0.02 + rng() * 0.035).toFixed(3);
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(60,72,92,${a})`;
    ctx.fillRect(x, 0, 1.5, size);

    bctx.fillStyle = rng() > 0.5 ? 'rgba(165,165,165,0.35)' : 'rgba(95,95,95,0.35)';
    bctx.fillRect(x, 0, 1.5, size);
  }
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(48,58,76,0.08)';
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  // Ribbed hem seam near bottom
  ctx.fillStyle = 'rgba(42,50,68,0.18)';
  ctx.fillRect(0, 444, size, 68);
  for (let x = 0; x < size; x += 8) {
    ctx.fillStyle = 'rgba(20,26,38,0.16)';
    ctx.fillRect(x, 444, 2, 68);
  }

  // Soft cotton crease arcs
  ctx.strokeStyle = 'rgba(65,78,98,0.16)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(75, 220);
  ctx.quadraticCurveTo(180, 265, 290, 232);
  ctx.moveTo(190, 320);
  ctx.quadraticCurveTo(320, 355, 440, 310);
  ctx.stroke();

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
  _heroTexCache.set('hoodiePair', pair);
  return pair;
}

function createDarkJeansTextures() {
  if (_heroTexCache.has('jeansPair')) return _heroTexCache.get('jeansPair');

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

  const rng = mulberry32(8202);

  // Dark charcoal-navy cargo/denim (#1b2230)
  ctx.fillStyle = '#1b2230';
  ctx.fillRect(0, 0, size, size);

  const wash = ctx.createRadialGradient(size * 0.5, size * 0.45, 24, size * 0.5, size * 0.5, size * 0.65);
  wash.addColorStop(0, 'rgba(64,82,114,0.22)');
  wash.addColorStop(1, 'rgba(8,10,18,0.45)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, size, size);

  // Twill weave
  ctx.strokeStyle = 'rgba(180,198,230,0.06)';
  ctx.lineWidth = 1.2;
  bctx.strokeStyle = 'rgba(175,175,175,0.28)';
  bctx.lineWidth = 1.2;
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

  for (let i = 0; i < 1100; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(130,150,186,0.06)' : 'rgba(6,8,14,0.16)';
    ctx.fillRect(rng() * size, rng() * size, 2, 1.5);
  }

  // Subtle side seam stitching
  ctx.save();
  ctx.strokeStyle = 'rgba(120,136,164,0.42)';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(18, size);
  ctx.moveTo(size - 18, 0);
  ctx.lineTo(size - 18, size);
  ctx.stroke();
  ctx.restore();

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
  _heroTexCache.set('jeansPair', pair);
  return pair;
}

function createHeroFaceTexture() {
  if (_heroTexCache.has('heroFace')) return _heroTexCache.get('heroFace');

  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Warm stylized skin tone (#c99778)
  ctx.fillStyle = '#c99778';
  ctx.fillRect(0, 0, size, size);

  const shade = ctx.createRadialGradient(256, 250, 26, 256, 262, 175);
  shade.addColorStop(0, 'rgba(232,192,164,0.28)');
  shade.addColorStop(0.6, 'rgba(201,151,120,0.0)');
  shade.addColorStop(1, 'rgba(72,40,26,0.46)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, size, size);

  // Subtle under-eye shading & cheekbones
  for (const [cx, cy, rx, ry] of [
    [224, 248, 28, 16],
    [288, 248, 28, 16],
  ]) {
    const sg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
    sg.addColorStop(0, 'rgba(92,46,30,0.28)');
    sg.addColorStop(1, 'rgba(92,46,30,0.0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft jaw/chin definition
  const chinG = ctx.createRadialGradient(256, 326, 8, 256, 336, 48);
  chinG.addColorStop(0, 'rgba(70,38,24,0.22)');
  chinG.addColorStop(1, 'rgba(70,38,24,0.0)');
  ctx.fillStyle = chinG;
  ctx.beginPath();
  ctx.arc(256, 332, 48, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  _heroTexCache.set('heroFace', tex);
  return tex;
}

/**
 * Subtle Fresnel additive volumetric beam shader (max opacity <= 0.09, zero hard opaque triangles!)
 * Local cone extends along +Z from z = 0 (lens) to z = length.
 */
function createFresnelBeamMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color('#ffe3a3') },
      uMaxOpacity: { value: 0.068 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uMaxOpacity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 n = normalize(vNormalV);
        vec3 v = normalize(vViewPos);
        // Smooth soft-edge falloff so outer silhouette dissolves cleanly into darkness
        float edge = pow(abs(dot(n, v)), 1.65);
        // Axial fade from bright near lens (vUv.y = 1) to soft fade at far tip (vUv.y = 0)
        float axial = smoothstep(0.0, 0.72, vUv.y) * (0.45 + 0.55 * vUv.y);
        float nearFade = smoothstep(1.0, 0.94, vUv.y);
        float alpha = edge * axial * nearFade * uMaxOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

/**
 * Builds the 3D PBR stylized human protagonist (~1.62m tall, soles flush at y = 0).
 */
function buildHeroHuman() {
  const root = new THREE.Group();
  root.name = 'hero_human_3d_root';

  const hoodiePair = createFleeceHoodieTextures();
  const jeansPair = createDarkJeansTextures();
  const faceTex = createHeroFaceTexture();

  const ENV_INT = 0.18;

  const hoodieMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: hoodiePair.map,
    bumpMap: hoodiePair.bumpMap,
    bumpScale: 0.01,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const hoodieShadeMat = new THREE.MeshStandardMaterial({
    color: 0xb0b7c2,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const jeansMat = new THREE.MeshStandardMaterial({
    map: jeansPair.map,
    bumpMap: jeansPair.bumpMap,
    bumpScale: 0.012,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xc99778,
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
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x161922,
    roughness: 0.90,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const capNavyMat = new THREE.MeshStandardMaterial({
    color: 0x182238,
    roughness: 0.90,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const capBrimMat = new THREE.MeshStandardMaterial({
    color: 0x12192b,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xbec3cc,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const shoeBlackMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e26,
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: ENV_INT,
  });
  const shoeRedMat = new THREE.MeshStandardMaterial({
    color: 0x8e1b22,
    roughness: 0.88,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const soleWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xb4b8be,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: ENV_INT,
  });
  const metalAgletMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.32,
    metalness: 0.82,
    envMapIntensity: 0.8,
  });
  const scleraMat = new THREE.MeshStandardMaterial({
    color: 0xedf0f5,
    roughness: 0.22,
    metalness: 0.0,
    envMapIntensity: 0.4,
  });
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x2c221b,
    roughness: 0.2,
    metalness: 0.0,
    envMapIntensity: 0.35,
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x06070a });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const browMat = new THREE.MeshStandardMaterial({
    color: 0x1a1514,
    roughness: 0.86,
    metalness: 0.0,
    envMapIntensity: 0.25,
  });

  // --- LEGS & HIGH-TOP 3D SNEAKERS (soles flush on y = 0) ---
  const hipY = 0.78;
  const legPivots = [];
  for (const side of [-1, 1]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.11, hipY, 0);
    root.add(legPivot);
    legPivots.push(legPivot);

    // Thigh + calf dark cargo/jeans
    const thigh = new THREE.Mesh(
      new RoundedBoxGeometry(0.155, 0.36, 0.165, 3, 0.042),
      jeansMat
    );
    thigh.position.set(0, -0.17, 0);
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    legPivot.add(thigh);

    // Cargo side pocket
    const pocket = new THREE.Mesh(
      new RoundedBoxGeometry(0.036, 0.135, 0.115, 2, 0.012),
      jeansMat
    );
    pocket.position.set(side * 0.082, -0.22, 0.01);
    legPivot.add(pocket);

    const shin = new THREE.Mesh(
      new RoundedBoxGeometry(0.138, 0.34, 0.148, 3, 0.038),
      jeansMat
    );
    shin.position.set(0, -0.49, 0);
    shin.castShadow = true;
    shin.receiveShadow = true;
    legPivot.add(shin);

    // High-top sneaker resting cleanly on y = -hipY -> world y = 0
    const shoe = new THREE.Group();
    shoe.position.set(0, -hipY, 0.042);
    legPivot.add(shoe);

    const sole = new THREE.Mesh(
      new RoundedBoxGeometry(0.148, 0.046, 0.275, 2, 0.014),
      soleWhiteMat
    );
    sole.position.set(0, 0.023, 0);
    sole.castShadow = true;
    sole.receiveShadow = true;
    shoe.add(sole);

    const upper = new THREE.Mesh(
      new RoundedBoxGeometry(0.136, 0.105, 0.22, 3, 0.026),
      shoeBlackMat
    );
    upper.position.set(0, 0.092, -0.022);
    upper.castShadow = true;
    shoe.add(upper);

    // High-top crimson ankle collar
    const collar = new THREE.Mesh(
      new RoundedBoxGeometry(0.142, 0.068, 0.145, 2, 0.02),
      shoeRedMat
    );
    collar.position.set(0, 0.142, -0.055);
    collar.castShadow = true;
    shoe.add(collar);

    // Crimson side swoosh accent
    const sideAccent = new THREE.Mesh(
      new THREE.BoxGeometry(0.142, 0.024, 0.10),
      shoeRedMat
    );
    sideAccent.position.set(0, 0.088, -0.015);
    sideAccent.rotation.x = -0.22;
    shoe.add(sideAccent);

    // Rounded white toe cap
    const toeCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      soleWhiteMat
    );
    toeCap.scale.set(1.0, 0.72, 1.15);
    toeCap.position.set(0, 0.044, 0.062);
    shoe.add(toeCap);

    // White laces
    for (let li = 0; li < 3; li++) {
      const lace = new THREE.Mesh(
        new THREE.BoxGeometry(0.088, 0.012, 0.015),
        whiteMat
      );
      lace.position.set(0, 0.135 - li * 0.016, -0.005 + li * 0.028);
      shoe.add(lace);
    }
  }

  // --- PELVIS & WHITE/BONE HOODIE TORSO ---
  const upperBody = new THREE.Group();
  upperBody.position.set(0, hipY, 0);
  root.add(upperBody);

  const hips = new THREE.Mesh(
    new RoundedBoxGeometry(0.365, 0.13, 0.22, 3, 0.042),
    jeansMat
  );
  hips.position.set(0, 0.02, 0);
  hips.castShadow = true;
  hips.receiveShadow = true;
  upperBody.add(hips);

  const torso = new THREE.Mesh(
    new RoundedBoxGeometry(0.395, 0.44, 0.235, 3, 0.068),
    hoodieMat
  );
  torso.position.set(0, 0.265, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  upperBody.add(torso);

  // Ribbed bottom hoodie hem
  const hem = new THREE.Mesh(
    new RoundedBoxGeometry(0.40, 0.055, 0.242, 2, 0.018),
    hoodieShadeMat
  );
  hem.position.set(0, 0.072, 0);
  upperBody.add(hem);

  // Front kangaroo pocket
  const kangaroo = new THREE.Mesh(
    new RoundedBoxGeometry(0.245, 0.135, 0.036, 2, 0.014),
    hoodieShadeMat
  );
  kangaroo.position.set(0, 0.165, 0.118);
  kangaroo.castShadow = true;
  upperBody.add(kangaroo);

  // Hoodie neck collar + dropped 3D hood resting on upper back
  const neckCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.112, 0.036, 12, 24),
    hoodieShadeMat
  );
  neckCollar.rotation.x = Math.PI / 2 - 0.18;
  neckCollar.position.set(0, 0.478, -0.012);
  neckCollar.castShadow = true;
  upperBody.add(neckCollar);

  const hoodDrape = new THREE.Mesh(
    new RoundedBoxGeometry(0.26, 0.13, 0.125, 3, 0.052),
    hoodieMat
  );
  hoodDrape.position.set(0, 0.44, -0.105);
  hoodDrape.rotation.x = 0.28;
  hoodDrape.castShadow = true;
  upperBody.add(hoodDrape);

  // White drawstrings with metallic aglets
  for (const side of [-1, 1]) {
    const string = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.006, 0.155, 8),
      whiteMat
    );
    string.position.set(side * 0.044, 0.388, 0.126);
    string.rotation.z = side * 0.06;
    upperBody.add(string);

    const aglet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0075, 0.0075, 0.022, 8),
      metalAgletMat
    );
    aglet.position.set(side * 0.048, 0.305, 0.126);
    upperBody.add(aglet);
  }

  // Neck
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.078, 0.10, 14),
    skinMat
  );
  neck.position.set(0, 0.51, 0);
  neck.castShadow = true;
  upperBody.add(neck);

  // --- ARTICULATED 3D ARMS + REAL 3D FLASHLIGHT WITH FRESNEL CONE ---
  function buildArm(side, withFlashlight = false) {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.228, 0.425, 0);
    upperBody.add(armPivot);

    const shoulder = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 14, 12),
      hoodieMat
    );
    shoulder.castShadow = true;
    armPivot.add(shoulder);

    const upperSleeve = new THREE.Mesh(
      new RoundedBoxGeometry(0.112, 0.24, 0.115, 3, 0.036),
      hoodieMat
    );
    upperSleeve.position.set(side * 0.015, -0.105, 0);
    upperSleeve.castShadow = true;
    armPivot.add(upperSleeve);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(side * 0.018, -0.22, 0);
    armPivot.add(elbowPivot);

    const forearmSleeve = new THREE.Mesh(
      new RoundedBoxGeometry(0.102, 0.205, 0.106, 3, 0.032),
      hoodieMat
    );
    forearmSleeve.position.set(0, -0.095, 0);
    forearmSleeve.castShadow = true;
    elbowPivot.add(forearmSleeve);

    const wristCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.045, 0.042, 12),
      hoodieShadeMat
    );
    wristCuff.position.set(0, -0.205, 0);
    elbowPivot.add(wristCuff);

    const hand = new THREE.Mesh(
      new RoundedBoxGeometry(0.078, 0.088, 0.068, 2, 0.024),
      skinMat
    );
    hand.position.set(0, -0.258, 0.006);
    hand.castShadow = true;
    elbowPivot.add(hand);

    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.015, 0.032, 4, 8),
      skinMat
    );
    thumb.position.set(-side * 0.042, -0.245, 0.028);
    thumb.rotation.z = side * 0.55;
    elbowPivot.add(thumb);

    let flashlightGroup = null;
    let flashlightAim = null;
    if (withFlashlight) {
      flashlightGroup = new THREE.Group();
      flashlightGroup.name = 'hero_flashlight_3d';
      // Positioned in fist, pointing along forearm forward axis (-Y -> rotated to +Z)
      flashlightGroup.position.set(0, -0.275, 0.032);
      flashlightGroup.rotation.x = Math.PI * 0.5;
      flashlightGroup.visible = false;

      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x161a24,
        roughness: 0.42,
        metalness: 0.72,
        envMapIntensity: 0.85,
      });
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.022, 0.19, 16),
        bodyMat
      );
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 0, 0.02);
      flashlightGroup.add(body);

      const bezel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.034, 0.026, 0.052, 16),
        metalAgletMat
      );
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(0, 0, 0.13);
      flashlightGroup.add(bezel);

      // Warm tone-mapped lens cap (no bloom HDR blowout)
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(0.029, 16),
        new THREE.MeshBasicMaterial({ color: '#ffe3a3', toneMapped: true })
      );
      lens.position.set(0, 0, 0.157);
      flashlightGroup.add(lens);

      // Aim frame sitting right at lens pointing cleanly along local +Z
      flashlightAim = new THREE.Group();
      flashlightAim.name = 'hero_flashlight_aim';
      flashlightAim.position.set(0, 0, 0.158);
      flashlightGroup.add(flashlightAim);

      // Subtle Fresnel volumetric cone (max opacity <= 0.09)
      const beamLen = 3.6;
      const beamGeo = new THREE.CylinderGeometry(0.032, 0.82, beamLen, 24, 1, true);
      // Cylinder top (+Y, r=0.032) sits at lens z=0, bottom (-Y, r=0.82) extends to z=beamLen
      beamGeo.rotateX(-Math.PI / 2);
      beamGeo.translate(0, 0, beamLen * 0.5);
      const beamMat = createFresnelBeamMaterial();
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.renderOrder = 5;
      flashlightAim.add(beamMesh);

      elbowPivot.add(flashlightGroup);
    }

    return { armPivot, elbowPivot, flashlightGroup, flashlightAim };
  }

  const rightArm = buildArm(-1, true);
  const leftArm = buildArm(1, false);

  // --- STYLIZED 3D HEAD (y = 1.40 world => local y = 1.40 - hipY = 0.62) ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.40 - hipY, 0);
  upperBody.add(headGroup);

  const headMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 28, 22),
    faceMat
  );
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.scale.set(0.94, 1.04, 0.96);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Small sculpted nose
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 12, 10),
    skinMat
  );
  nose.scale.set(0.9, 1.05, 1.25);
  nose.position.set(0, -0.014, 0.158);
  headGroup.add(nose);

  // Ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 10, 8),
      skinMat
    );
    ear.scale.set(0.45, 1.08, 0.82);
    ear.position.set(side * 0.152, -0.006, -0.012);
    ear.castShadow = true;
    headGroup.add(ear);
  }

  // Short dark hair tucked naturally under backwards cap rim
  const backHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.162, 18, 12, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.34),
    hairMat
  );
  backHair.scale.set(0.96, 0.98, 1.02);
  backHair.position.set(0, -0.01, -0.028);
  backHair.rotation.x = 0.25;
  headGroup.add(backHair);

  // Front hair bangs peeking cleanly below forehead strap of backwards cap
  for (const [bx, by, bz, rz] of [
    [-0.08, 0.095, 0.125, -0.22],
    [-0.025, 0.102, 0.138, -0.08],
    [0.032, 0.10, 0.136, 0.10],
    [0.082, 0.092, 0.122, 0.24],
  ]) {
    const tuft = new THREE.Mesh(
      new RoundedBoxGeometry(0.056, 0.038, 0.035, 2, 0.014),
      hairMat
    );
    tuft.position.set(bx, by, bz);
    tuft.rotation.z = rz;
    headGroup.add(tuft);
  }

  // --- BACKWARDS 3D BASEBALL CAP (#182238, visor curving toward -Z) ---
  const capGroup = new THREE.Group();
  capGroup.name = 'hero_cap_backwards';
  capGroup.position.set(0, 0.038, -0.005);
  capGroup.rotation.x = -0.10;
  headGroup.add(capGroup);

  const capDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.172, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54),
    capNavyMat
  );
  capDome.scale.set(0.97, 0.96, 1.0);
  capDome.castShadow = true;
  capGroup.add(capDome);

  // Backwards cap button on crown
  const capButton = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 10, 8),
    capBrimMat
  );
  capButton.position.set(0, 0.165, 0);
  capGroup.add(capButton);

  // White forehead strap cutout (iconic backwards cap front detail)
  const whiteStrap = new THREE.Mesh(
    new RoundedBoxGeometry(0.118, 0.026, 0.024, 2, 0.008),
    whiteMat
  );
  whiteStrap.position.set(0, 0.018, 0.165);
  capGroup.add(whiteStrap);

  // Curved visor extending backward along -Z
  const brim = new THREE.Mesh(
    new RoundedBoxGeometry(0.188, 0.018, 0.145, 2, 0.008),
    capBrimMat
  );
  brim.position.set(0, -0.008, -0.195);
  brim.rotation.x = 0.08;
  brim.castShadow = true;
  capGroup.add(brim);

  // --- EXPRESSIVE 3D EYES, LIDS, BROWS & MOUTH SHAPES ---
  const lids = [];
  for (const side of [-1, 1]) {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(side * 0.056, 0.022, 0.136);
    headGroup.add(eyeGrp);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 12), scleraMat);
    sclera.scale.set(1.0, 0.95, 0.65);
    eyeGrp.add(sclera);

    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.017, 14), irisMat);
    iris.position.set(0, 0, 0.022);
    eyeGrp.add(iris);

    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.009, 10), pupilMat);
    pupil.position.set(0, 0, 0.0235);
    eyeGrp.add(pupil);

    const glint = new THREE.Mesh(new THREE.CircleGeometry(0.004, 8), glintMat);
    glint.position.set(-0.005, 0.006, 0.0245);
    eyeGrp.add(glint);

    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.48),
      skinMat
    );
    lid.scale.set(1.04, 0.96, 0.7);
    lid.rotation.x = -0.35;
    eyeGrp.add(lid);
    lids.push(lid);
  }

  const browGeo = new RoundedBoxGeometry(0.068, 0.014, 0.018, 2, 0.005);
  const browL = new THREE.Mesh(browGeo, browMat);
  browL.position.set(-0.056, 0.062, 0.146);
  headGroup.add(browL);

  const browR = new THREE.Mesh(browGeo, browMat);
  browR.position.set(0.056, 0.062, 0.146);
  headGroup.add(browR);

  // Dynamic 3D mouth variants (switched cleanly by expression)
  const mouthLine = new THREE.Mesh(
    new RoundedBoxGeometry(0.058, 0.011, 0.012, 1, 0.004),
    new THREE.MeshBasicMaterial({ color: 0x3b1f1a })
  );
  mouthLine.position.set(0, -0.068, 0.149);
  headGroup.add(mouthLine);

  const mouthOpen = new THREE.Mesh(
    new THREE.CircleGeometry(0.024, 14),
    new THREE.MeshBasicMaterial({ color: 0x240b0e })
  );
  mouthOpen.scale.set(1.05, 1.25, 1);
  mouthOpen.position.set(0, -0.068, 0.151);
  mouthOpen.visible = false;
  headGroup.add(mouthOpen);

  const mouthSmirk = new THREE.Mesh(
    new THREE.TorusGeometry(0.032, 0.0055, 8, 16, Math.PI * 0.85),
    new THREE.MeshBasicMaterial({ color: 0x3b1f1a })
  );
  mouthSmirk.rotation.z = Math.PI * 1.12;
  mouthSmirk.position.set(0.008, -0.052, 0.150);
  mouthSmirk.visible = false;
  headGroup.add(mouthSmirk);

  return {
    root,
    upperBody,
    headGroup,
    legPivots,
    rightArm,
    leftArm,
    lids,
    browL,
    browR,
    mouthLine,
    mouthOpen,
    mouthSmirk,
  };
}

/**
 * FilmEngine-compatible 3D PBR human hero actor (~1.62m tall).
 */
export class HeroHuman3D {
  constructor(id = 'heroFlow', config = {}) {
    this.id = id;
    this.config = config;
    this.isStickCharacter = false;
    this.H = 0.36;
    this.hasFlashlightActive = false;

    this.group = new THREE.Group();
    this.group.name = `char_${id}`;

    this.billboard = new THREE.Group();
    this.group.add(this.billboard);

    this.bodyGroup = new THREE.Group();
    this.billboard.add(this.bodyGroup);

    this.handle = buildHeroHuman();
    if (config.scale != null) {
      this.handle.root.scale.setScalar(config.scale);
    }
    this.bodyGroup.add(this.handle.root);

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
      new THREE.PlaneGeometry(0.76, 0.58),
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

  /**
   * Returns world-space lens origin and aim target point (6m ahead) for FilmEngine's real SpotLight.
   */
  getFlashlightWorldTransform(outOrigin, outTarget) {
    const aim = this.handle.rightArm.flashlightAim;
    if (!aim || !this.hasFlashlightActive) return false;
    this.group.updateMatrixWorld(true);
    outOrigin.set(0, 0, 0);
    aim.localToWorld(outOrigin);
    _tmpVec.set(0, 0, 6.0);
    aim.localToWorld(_tmpVec);
    outTarget.copy(_tmpVec);
    return true;
  }

  update({
    frameIndex = 0,
    fps = 60,
    pose = 'stand',
    cycle = null,
    facing = 1,
    yaw = null,
    face = 'dot',
    brows = 'flat',
    mouth = 'line',
    heldProp = null,
  } = {}) {
    const t = frameIndex / Math.max(1, fps);
    const h = this.handle;
    const breath = Math.sin(t * 2.1) * 0.012;

    // Orientation (explicit yaw overrides facing)
    if (yaw != null) {
      this.billboard.rotation.y = yaw;
    } else if (pose === 'point' || pose === 'arms-crossed' || pose === 'shrug' || pose === 'hand-on-hip') {
      this.billboard.rotation.y = facing >= 0 ? 0.14 : -0.14;
    } else {
      this.billboard.rotation.y = facing >= 0 ? 0.36 : -0.36;
    }

    // Reset articulated transforms
    h.root.position.set(0, 0, 0);
    h.root.rotation.set(0, 0, 0);
    h.upperBody.position.set(0, 0.78, 0);
    h.upperBody.rotation.set(0, 0, 0);
    h.headGroup.rotation.set(0, 0, 0);
    h.legPivots[0].rotation.set(0, 0, 0);
    h.legPivots[1].rotation.set(0, 0, 0);
    h.rightArm.armPivot.rotation.set(0, 0, 0);
    h.rightArm.elbowPivot.rotation.set(0, 0, 0);
    h.leftArm.armPivot.rotation.set(0, 0, 0);
    h.leftArm.elbowPivot.rotation.set(0, 0, 0);

    // Flashlight visibility
    const showLight = heldProp === 'flashlight';
    this.hasFlashlightActive = showLight;
    if (h.rightArm.flashlightGroup) {
      h.rightArm.flashlightGroup.visible = showLight;
    }

    // Cycle motion (walk / panic-run)
    let stride = 0;
    if (cycle === 'panic-run') {
      stride = Math.sin(t * 14.0) * 0.62;
      h.upperBody.position.y = 0.76 + Math.abs(Math.cos(t * 14.0)) * 0.045;
      h.upperBody.rotation.x = 0.22;
    } else if (cycle === 'walk') {
      stride = Math.sin(t * 7.2) * 0.38;
      h.upperBody.position.y = 0.78 + Math.abs(Math.cos(t * 7.2)) * 0.025;
      h.upperBody.rotation.x = 0.06;
    }

    h.legPivots[0].rotation.x = stride;
    h.legPivots[1].rotation.x = -stride;

    // Default idle arms
    h.rightArm.armPivot.rotation.x = -0.06 - stride * 0.65 + breath;
    h.rightArm.armPivot.rotation.z = -0.10;
    h.rightArm.elbowPivot.rotation.x = -0.18;
    h.leftArm.armPivot.rotation.x = -0.06 + stride * 0.65 - breath;
    h.leftArm.armPivot.rotation.z = 0.10;
    h.leftArm.elbowPivot.rotation.x = -0.18;

    // Pose presets
    if (pose === 'sneak' || pose === 'peek-from-behind') {
      h.upperBody.position.y = 0.70 + breath * 0.6;
      h.upperBody.rotation.x = 0.16;
      h.legPivots[0].rotation.x = -0.22;
      h.legPivots[1].rotation.x = 0.18;
      h.headGroup.rotation.x = -0.12;
      if (showLight) {
        h.rightArm.armPivot.rotation.x = -1.28;
        h.rightArm.elbowPivot.rotation.x = -0.28;
      } else {
        h.rightArm.armPivot.rotation.x = -0.58;
        h.rightArm.elbowPivot.rotation.x = -0.95;
      }
      h.leftArm.armPivot.rotation.x = -0.45;
      h.leftArm.elbowPivot.rotation.x = -0.78;
    } else if (pose === 'point') {
      h.rightArm.armPivot.rotation.x = showLight ? -1.42 : -1.52;
      h.rightArm.armPivot.rotation.z = -0.06;
      h.rightArm.elbowPivot.rotation.x = -0.08;
      h.leftArm.armPivot.rotation.z = 0.14;
      h.leftArm.elbowPivot.rotation.x = -0.35;
    } else if (pose === 'relief') {
      // Straight grounded legs firmly on y=0, relaxed lowered shoulders & relieved breath
      h.upperBody.position.y = 0.78 + breath * 0.8;
      h.upperBody.rotation.x = -0.02;
      h.legPivots[0].rotation.x = 0;
      h.legPivots[1].rotation.x = 0;
      h.headGroup.rotation.x = -0.04;
      h.headGroup.rotation.z = 0.04;
      h.rightArm.armPivot.rotation.x = -0.10;
      h.rightArm.armPivot.rotation.z = -0.22;
      h.rightArm.elbowPivot.rotation.x = -0.28;
      h.leftArm.armPivot.rotation.x = -0.10;
      h.leftArm.armPivot.rotation.z = 0.22;
      h.leftArm.elbowPivot.rotation.x = -0.28;
    } else if (pose === 'shrug') {
      h.legPivots[0].rotation.x = 0;
      h.legPivots[1].rotation.x = 0;
      h.rightArm.armPivot.rotation.x = -0.32;
      h.rightArm.armPivot.rotation.z = -0.58;
      h.rightArm.elbowPivot.rotation.x = -0.86;
      h.leftArm.armPivot.rotation.x = -0.32;
      h.leftArm.armPivot.rotation.z = 0.58;
      h.leftArm.elbowPivot.rotation.x = -0.86;
      h.headGroup.rotation.z = 0.06;
    } else if (pose === 'arms-crossed') {
      // Grounded legs; forearms stacked cleanly in front of the hoodie kangaroo pocket (no chest clipping!)
      h.legPivots[0].rotation.x = 0;
      h.legPivots[1].rotation.x = 0;
      h.rightArm.armPivot.rotation.x = -0.82;
      h.rightArm.armPivot.rotation.z = -0.06;
      h.rightArm.elbowPivot.rotation.x = -0.10;
      h.rightArm.elbowPivot.rotation.z = 1.48;
      h.leftArm.armPivot.rotation.x = -0.88;
      h.leftArm.armPivot.rotation.z = 0.06;
      h.leftArm.elbowPivot.rotation.x = -0.14;
      h.leftArm.elbowPivot.rotation.z = -1.48;
      h.headGroup.rotation.y = Math.sin(t * 1.1) * 0.04;
    } else if (pose === 'shout-with-fist-up') {
      h.upperBody.rotation.x = -0.05;
      h.rightArm.armPivot.rotation.x = -2.45;
      h.rightArm.armPivot.rotation.z = -0.18;
      h.rightArm.elbowPivot.rotation.x = -0.45;
      h.leftArm.armPivot.rotation.x = -0.55;
      h.leftArm.armPivot.rotation.z = 0.35;
      h.leftArm.elbowPivot.rotation.x = -0.85;
    } else if (pose === 'push-trunk') {
      // Crouched down pushing the heavy trunk lid closed with BOTH hands forward
      h.upperBody.position.y = 0.54 + Math.sin(t * 6.0) * 0.01;
      h.upperBody.rotation.x = 0.52;
      h.legPivots[0].rotation.x = -0.42;
      h.legPivots[1].rotation.x = 0.30;
      h.headGroup.rotation.x = -0.35;
      h.rightArm.armPivot.rotation.x = -1.18;
      h.rightArm.armPivot.rotation.z = -0.08;
      h.rightArm.elbowPivot.rotation.x = -0.25;
      h.leftArm.armPivot.rotation.x = -1.18;
      h.leftArm.armPivot.rotation.z = 0.08;
      h.leftArm.elbowPivot.rotation.x = -0.25;
    } else if (pose === 'reach-padlock') {
      // Hesitant trembling hand hovering near the trunk padlock
      const tremble = Math.sin(t * 28.0) * 0.035;
      h.upperBody.position.y = 0.62;
      h.upperBody.rotation.x = 0.34;
      h.legPivots[0].rotation.x = -0.26;
      h.legPivots[1].rotation.x = 0.20;
      h.headGroup.rotation.x = -0.22;
      h.rightArm.armPivot.rotation.x = -1.15 + tremble;
      h.rightArm.armPivot.rotation.z = -0.05;
      h.rightArm.elbowPivot.rotation.x = -0.32 + tremble * 0.8;
      h.leftArm.armPivot.rotation.x = -0.58;
      h.leftArm.elbowPivot.rotation.x = -0.95;
    } else if (pose === 'hand-on-hip') {
      h.rightArm.armPivot.rotation.x = showLight ? -1.24 : -0.22;
      h.rightArm.armPivot.rotation.z = showLight ? -0.10 : -0.55;
      h.rightArm.elbowPivot.rotation.x = showLight ? -0.24 : -1.05;
      h.leftArm.armPivot.rotation.x = -0.18;
      h.leftArm.armPivot.rotation.z = 0.56;
      h.leftArm.elbowPivot.rotation.x = -1.12;
    } else if (showLight) {
      // Holding flashlight forward smoothly
      h.rightArm.armPivot.rotation.x = -1.32 + Math.sin(t * 1.8) * 0.03;
      h.rightArm.armPivot.rotation.z = -0.08;
      h.rightArm.elbowPivot.rotation.x = -0.22;
    }

    // Expressions: lids, 3D brows, and mouth shape
    const blinkCycle = (t * 0.25 + 0.3) % 1;
    const blinkAmt = blinkCycle > 0.965 ? Math.sin(((blinkCycle - 0.965) / 0.035) * Math.PI) : 0;
    const isWide = face === 'wide';
    const isSmug = face === 'smug' || face === 'happy';
    const baseLid = isWide ? -0.75 : isSmug ? -0.26 : -0.45;
    for (const lid of h.lids) {
      lid.rotation.x = THREE.MathUtils.lerp(baseLid, 0.45, blinkAmt);
    }

    if (brows === 'worried') {
      h.browL.position.y = 0.068;
      h.browR.position.y = 0.068;
      h.browL.rotation.z = 0.28;
      h.browR.rotation.z = -0.28;
    } else if (brows === 'angry') {
      h.browL.position.y = 0.056;
      h.browR.position.y = 0.056;
      h.browL.rotation.z = -0.32;
      h.browR.rotation.z = 0.32;
    } else if (brows === 'one-up') {
      h.browL.position.y = 0.058;
      h.browR.position.y = 0.070;
      h.browL.rotation.z = -0.10;
      h.browR.rotation.z = 0.16;
    } else if (brows === 'raised') {
      h.browL.position.y = 0.072;
      h.browR.position.y = 0.072;
      h.browL.rotation.z = 0.06;
      h.browR.rotation.z = -0.06;
    } else {
      h.browL.position.y = 0.062;
      h.browR.position.y = 0.062;
      h.browL.rotation.z = 0;
      h.browR.rotation.z = 0;
    }

    h.mouthLine.visible = false;
    h.mouthOpen.visible = false;
    h.mouthSmirk.visible = false;
    if (mouth === 'o' || mouth === 'open-shout' || mouth === 'grimace') {
      h.mouthOpen.visible = true;
      const sx = mouth === 'o' ? 0.78 : mouth === 'grimace' ? 1.35 : 1.12;
      const sy = mouth === 'o' ? 1.05 : mouth === 'grimace' ? 0.65 : 1.32;
      h.mouthOpen.scale.set(sx, sy, 1);
    } else if (mouth === 'smirk' || mouth === 'grin-teeth') {
      h.mouthSmirk.visible = true;
    } else {
      h.mouthLine.visible = true;
    }

    // Subtle alive head micro-drift
    h.headGroup.rotation.y += Math.sin(t * 0.9) * 0.035;
  }
}
