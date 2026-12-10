import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DreamLifeCharAppearance } from '../../types';

export type CharacterExpression = 'neutral' | 'smile' | 'happy' | 'blush';

export interface TomodachiCharacterRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headPivot: THREE.Group;
  torsoPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  contactShadow: THREE.Mesh;
  headAnchorLocalY: number;
  handLinkAnchorLocal: THREE.Vector3;
  isPhotoStandee: boolean;
  setExpression: (expr: CharacterExpression) => void;
}

export interface DreamIslandRig {
  waterMesh: THREE.Mesh;
  cloudGroup: THREE.Group;
  heartProp: THREE.Group;
  lampBulbMat: THREE.MeshStandardMaterial;
  benchSeatWorld: THREE.Vector3;
  pierTipWorld: THREE.Vector3;
  cottageDoorWorld: THREE.Vector3;
  pmremGenerator: THREE.PMREMGenerator;
  envRT: THREE.WebGLRenderTarget;
}

/**
 * Probes WebGL2 renderer string for SwiftShader/llvmpipe software rendering.
 */
export function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const raw = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(raw);
  } catch {
    return false;
  }
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => disposeMaterial(m));
    } else if (mat) {
      disposeMaterial(mat);
    }
  });
}

function disposeMaterial(mat: THREE.Material): void {
  const std = mat as THREE.MeshStandardMaterial;
  std.map?.dispose();
  std.alphaMap?.dispose();
  std.roughnessMap?.dispose();
  std.bumpMap?.dispose();
  mat.dispose();
}

function createGrassTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#8CD188';
  ctx.fillRect(0, 0, 256, 256);
  const shades = ['#7FC67A', '#99DA94', '#A6E39F', '#75BA70'];
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = shades[i % shades.length];
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + (i % 5), 2 + (i % 3), (i % 7) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.anisotropy = anisotropy;
  return tex;
}

function createCobbleTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#EAE0D0';
  ctx.fillRect(0, 0, 256, 256);
  const stoneColors = ['#F5EFE6', '#DFD3C1', '#E8DDD0', '#D4C7B4'];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const offset = row % 2 === 0 ? 0 : 16;
      ctx.fillStyle = stoneColors[(row * 5 + col * 3) % stoneColors.length];
      ctx.beginPath();
      ctx.roundRect(col * 32 + offset - 12, row * 32 + 2, 27, 27, 8);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = anisotropy;
  return tex;
}

function createWoodPlankTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#C69463';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#BD8957' : '#CF9D6B';
    ctx.fillRect(0, i * 32 + 2, 256, 29);
    ctx.fillStyle = '#9D6D41';
    ctx.fillRect(0, i * 32, 256, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

function createWaterTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#5CC6E8';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  for (let y = 16; y < 256; y += 36) {
    for (let x = 0; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x + 4, y);
      ctx.quadraticCurveTo(x + 22, y - 7, x + 40, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = anisotropy;
  return tex;
}

function drawFaceCanvas(
  canvas: HTMLCanvasElement,
  look: DreamLifeCharAppearance,
  expression: CharacterExpression
): void {
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;
  // Base skin fill across the entire sphere texture
  ctx.fillStyle = look.skinTone || '#FCE7DC';
  ctx.fillRect(0, 0, w, h);

  // Center of front face on SphereGeometry with phiStart = -Math.PI/2 is (w * 0.5, h * 0.5)
  const cx = w * 0.5;
  const cy = h * 0.52;
  const eyeOffsetX = w * 0.088;
  const eyeY = cy - h * 0.015;

  // Soft rosy blush
  const blushAlpha = expression === 'blush' || expression === 'happy' ? 0.55 : 0.34;
  ctx.fillStyle = `rgba(251, 133, 152, ${blushAlpha})`;
  ctx.beginPath();
  ctx.ellipse(cx - eyeOffsetX * 1.32, cy + h * 0.048, w * 0.036, h * 0.02, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + eyeOffsetX * 1.32, cy + h * 0.048, w * 0.036, h * 0.02, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = look.hairColor === '#F4EFE6' ? '#52525B' : darkenHex(look.hairColor, 0.25);
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  const browY = eyeY - h * 0.068;
  const browTilt = look.eyeStyle === 'sharp' ? 4 : -2;
  ctx.beginPath();
  ctx.moveTo(cx - eyeOffsetX - 18, browY + browTilt);
  ctx.quadraticCurveTo(cx - eyeOffsetX, browY - 4, cx - eyeOffsetX + 18, browY - browTilt * 0.6);
  ctx.moveTo(cx + eyeOffsetX - 18, browY - browTilt * 0.6);
  ctx.quadraticCurveTo(cx + eyeOffsetX, browY - 4, cx + eyeOffsetX + 18, browY + browTilt);
  ctx.stroke();

  // Eyes (left & right)
  const drawEye = (ex: number, isLeft: boolean) => {
    if (expression === 'happy') {
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 4, 15, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      return;
    }

    if (look.eyeStyle === 'sleepy') {
      // Half-lidded cool eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, 17, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = look.eyeColor;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 2, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(ex, eyeY + 2, 5, 0, Math.PI * 2);
      ctx.fill();
      // Upper eyelid mask
      ctx.fillStyle = look.skinTone;
      ctx.fillRect(ex - 20, eyeY - 18, 40, 14);
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(ex - 18, eyeY - 4);
      ctx.lineTo(ex + 18, eyeY - 4);
      ctx.stroke();
      return;
    }

    // Sclera
    const rx = 16;
    const ry = look.eyeStyle === 'sharp' ? 14 : 18;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris
    ctx.fillStyle = look.eyeColor || '#3B2F4A';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY + 1, 11.5, look.eyeStyle === 'sharp' ? 11 : 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(ex, eyeY + 1.5, 5.8, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlights (Tomodachi / anime style)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 4.5, eyeY - 4.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
    if (look.eyeStyle === 'sparkle') {
      ctx.beginPath();
      ctx.arc(ex + 5, eyeY + 5, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Upper lash line
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = look.eyeStyle === 'cat' || look.eyeStyle === 'sharp' ? 4.8 : 3.8;
    ctx.beginPath();
    if (look.eyeStyle === 'cat') {
      const wing = isLeft ? -6 : 6;
      ctx.moveTo(ex - 16 + (isLeft ? wing : 0), eyeY - (isLeft ? 8 : 3));
      ctx.quadraticCurveTo(ex, eyeY - ry - 4, ex + 16 + (isLeft ? 0 : wing), eyeY - (isLeft ? 3 : 8));
    } else if (look.eyeStyle === 'sharp') {
      ctx.moveTo(ex - 17, eyeY - 7);
      ctx.quadraticCurveTo(ex, eyeY - ry - 2, ex + 17, eyeY - 7);
    } else {
      ctx.arc(ex, eyeY + 1, 16.5, Math.PI * 1.1, Math.PI * 1.9);
    }
    ctx.stroke();
  };

  drawEye(cx - eyeOffsetX, true);
  drawEye(cx + eyeOffsetX, false);

  // Mouth
  const mouthY = cy + h * 0.088;
  ctx.strokeStyle = '#B84A58';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (expression === 'happy') {
    ctx.fillStyle = '#E16B7A';
    ctx.beginPath();
    ctx.arc(cx, mouthY - 2, 14, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (expression === 'smile' || expression === 'blush') {
    ctx.beginPath();
    ctx.moveTo(cx - 12, mouthY - 2);
    ctx.quadraticCurveTo(cx, mouthY + 9, cx + 12, mouthY - 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 9, mouthY);
    ctx.quadraticCurveTo(cx, mouthY + 4, cx + 9, mouthY);
    ctx.stroke();
  }
}

function darkenHex(hex: string, amount = 0.2): string {
  try {
    const c = new THREE.Color(hex);
    c.multiplyScalar(1 - amount);
    return `#${c.getHexString()}`;
  } catch {
    return '#27272A';
  }
}

function lightenHex(hex: string, amount = 0.16): string {
  try {
    const c = new THREE.Color(hex);
    c.lerp(new THREE.Color('#FFFFFF'), amount);
    return `#${c.getHexString()}`;
  } catch {
    return '#F4F4F5';
  }
}

export function buildTomodachiCharacter3D(
  look: DreamLifeCharAppearance,
  options: {
    characterId: 'user' | 'load';
    anisotropy: number;
    castShadow: boolean;
    photoUrl?: string;
    isPhotoCutout?: boolean;
  }
): TomodachiCharacterRig {
  const root = new THREE.Group();
  root.userData.characterId = options.characterId;

  // Ground contact shadow disc
  const shadowGeo = new THREE.CircleGeometry(0.42, 24);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.025;
  root.add(contactShadow);

  const bodyGroup = new THREE.Group();
  const hScale = THREE.MathUtils.clamp(look.heightScale || 1.0, 0.88, 1.14);
  bodyGroup.scale.setScalar(hScale);
  root.add(bodyGroup);

  const headPivot = new THREE.Group();
  const torsoPivot = new THREE.Group();
  const leftArmPivot = new THREE.Group();
  const rightArmPivot = new THREE.Group();
  const leftLegPivot = new THREE.Group();
  const rightLegPivot = new THREE.Group();

  // Photo standee mode if user uploaded a full-body picture
  if (options.isPhotoCutout && options.photoUrl) {
    const texLoader = new THREE.TextureLoader();
    const tex = texLoader.load(options.photoUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = options.anisotropy;

    const baseMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.4, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: '#F3E8D8', roughness: 0.55 })
    );
    baseMesh.position.y = 0.04;
    baseMesh.castShadow = options.castShadow;
    bodyGroup.add(baseMesh);

    const standeeMat = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
      roughness: 0.45,
    });
    const standee = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.48), standeeMat);
    standee.position.y = 0.82;
    standee.castShadow = options.castShadow;
    torsoPivot.add(standee);
    bodyGroup.add(torsoPivot);

    headPivot.position.y = 1.48;
    bodyGroup.add(headPivot);
    bodyGroup.add(leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot);

    return {
      root,
      bodyGroup,
      headPivot,
      torsoPivot,
      leftArmPivot,
      rightArmPivot,
      leftLegPivot,
      rightLegPivot,
      contactShadow,
      headAnchorLocalY: 1.72 * hScale,
      handLinkAnchorLocal: new THREE.Vector3(0.28 * hScale, 0.85 * hScale, 0),
      isPhotoStandee: true,
      setExpression: () => {},
    };
  }

  // Materials
  const skinMat = new THREE.MeshStandardMaterial({
    color: look.skinTone || '#FCE7DC',
    roughness: 0.68,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: look.hairColor || '#C8CBD4',
    roughness: 0.58,
    metalness: 0.08,
  });
  const outfitMat = new THREE.MeshStandardMaterial({
    color: look.outfitColor || '#1E2430',
    roughness: 0.72,
    metalness: 0.04,
  });
  const outfitAccentMat = new THREE.MeshStandardMaterial({
    color: lightenHex(look.outfitColor || '#1E2430', 0.25),
    roughness: 0.65,
  });
  const bottomMat = new THREE.MeshStandardMaterial({
    color: look.bottomColor || '#171921',
    roughness: 0.78,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: '#F8FAFC',
    roughness: 0.65,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: '#18181B',
    roughness: 0.45,
    metalness: 0.12,
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: '#F4F4F5',
    roughness: 0.6,
  });

  // 1. Legs & Shoes (pivot at hip y = 0.54)
  const buildLeg = (side: -1 | 1, pivot: THREE.Group) => {
    pivot.position.set(side * 0.12, 0.54, 0);
    const legUpper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.078, 0.24, 6, 12),
      look.outfitStyle === 'dress_skirt' ? skinMat : bottomMat
    );
    legUpper.position.y = -0.22;
    legUpper.castShadow = options.castShadow;
    pivot.add(legUpper);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.1, 0.23), shoeMat);
    shoe.position.set(0, -0.45, 0.035);
    shoe.castShadow = options.castShadow;
    pivot.add(shoe);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.03, 0.24), soleMat);
    sole.position.set(0, -0.5, 0.035);
    pivot.add(sole);

    bodyGroup.add(pivot);
  };
  buildLeg(-1, leftLegPivot);
  buildLeg(1, rightLegPivot);

  // 2. Pelvis / Skirt + Torso (pivot at waist y = 0.54)
  torsoPivot.position.set(0, 0.54, 0);
  bodyGroup.add(torsoPivot);

  if (look.outfitStyle === 'dress_skirt') {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.34, 0.3, 18), bottomMat);
    skirt.position.y = 0.05;
    skirt.castShadow = options.castShadow;
    torsoPivot.add(skirt);
  } else {
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.16, 16), bottomMat);
    pelvis.position.y = 0.04;
    pelvis.castShadow = options.castShadow;
    torsoPivot.add(pelvis);
  }

  const torsoHeight = look.outfitStyle === 'trench_coat' ? 0.52 : 0.44;
  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.23, torsoHeight, 18),
    outfitMat
  );
  torsoMesh.position.y = 0.3;
  torsoMesh.castShadow = options.castShadow;
  torsoPivot.add(torsoMesh);

  if (look.outfitStyle === 'blazer' || look.outfitStyle === 'trench_coat') {
    // Crisp collar V + tie
    const shirtV = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 4), shirtMat);
    shirtV.rotation.x = Math.PI;
    shirtV.rotation.y = Math.PI / 4;
    shirtV.position.set(0, 0.41, 0.17);
    torsoPivot.add(shirtV);

    const tieMat = new THREE.MeshStandardMaterial({ color: '#7C5CBF', roughness: 0.5 });
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.2, 0.025), tieMat);
    tie.position.set(0, 0.34, 0.225);
    torsoPivot.add(tie);
  } else if (look.outfitStyle === 'hoodie') {
    const hoodRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.055, 10, 20), outfitAccentMat);
    hoodRing.rotation.x = Math.PI / 2;
    hoodRing.position.set(0, 0.51, -0.02);
    torsoPivot.add(hoodRing);

    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.04), outfitAccentMat);
    pocket.position.set(0, 0.19, 0.21);
    torsoPivot.add(pocket);
  } else {
    // Knit sweater / dress collar accent
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.036, 10, 20), shirtMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.51, 0);
    torsoPivot.add(collar);
  }

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.14, 12), skinMat);
  neck.position.y = 0.55;
  torsoPivot.add(neck);

  // 3. Articulated Arms (pivots on shoulders)
  const buildArm = (side: -1 | 1, pivot: THREE.Group) => {
    pivot.position.set(side * 0.26, 0.46, 0);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.24, 6, 12), outfitMat);
    sleeve.position.y = -0.15;
    sleeve.castShadow = options.castShadow;
    pivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), skinMat);
    hand.position.y = -0.34;
    hand.castShadow = options.castShadow;
    pivot.add(hand);
    torsoPivot.add(pivot);
  };
  buildArm(-1, leftArmPivot);
  buildArm(1, rightArmPivot);

  // 4. Stylized Tomodachi Head + Procedural Face Texture
  headPivot.position.set(0, 0.87, 0);
  torsoPivot.add(headPivot);

  const headRadius = 0.34;
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 512;
  faceCanvas.height = 512;
  drawFaceCanvas(faceCanvas, look, 'smile');
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.anisotropy = options.anisotropy;

  const headGeo = new THREE.SphereGeometry(headRadius, 36, 28, -Math.PI / 2);
  const headMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.64,
    metalness: 0.02,
  });
  const headMesh = new THREE.Mesh(headGeo, headMat);
  if (look.faceShape === 'round') {
    headMesh.scale.set(1.06, 0.96, 1.02);
  } else if (look.faceShape === 'sharp') {
    headMesh.scale.set(0.95, 1.03, 0.97);
  }
  headMesh.castShadow = options.castShadow;
  headPivot.add(headMesh);

  // Tiny 3D nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), skinMat);
  nose.scale.set(0.85, 0.85, 1.15);
  nose.position.set(0, -0.025, headRadius * 0.96);
  headPivot.add(nose);

  // Ears
  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), skinMat);
  earL.scale.set(0.55, 1.0, 0.75);
  earL.position.set(headRadius * 0.94, -0.02, 0);
  const earR = earL.clone();
  earR.position.x = -headRadius * 0.94;
  headPivot.add(earL, earR);

  // 5. Sculpted 3D Hair
  const hairGroup = new THREE.Group();
  headPivot.add(hairGroup);

  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(headRadius * 1.06, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  crown.position.y = 0.01;
  crown.castShadow = options.castShadow;
  hairGroup.add(crown);

  // Back cap
  const backCap = new THREE.Mesh(
    new THREE.SphereGeometry(headRadius * 1.055, 24, 20, Math.PI * 0.55, Math.PI * 0.9, Math.PI * 0.25, Math.PI * 0.55),
    hairMat
  );
  backCap.rotation.y = Math.PI;
  hairGroup.add(backCap);

  // Hair styles
  if (look.hairStyle === 'side_part') {
    // Sleek anime asymmetrical bangs + temple locks (Load signature)
    for (let i = -2; i <= 2; i++) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.23, 8), hairMat);
      bang.rotation.x = Math.PI - 0.18;
      bang.rotation.z = i * 0.14 + 0.12;
      bang.position.set(i * 0.085 + 0.02, 0.2, headRadius * 0.92);
      hairGroup.add(bang);
    }
    const sideL = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.26, 6, 8), hairMat);
    sideL.position.set(headRadius * 0.88, -0.04, 0.14);
    const sideR = sideL.clone();
    sideR.position.x = -headRadius * 0.88;
    hairGroup.add(sideL, sideR);
  } else if (look.hairStyle === 'short_messy') {
    for (let i = 0; i < 6; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 7), hairMat);
      spike.rotation.x = Math.PI - 0.25;
      spike.rotation.z = (i - 2.5) * 0.25;
      spike.position.set((i - 2.5) * 0.085, 0.21, headRadius * 0.92);
      hairGroup.add(spike);
    }
    const topTuft = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 7), hairMat);
    topTuft.position.set(0.04, headRadius * 1.12, 0.02);
    topTuft.rotation.z = -0.3;
    hairGroup.add(topTuft);
  } else if (look.hairStyle === 'long_straight') {
    const frontFringe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.11, 16, 1, false, -0.9, 1.8), hairMat);
    frontFringe.position.set(0, 0.2, 0.12);
    hairGroup.add(frontFringe);

    const longSheet = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.39, 0.62, 18, 1, false, Math.PI * 0.55, Math.PI * 0.9), hairMat);
    longSheet.position.set(0, -0.18, -0.04);
    longSheet.castShadow = options.castShadow;
    hairGroup.add(longSheet);

    const sideLockL = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.42, 6, 8), hairMat);
    sideLockL.position.set(headRadius * 0.86, -0.14, 0.14);
    const sideLockR = sideLockL.clone();
    sideLockR.position.x = -headRadius * 0.86;
    hairGroup.add(sideLockL, sideLockR);
  } else if (look.hairStyle === 'bob') {
    const bobShell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.38, 0.36, 20, 1, false, Math.PI * 0.45, Math.PI * 1.1),
      hairMat
    );
    bobShell.position.set(0, -0.05, -0.02);
    bobShell.castShadow = options.castShadow;
    hairGroup.add(bobShell);
    for (let i = -2; i <= 2; i++) {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 8), hairMat);
      lock.rotation.x = Math.PI - 0.15;
      lock.position.set(i * 0.08, 0.21, headRadius * 0.91);
      hairGroup.add(lock);
    }
  } else if (look.hairStyle === 'twintails') {
    const tieMat = new THREE.MeshStandardMaterial({ color: '#F43F5E', roughness: 0.4 });
    ([-1, 1] as const).forEach((s) => {
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 8, 12), tieMat);
      tie.position.set(s * 0.36, 0.14, -0.05);
      tie.rotation.y = Math.PI / 2;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.56, 12), hairMat);
      tail.rotation.x = Math.PI;
      tail.rotation.z = s * -0.22;
      tail.position.set(s * 0.43, -0.12, -0.08);
      tail.castShadow = options.castShadow;
      hairGroup.add(tie, tail);
    });
    for (let i = -1; i <= 1; i++) {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 8), hairMat);
      lock.rotation.x = Math.PI - 0.15;
      lock.position.set(i * 0.1, 0.21, headRadius * 0.91);
      hairGroup.add(lock);
    }
  } else if (look.hairStyle === 'ponytail') {
    const tie = new THREE.Mesh(
      new THREE.TorusGeometry(0.07, 0.024, 8, 14),
      new THREE.MeshStandardMaterial({ color: '#6366F1', roughness: 0.4 })
    );
    tie.position.set(0, 0.18, -headRadius * 1.03);
    const pony = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.55, 12), hairMat);
    pony.rotation.x = Math.PI + 0.35;
    pony.position.set(0, -0.04, -headRadius * 1.18);
    pony.castShadow = options.castShadow;
    hairGroup.add(tie, pony);
    for (let i = -1; i <= 1; i++) {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.19, 8), hairMat);
      lock.rotation.x = Math.PI - 0.15;
      lock.position.set(i * 0.095, 0.21, headRadius * 0.91);
      hairGroup.add(lock);
    }
  }

  // 6. Accessories
  if (look.accessory === 'right_earring') {
    // Load's signature black obsidian stud & tiny drop on right ear (-X)
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: '#0B0C10',
      roughness: 0.15,
      metalness: 0.82,
    });
    const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), obsidianMat);
    stud.position.set(-headRadius * 1.0, -0.075, 0.015);
    const drop = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.055, 6), obsidianMat);
    drop.rotation.x = Math.PI;
    drop.position.set(-headRadius * 1.0, -0.115, 0.015);
    headPivot.add(stud, drop);
  } else if (look.accessory === 'glasses') {
    const rimMat = new THREE.MeshStandardMaterial({
      color: '#1F2937',
      metalness: 0.65,
      roughness: 0.25,
    });
    const rimL = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.011, 8, 20), rimMat);
    rimL.position.set(0.1, 0.01, headRadius * 1.02);
    const rimR = rimL.clone();
    rimR.position.x = -0.1;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.012), rimMat);
    bridge.position.set(0, 0.015, headRadius * 1.02);
    headPivot.add(rimL, rimR, bridge);
  } else if (look.accessory === 'headphones') {
    const hpMat = new THREE.MeshStandardMaterial({ color: '#18181B', roughness: 0.35, metalness: 0.45 });
    const accentHp = new THREE.MeshStandardMaterial({ color: '#A78BFA', roughness: 0.4 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(headRadius * 1.12, 0.026, 10, 24, Math.PI), hpMat);
    band.position.y = 0.03;
    const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16), accentHp);
    cupL.rotation.z = Math.PI / 2;
    cupL.position.set(headRadius * 1.06, -0.01, 0);
    const cupR = cupL.clone();
    cupR.position.x = -headRadius * 1.06;
    headPivot.add(band, cupL, cupR);
  } else if (look.accessory === 'beret') {
    const beretMat = new THREE.MeshStandardMaterial({ color: '#B4536B', roughness: 0.85 });
    const beretCap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14), beretMat);
    beretCap.scale.set(1.12, 0.38, 1.12);
    beretCap.position.set(0.05, headRadius * 0.92, -0.02);
    beretCap.rotation.z = -0.22;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.06, 8), beretMat);
    stem.position.set(0.07, headRadius * 1.04, -0.02);
    headPivot.add(beretCap, stem);
  }

  let currentExpr: CharacterExpression = 'smile';
  const setExpression = (expr: CharacterExpression) => {
    if (expr === currentExpr) return;
    currentExpr = expr;
    drawFaceCanvas(faceCanvas, look, expr);
    faceTex.needsUpdate = true;
  };

  return {
    root,
    bodyGroup,
    headPivot,
    torsoPivot,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    contactShadow,
    headAnchorLocalY: 1.82 * hScale,
    handLinkAnchorLocal: new THREE.Vector3(0.3 * hScale, 0.72 * hScale, 0),
    isPhotoStandee: false,
    setExpression,
  };
}

export function buildDreamIslandEnvironment(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): DreamIslandRig {
  const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isSoftwareGl ? 2 : 8);
  const castShadow = !isSoftwareGl;

  // 1. Environment & Coastal Atmosphere
  const skyColor = new THREE.Color('#CBE9FF');
  scene.background = skyColor;
  scene.fog = new THREE.FogExp2('#CBE9FF', 0.015);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.72;

  // Lighting: Warm Sunlight + Cool Sky/Grass Hemisphere
  const hemi = new THREE.HemisphereLight('#E0F2FE', '#6B9B64', 0.82);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#FFF3D6', 1.9);
  sun.position.set(11, 18, 12);
  sun.castShadow = castShadow;
  if (castShadow) {
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 42;
    sun.shadow.camera.left = -13;
    sun.shadow.camera.right = 13;
    sun.shadow.camera.top = 13;
    sun.shadow.camera.bottom = -13;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.025;
  }
  scene.add(sun);

  // 2. Expansive Horizon Ocean (extends deep into fog)
  const waterTex = createWaterTexture(anisotropy);
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: '#63CBEB',
    roughness: 0.22,
    metalness: 0.08,
    envMapIntensity: 1.15,
  });
  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), waterMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.y = -0.42;
  waterMesh.receiveShadow = castShadow;
  scene.add(waterMesh);

  // 3. Sandy Coastal Rim + Grassy Tomodachi Island Plateau
  const sandMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(11.6, 12.6, 0.52, 48),
    new THREE.MeshStandardMaterial({ color: '#F5DFB5', roughness: 0.88 })
  );
  sandMesh.position.y = -0.26;
  sandMesh.receiveShadow = castShadow;
  scene.add(sandMesh);

  const grassTex = createGrassTexture(anisotropy);
  const grassIsland = new THREE.Mesh(
    new THREE.CylinderGeometry(9.6, 10.3, 0.36, 48),
    new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.86 })
  );
  grassIsland.position.y = -0.17;
  grassIsland.receiveShadow = castShadow;
  scene.add(grassIsland);

  // Central Cobblestone Town Plaza
  const cobbleTex = createCobbleTexture(anisotropy);
  const plazaDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(4.1, 4.18, 0.045, 36),
    new THREE.MeshStandardMaterial({
      map: cobbleTex,
      roughness: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  plazaDisc.position.set(0, 0.022, 0.3);
  plazaDisc.receiveShadow = castShadow;
  scene.add(plazaDisc);

  // Stepping stone path leading to pier (+Z) & cottage (-X, -Z)
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#EDE2D3', roughness: 0.78 });
  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.04, 14), stoneMat);
    step.position.set(0.1 * (i % 2 === 0 ? 1 : -1), 0.025, 4.7 + i * 1.15);
    step.receiveShadow = castShadow;
    scene.add(step);
  }

  // 4. Wooden Pier Jutting Over Water (+Z waterfront)
  const woodTex = createWoodPlankTexture(anisotropy);
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.75 });
  const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 4.6), woodMat);
  pierDeck.position.set(0, 0.06, 10.5);
  pierDeck.castShadow = castShadow;
  pierDeck.receiveShadow = castShadow;
  scene.add(pierDeck);

  const postMat = new THREE.MeshStandardMaterial({ color: '#7D5434', roughness: 0.8 });
  [
    [-1.02, 8.6],
    [1.02, 8.6],
    [-1.02, 12.5],
    [1.02, 12.5],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 1.05, 10), postMat);
    post.position.set(px, 0.02, pz);
    post.castShadow = castShadow;
    scene.add(post);
  });

  // 5. Cozy Tomodachi Pastel Bungalow Cottage (-3.8, 0, -4.1)
  const cottage = new THREE.Group();
  cottage.position.set(-4.0, 0, -4.3);
  cottage.rotation.y = 0.42;
  scene.add(cottage);

  const wallMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 2.3, 2.9),
    new THREE.MeshStandardMaterial({ color: '#FFF7EB', roughness: 0.78 })
  );
  wallMesh.position.y = 1.15;
  wallMesh.castShadow = castShadow;
  wallMesh.receiveShadow = castShadow;
  cottage.add(wallMesh);

  const roofMesh = new THREE.Mesh(
    new THREE.ConeGeometry(2.75, 1.45, 4),
    new THREE.MeshStandardMaterial({ color: '#E07A5F', roughness: 0.68 })
  );
  roofMesh.position.y = 2.95;
  roofMesh.rotation.y = Math.PI / 4;
  roofMesh.castShadow = castShadow;
  cottage.add(roofMesh);

  const chimney = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.9, 0.45),
    new THREE.MeshStandardMaterial({ color: '#C9B39E', roughness: 0.85 })
  );
  chimney.position.set(0.95, 3.1, -0.5);
  chimney.castShadow = castShadow;
  cottage.add(chimney);

  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.35, 0.08),
    new THREE.MeshStandardMaterial({ color: '#8C5E3C', roughness: 0.7 })
  );
  door.position.set(-0.55, 0.68, 1.46);
  cottage.add(door);

  const porchStep = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.14, 0.55),
    new THREE.MeshStandardMaterial({ color: '#DCD0C0', roughness: 0.82 })
  );
  porchStep.position.set(-0.55, 0.07, 1.72);
  porchStep.receiveShadow = castShadow;
  cottage.add(porchStep);

  const winFrameMat = new THREE.MeshStandardMaterial({ color: '#6D4C3D', roughness: 0.7 });
  const winGlowMat = new THREE.MeshStandardMaterial({
    color: '#FEF3C7',
    emissive: '#FDE68A',
    emissiveIntensity: 0.45,
    roughness: 0.25,
  });
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.72, 0.08), winFrameMat);
  winFrame.position.set(0.75, 1.25, 1.46);
  const winPane = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.58, 0.1), winGlowMat);
  winPane.position.set(0.75, 1.25, 1.47);
  cottage.add(winFrame, winPane);

  // 6. Park Bench + Vintage Street Lamp (+3.2, 0, -1.6)
  const benchGroup = new THREE.Group();
  benchGroup.position.set(3.25, 0, -1.4);
  benchGroup.rotation.y = -0.68;
  scene.add(benchGroup);

  const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 0.56), woodMat);
  benchSeat.position.y = 0.45;
  benchSeat.castShadow = castShadow;
  const benchBack = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.46, 0.09), woodMat);
  benchBack.position.set(0, 0.75, -0.23);
  benchBack.rotation.x = -0.12;
  benchBack.castShadow = castShadow;
  const ironMat = new THREE.MeshStandardMaterial({ color: '#27272A', metalness: 0.72, roughness: 0.35 });
  [-0.72, 0.72].forEach((bx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.45, 0.5), ironMat);
    leg.position.set(bx, 0.225, 0);
    leg.castShadow = castShadow;
    benchGroup.add(leg);
  });
  benchGroup.add(benchSeat, benchBack);

  const lampGroup = new THREE.Group();
  lampGroup.position.set(3.85, 0, 1.55);
  scene.add(lampGroup);
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.75, 10), ironMat);
  lampPole.position.y = 1.38;
  lampPole.castShadow = castShadow;
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: '#FFFBEB',
    emissive: '#FDE047',
    emissiveIntensity: 0.7,
    roughness: 0.2,
  });
  const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), lampBulbMat);
  lampHead.position.y = 2.86;
  const lampCap = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.18, 12), ironMat);
  lampCap.position.y = 3.06;
  lampGroup.add(lampPole, lampHead, lampCap);

  // 7. Multi-part Stylized Trees (with sakura & emerald variations)
  const treeSpecs: Array<{ x: number; z: number; scale: number; sakura?: boolean }> = [
    { x: -6.8, z: 1.5, scale: 1.05, sakura: true },
    { x: -6.2, z: -2.0, scale: 0.92 },
    { x: 6.4, z: -3.2, scale: 1.1, sakura: true },
    { x: 6.8, z: 2.8, scale: 0.95 },
    { x: 2.4, z: -6.2, scale: 1.08 },
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#7D5434', roughness: 0.85 });
  treeSpecs.forEach((spec, idx) => {
    const tree = new THREE.Group();
    tree.position.set(spec.x, 0, spec.z);
    tree.scale.setScalar(spec.scale);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.27, 1.55, 10), trunkMat);
    trunk.position.y = 0.77;
    trunk.castShadow = castShadow;
    tree.add(trunk);

    const leafColor = spec.sakura ? '#FBB6CE' : idx % 2 === 0 ? '#57B86A' : '#4BA85E';
    const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.82 });
    const puff1 = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), leafMat);
    puff1.position.set(0, 2.05, 0);
    puff1.scale.y = 0.86;
    puff1.castShadow = castShadow;
    const puff2 = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 10), leafMat);
    puff2.position.set(0.45, 1.85, 0.25);
    puff2.castShadow = castShadow;
    const puff3 = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 10), leafMat);
    puff3.position.set(-0.42, 1.9, -0.22);
    puff3.castShadow = castShadow;
    tree.add(puff1, puff2, puff3);

    scene.add(tree);
  });

  // 8. Instanced Wildflowers Scattered Around Island Perimeter
  const flowerCount = 48;
  const flowerGeo = new THREE.CylinderGeometry(0.11, 0.05, 0.14, 7);
  const flowerMat = new THREE.MeshStandardMaterial({ roughness: 0.75 });
  const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  const dummy = new THREE.Object3D();
  const palette = [
    new THREE.Color('#F472B6'),
    new THREE.Color('#FACC15'),
    new THREE.Color('#A78BFA'),
    new THREE.Color('#FB7185'),
    new THREE.Color('#FFFFFF'),
  ];
  for (let i = 0; i < flowerCount; i++) {
    const angle = (i / flowerCount) * Math.PI * 2 + (i % 3) * 0.18;
    const radius = 4.9 + (i % 5) * 0.82;
    const fx = Math.cos(angle) * radius;
    const fz = Math.sin(angle) * radius;
    // Leave waterfront pier approach clear
    if (fz > 4.2 && Math.abs(fx) < 1.8) {
      dummy.position.set(-5.2, 0.06, -0.5 + (i % 4) * 0.45);
    } else {
      dummy.position.set(fx, 0.07, fz);
    }
    dummy.rotation.y = i * 0.7;
    const s = 0.75 + (i % 4) * 0.18;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    flowers.setMatrixAt(i, dummy.matrix);
    flowers.setColorAt(i, palette[i % palette.length]);
  }
  flowers.instanceMatrix.needsUpdate = true;
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  flowers.computeBoundingSphere();
  scene.add(flowers);

  // 9. Fluffy 3D Floating Sky Clouds
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.95 });
  [
    [-8, 7.5, -14],
    [9, 8.2, -16],
    [1, 9.0, -20],
  ].forEach(([cx, cy, cz]) => {
    const cl = new THREE.Group();
    cl.position.set(cx, cy, cz);
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 10), cloudMat);
    const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 10), cloudMat);
    c2.position.set(1.0, -0.15, 0.1);
    const c3 = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10), cloudMat);
    c3.position.set(-0.95, -0.18, 0);
    cl.add(c1, c2, c3);
    cloudGroup.add(cl);
  });
  scene.add(cloudGroup);

  // 10. Floating 3D Heart Prop (visible when holding hands!)
  const heartProp = new THREE.Group();
  const heartMat = new THREE.MeshStandardMaterial({
    color: '#FB7185',
    emissive: '#F43F5E',
    emissiveIntensity: 0.35,
    roughness: 0.3,
  });
  const lobeL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), heartMat);
  lobeL.position.set(-0.08, 0.06, 0);
  const lobeR = lobeL.clone();
  lobeR.position.x = 0.08;
  const heartTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.24, 12), heartMat);
  heartTip.rotation.x = Math.PI;
  heartTip.position.set(0, -0.06, 0);
  heartProp.add(lobeL, lobeR, heartTip);
  heartProp.visible = false;
  scene.add(heartProp);

  return {
    waterMesh,
    cloudGroup,
    heartProp,
    lampBulbMat,
    benchSeatWorld: new THREE.Vector3(3.0, 0, -1.2),
    pierTipWorld: new THREE.Vector3(0, 0, 11.4),
    cottageDoorWorld: new THREE.Vector3(-3.3, 0, -2.1),
    pmremGenerator,
    envRT,
  };
}
