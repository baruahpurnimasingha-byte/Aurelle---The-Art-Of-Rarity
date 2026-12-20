import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { detectWebGL, prefersReducedMotion } from '../lib/webgl';
import { MEDIA_MANIFEST } from '../data/manifest';

export type BoxPhase = 'idle' | 'opening' | 'coalescing' | 'illuminated';

interface RingBoxIntro3DProps {
  replayToken: number;
  zoomingOut?: boolean;
  onPhaseChange?: (phase: BoxPhase) => void;
  onBoxClick?: () => void;
  onRingClick?: () => void;
  onZoomComplete?: () => void;
}

/**
 * Generates a subtle procedural plush micro-velvet bump canvas texture.
 */
function createVelvetTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 112 + Math.floor(Math.random() * 44);
    img.data[i] = n;
    img.data[i + 1] = n;
    img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Soft pleated ivory silk satin lining texture for the inside dome of the lid.
 */
function createSatinTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size * 0.62);
  grad.addColorStop(0, '#fbf5ea');
  grad.addColorStop(0.65, '#ece2d0');
  grad.addColorStop(1, '#d3c5ae');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(size / 2 + Math.cos(angle) * 24, size / 2 + Math.sin(angle) * 24);
    ctx.lineTo(size / 2 + Math.cos(angle) * 165, size / 2 + Math.sin(angle) * 165);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedCoutureShape(w: number, d: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  s.moveTo(-hw + r, -hd);
  s.quadraticCurveTo(0, -hd - 0.16, hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.quadraticCurveTo(hw + 0.16, 0, hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.quadraticCurveTo(0, hd + 0.16, -hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.quadraticCurveTo(-hw - 0.16, 0, -hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

function createInnerHolePath(w: number, d: number, r: number): THREE.Path {
  const p = new THREE.Path();
  const hw = w / 2;
  const hd = d / 2;
  p.moveTo(-hw + r, -hd);
  p.quadraticCurveTo(0, -hd - 0.08, hw - r, -hd);
  p.quadraticCurveTo(hw, -hd, hw, -hd + r);
  p.quadraticCurveTo(hw + 0.08, 0, hw, hd - r);
  p.quadraticCurveTo(hw, hd, hw - r, hd);
  p.quadraticCurveTo(0, hd + 0.08, -hw + r, hd);
  p.quadraticCurveTo(-hw, hd, -hw, hd - r);
  p.quadraticCurveTo(-hw - 0.08, 0, -hw, -hd + r);
  p.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return p;
}

function createBrilliantDiamond(
  radius: number,
  crownH: number,
  pavilionD: number,
  sides = 14
): THREE.BufferGeometry {
  const positions: number[] = [];
  const tableR = radius * 0.56;
  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number]
  ) => {
    positions.push(...a, ...b, ...c);
  };

  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2;
    const a1 = ((i + 1) / sides) * Math.PI * 2;
    const am = ((i + 0.5) / sides) * Math.PI * 2;

    const t0: [number, number, number] = [Math.cos(a0) * tableR, crownH, Math.sin(a0) * tableR];
    const t1: [number, number, number] = [Math.cos(a1) * tableR, crownH, Math.sin(a1) * tableR];
    const g0: [number, number, number] = [Math.cos(a0) * radius, 0, Math.sin(a0) * radius];
    const g1: [number, number, number] = [Math.cos(a1) * radius, 0, Math.sin(a1) * radius];
    const gm: [number, number, number] = [
      Math.cos(am) * radius * 0.995,
      -0.015,
      Math.sin(am) * radius * 0.995,
    ];

    pushTri([0, crownH, 0], t1, t0);
    pushTri(t0, t1, gm);
    pushTri(t0, gm, g0);
    pushTri(t1, g1, gm);
    pushTri(g0, gm, [0, -pavilionD, 0]);
    pushTri(gm, g1, [0, -pavilionD, 0]);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Interactive 3D Liquid-Energy Ring Coalescence Movie inside a sculpted velvet box:
 * 1. Click the illuminated closed velvet case -> dome lid opens smoothly.
 * 2. Flowing ribbons of water-gold energy swirl upward while the ring's platinum shank,
 *    champagne inlay, halo collar, six claw prongs, and central diamond drift together
 *    like liquid energy and fuse seamlessly into a glowing solitaire ring (+5% bigger!).
 * 3. Click the illuminated ring (or scroll/pinch) to zoom through the diamond into the front page.
 */
export const RingBoxIntro3D: React.FC<RingBoxIntro3DProps> = ({
  replayToken,
  zoomingOut = false,
  onPhaseChange,
  onBoxClick,
  onRingClick,
  onZoomComplete,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  const animRef = useRef({
    opened: false,
    elapsed: 0, // seconds since box was clicked open
    idleClock: 0,
    lastPhase: 'idle' as BoxPhase,
    pointerX: 0,
    pointerY: 0,
    dragOffsetY: 0,
    dragOffsetX: 0,
    zoomProgress: 0,
    zoomDone: false,
  });

  const onPhaseRef = useRef(onPhaseChange);
  onPhaseRef.current = onPhaseChange;
  const onBoxClickRef = useRef(onBoxClick);
  onBoxClickRef.current = onBoxClick;
  const onRingClickRef = useRef(onRingClick);
  onRingClickRef.current = onRingClick;
  const zoomingOutRef = useRef(zoomingOut);
  zoomingOutRef.current = zoomingOut;
  const onZoomCompleteRef = useRef(onZoomComplete);
  onZoomCompleteRef.current = onZoomComplete;

  useEffect(() => {
    animRef.current.opened = false;
    animRef.current.elapsed = 0;
    animRef.current.lastPhase = 'idle';
    animRef.current.zoomProgress = 0;
    animRef.current.zoomDone = false;
    onPhaseRef.current?.('idle');
  }, [replayToken]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const webgl = detectWebGL();
    if (!webgl.supported) {
      setFallback(true);
      onPhaseRef.current?.('illuminated');
      return;
    }

    const isSoftwareGl = webgl.isSoftwareGl;
    const reduced = prefersReducedMotion();
    if (reduced) {
      animRef.current.opened = true;
      animRef.current.elapsed = 7.0;
      onPhaseRef.current?.('illuminated');
    }

    let disposed = false;
    let frameId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      onPhaseRef.current?.('illuminated');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 560);
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) {
        setFallback(true);
        onPhaseRef.current?.('illuminated');
      }
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 800) / (container.clientHeight || 560),
      0.1,
      50
    );
    camera.position.set(0, 2.38, 6.0);
    camera.lookAt(0, 0.45, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xdce6fa, 0x1d1610, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.8);
    keyLight.position.set(3.8, 6.4, 4.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9ddff, 2.1);
    rimLight.position.set(-4.2, 3.8, -3.5);
    scene.add(rimLight);

    const innerBoxLight = new THREE.PointLight(0xffe0a8, 0.8, 8.5, 2);
    innerBoxLight.position.set(0, 0.85, 0.2);
    scene.add(innerBoxLight);

    // Radiance flash at the moment all ring elements coalesce together
    const fusionLight = new THREE.PointLight(0xfff4d6, 0.0, 12.0, 2);
    fusionLight.position.set(0, 1.8, 0.5);
    scene.add(fusionLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff8ec, 4.8, 4.6, 2.4);
      softbox.position.set(0, 4.8, 1.5);
      softbox.lookAt(0, 0.6, 0);
      scene.add(softbox);
    }

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const velvetBump = track(createVelvetTexture());
    const satinMap = track(createSatinTexture());

    const outerVelvetMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x1c1514,
        roughness: 0.9,
        metalness: 0.02,
        bumpMap: velvetBump,
        bumpScale: 0.015,
        sheen: 1.0,
        sheenRoughness: 0.54,
        sheenColor: new THREE.Color(0x5a4337),
      })
    );

    const innerVelvetMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x241c18,
        roughness: 0.94,
        metalness: 0.02,
        bumpMap: velvetBump,
        bumpScale: 0.012,
        sheen: 1.0,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color(0x6c5342),
      })
    );

    const satinLiningMat = track(
      new THREE.MeshPhysicalMaterial({
        map: satinMap,
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.06,
        sheen: 1.0,
        sheenRoughness: 0.3,
        sheenColor: new THREE.Color(0xfff6e6),
      })
    );

    const brassTrimMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xd5b473,
        metalness: 0.95,
        roughness: 0.2,
        clearcoat: 0.55,
      })
    );

    const claspMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe3c382,
        metalness: 0.96,
        roughness: 0.16,
        emissive: new THREE.Color(0xc79a4b),
        emissiveIntensity: 0.25,
      })
    );

    const platinumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xf0f3f8,
        metalness: 0.97,
        roughness: 0.08,
        clearcoat: 0.8,
        clearcoatRoughness: 0.06,
      })
    );

    const diamondMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.05,
        roughness: 0.012,
        ior: 2.4,
        iridescence: 0.96,
        iridescenceIOR: 1.48,
        transmission: isSoftwareGl ? 0 : 0.95,
        transparent: true,
        opacity: isSoftwareGl ? 0.92 : 1,
        thickness: 2.0,
        attenuationColor: new THREE.Color(0xdce8ff),
        attenuationDistance: 2.6,
        clearcoat: 1.0,
        clearcoatRoughness: 0.01,
        flatShading: true,
        envMapIntensity: 2.9,
      })
    );

    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, -0.35, 0);
    scene.add(stageGroup);

    const floorShadowGeo = track(new THREE.CircleGeometry(2.7, 56));
    const floorShadowMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x050404,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      })
    );
    const floorShadow = new THREE.Mesh(floorShadowGeo, floorShadowMat);
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = -0.02;
    stageGroup.add(floorShadow);

    // === 1. SCULPTED ROUNDED COUTURE BOX BASE ===
    const boxW = 2.46;
    const boxD = 2.24;
    const cornerR = 0.6;
    const baseWallShape = createRoundedCoutureShape(boxW, boxD, cornerR);
    baseWallShape.holes.push(createInnerHolePath(boxW - 0.36, boxD - 0.36, 0.44));

    const baseWallGeo = track(
      new THREE.ExtrudeGeometry(baseWallShape, {
        depth: 0.66,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.1,
        bevelSegments: 8,
        curveSegments: 24,
      })
    );
    baseWallGeo.rotateX(-Math.PI / 2);

    const baseGroup = new THREE.Group();
    stageGroup.add(baseGroup);

    const baseShell = new THREE.Mesh(baseWallGeo, outerVelvetMat);
    baseShell.position.y = 0.12;
    baseShell.castShadow = true;
    baseShell.receiveShadow = true;
    baseGroup.add(baseShell);

    const floorShape = createRoundedCoutureShape(boxW - 0.1, boxD - 0.1, cornerR - 0.04);
    const floorGeo = track(
      new THREE.ExtrudeGeometry(floorShape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 6,
        curveSegments: 20,
      })
    );
    floorGeo.rotateX(-Math.PI / 2);
    const baseFloor = new THREE.Mesh(floorGeo, outerVelvetMat);
    baseFloor.position.y = 0.04;
    baseGroup.add(baseFloor);

    const rimPoints = baseWallShape.getPoints(64).map((pt) => new THREE.Vector3(pt.x, 0.89, -pt.y));
    const rimCurve = new THREE.CatmullRomCurve3(rimPoints, true);
    const rimTubeGeo = track(new THREE.TubeGeometry(rimCurve, 80, 0.024, 12, true));
    const baseRimTube = new THREE.Mesh(rimTubeGeo, brassTrimMat);
    baseGroup.add(baseRimTube);

    const claspGeo = track(new THREE.SphereGeometry(0.145, 24, 18));
    claspGeo.scale(1.7, 0.66, 0.62);
    const clasp = new THREE.Mesh(claspGeo, claspMat);
    clasp.position.set(0, 0.68, boxD / 2 + 0.24);
    baseGroup.add(clasp);

    // Subtle glowing ring halo around clasp when box is closed & waiting to click
    const claspAuraGeo = track(new THREE.TorusGeometry(0.28, 0.012, 10, 40));
    claspAuraGeo.scale(1.3, 0.72, 1);
    const claspAuraMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xf4d89b,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      })
    );
    const claspAura = new THREE.Mesh(claspAuraGeo, claspAuraMat);
    claspAura.position.set(0, 0.68, boxD / 2 + 0.34);
    baseGroup.add(claspAura);

    const cushionGeo = track(new THREE.CapsuleGeometry(0.32, 1.2, 12, 24));
    cushionGeo.rotateZ(Math.PI / 2);
    cushionGeo.scale(1.0, 0.72, 1.1);
    const frontCushion = new THREE.Mesh(cushionGeo, innerVelvetMat);
    frontCushion.position.set(0, 0.56, 0.42);
    baseGroup.add(frontCushion);
    const backCushion = new THREE.Mesh(cushionGeo, innerVelvetMat);
    backCushion.position.set(0, 0.56, -0.42);
    baseGroup.add(backCushion);

    const cavityPadGeo = track(new THREE.CylinderGeometry(1.0, 1.02, 0.14, 36));
    cavityPadGeo.scale(1.04, 1, 0.94);
    const cavityPad = new THREE.Mesh(cavityPadGeo, innerVelvetMat);
    cavityPad.position.y = 0.28;
    baseGroup.add(cavityPad);

    // === 2. SCULPTED DOMED HINGED LID ===
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.9, -(boxD / 2 + 0.12));
    stageGroup.add(lidPivot);

    const lidShape = createRoundedCoutureShape(boxW, boxD, cornerR);
    const lidGeo = track(
      new THREE.ExtrudeGeometry(lidShape, {
        depth: 0.36,
        bevelEnabled: true,
        bevelThickness: 0.26,
        bevelSize: 0.11,
        bevelSegments: 10,
        curveSegments: 24,
      })
    );
    lidGeo.rotateX(-Math.PI / 2);
    const lidMesh = new THREE.Mesh(lidGeo, outerVelvetMat);
    lidMesh.position.set(0, 0.14, boxD / 2 + 0.12);
    lidMesh.castShadow = true;
    lidPivot.add(lidMesh);

    const lidRimTube = new THREE.Mesh(rimTubeGeo, brassTrimMat);
    lidRimTube.position.set(0, -0.87, boxD / 2 + 0.12);
    lidPivot.add(lidRimTube);

    const liningGeo = track(new THREE.CircleGeometry(0.98, 40));
    liningGeo.scale(1.12, 0.98, 1);
    const satinLining = new THREE.Mesh(liningGeo, satinLiningMat);
    satinLining.rotation.x = Math.PI / 2;
    satinLining.position.set(0, -0.025, boxD / 2 + 0.12);
    lidPivot.add(satinLining);

    const hingeGeo = track(new THREE.CylinderGeometry(0.048, 0.048, 0.34, 16));
    hingeGeo.rotateZ(Math.PI / 2);
    [-0.58, 0.58].forEach((hx) => {
      const hinge = new THREE.Mesh(hingeGeo, brassTrimMat);
      hinge.position.set(hx, 0, 0);
      lidPivot.add(hinge);
    });

    const crestGeo = track(new THREE.RingGeometry(0.24, 0.27, 4));
    crestGeo.rotateX(-Math.PI / 2);
    const crest = new THREE.Mesh(crestGeo, brassTrimMat);
    crest.position.set(0, 0.77, boxD / 2 + 0.12);
    lidPivot.add(crest);

    // === 3. DISASSEMBLED RING ELEMENTS (flow like liquid energy & fuse together!) ===
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 0.85, 0);
    stageGroup.add(ringGroup);

    type RingPart = {
      obj: THREE.Object3D;
      restPos: THREE.Vector3;
      restRot: THREE.Euler;
      startPos: THREE.Vector3;
      startRot: THREE.Euler;
      delay: number;
      swirlRadius: number;
      swirlPhase: number;
    };

    const parts: RingPart[] = [];

    const registerPart = (
      obj: THREE.Object3D,
      startPos: [number, number, number],
      startRot: [number, number, number],
      delay: number,
      swirlRadius: number,
      swirlPhase: number
    ) => {
      ringGroup.add(obj);
      parts.push({
        obj,
        restPos: obj.position.clone(),
        restRot: obj.rotation.clone(),
        startPos: new THREE.Vector3(...startPos),
        startRot: new THREE.Euler(...startRot),
        delay,
        swirlRadius,
        swirlPhase,
      });
    };

    // 1. Platinum Shank
    const shankGeo = track(new THREE.TorusGeometry(0.46, 0.056, 28, 72));
    const shank = new THREE.Mesh(shankGeo, platinumMat);
    shank.position.set(0, 0.08, 0);
    registerPart(shank, [-1.9, -0.55, 0.8], [1.4, -1.2, 0.8], 0.0, 0.85, 0.0);

    // 2. Inner Champagne Gold Inlay Band
    const innerRingGeo = track(new THREE.TorusGeometry(0.408, 0.015, 14, 64));
    const innerRing = new THREE.Mesh(innerRingGeo, brassTrimMat);
    innerRing.position.set(0, 0.08, 0);
    registerPart(innerRing, [1.85, -0.4, -0.6], [-1.1, 1.5, -0.6], 0.08, 0.72, Math.PI * 0.65);

    // 3. Halo Gallery Collar
    const haloRingGeo = track(new THREE.TorusGeometry(0.32, 0.022, 16, 48));
    const haloRing = new THREE.Mesh(haloRingGeo, platinumMat);
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.set(0, 0.68, 0);
    registerPart(haloRing, [0.9, 1.4, -1.1], [0.2, 1.2, 1.4], 0.16, 0.64, Math.PI * 1.1);

    // 4. Lower Gold Seat Collar
    const collarGeo = track(new THREE.TorusGeometry(0.21, 0.02, 14, 40));
    const collar = new THREE.Mesh(collarGeo, brassTrimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.56, 0);
    registerPart(collar, [-1.2, 0.9, 0.9], [0.8, -0.8, 0.5], 0.2, 0.55, Math.PI * 1.6);

    // 5. Six Sculpted Claw Prongs streaming gracefully into position
    const prongGeo = track(new THREE.CylinderGeometry(0.014, 0.024, 0.28, 12));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const prong = new THREE.Mesh(prongGeo, platinumMat);
      prong.position.set(Math.cos(a) * 0.21, 0.66, Math.sin(a) * 0.21);
      prong.rotation.z = -Math.cos(a) * 0.34;
      prong.rotation.x = Math.sin(a) * 0.34;
      registerPart(
        prong,
        [Math.cos(a) * 1.75, -0.2 + (i % 2) * 0.9, Math.sin(a) * 1.75],
        [a, -a * 0.5, 0.9],
        0.12 + i * 0.04,
        0.48,
        a
      );
    }

    // 6. Central Brilliant Diamond descending from luminous sky vortex into the crown
    const diamondGeo = track(createBrilliantDiamond(0.34, 0.16, 0.25, 14));
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.set(0, 0.76, 0);
    registerPart(diamond, [0, 2.35, 0.35], [0.5, 2.8, 0.2], 0.28, 0.22, Math.PI * 0.5);

    // === 4. FLOWING WATER-ENERGY RIBBONS (liquid gold & crystal light filaments) ===
    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(0, 1.45, 0);
    stageGroup.add(ribbonGroup);

    const ribbonConfigs = [
      { radius: 0.95, yScale: 0.72, turns: 2.2, color: 0xf4d898, phase: 0 },
      { radius: 1.22, yScale: 0.85, turns: 1.8, color: 0xdceeff, phase: (Math.PI * 2) / 3 },
      { radius: 0.78, yScale: 0.55, turns: 2.5, color: 0xe6c37b, phase: (Math.PI * 4) / 3 },
    ];
    const ribbonMeshes: THREE.Mesh[] = [];
    const ribbonMats: THREE.MeshBasicMaterial[] = [];

    ribbonConfigs.forEach((cfg) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const angle = u * Math.PI * 2 * cfg.turns + cfg.phase;
        const env = Math.sin(u * Math.PI);
        const r = cfg.radius * (0.28 + 0.72 * env);
        pts.push(new THREE.Vector3(Math.cos(angle) * r, (u - 0.5) * 2.1 * cfg.yScale, Math.sin(angle) * r));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = track(new THREE.TubeGeometry(curve, 64, 0.015, 8, false));
      const mat = track(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      ribbonGroup.add(mesh);
      ribbonMeshes.push(mesh);
      ribbonMats.push(mat);
    });

    // === 5. SPIRALING LIQUID-ENERGY DROPLET PARTICLES (220 luminous motes) ===
    const pCount = 220;
    const pBaseAngles = new Float32Array(pCount);
    const pBaseRadii = new Float32Array(pCount);
    const pBaseHeights = new Float32Array(pCount);
    const pSpeeds = new Float32Array(pCount);
    const pPositions = new Float32Array(pCount * 3);

    for (let i = 0; i < pCount; i++) {
      pBaseAngles[i] = Math.random() * Math.PI * 2;
      pBaseRadii[i] = 0.55 + Math.random() * 1.95;
      pBaseHeights[i] = (Math.random() - 0.5) * 2.4;
      pSpeeds[i] = 0.55 + Math.random() * 1.1;
      pPositions[i * 3] = Math.cos(pBaseAngles[i]) * pBaseRadii[i];
      pPositions[i * 3 + 1] = 1.2 + pBaseHeights[i];
      pPositions[i * 3 + 2] = Math.sin(pBaseAngles[i]) * pBaseRadii[i];
    }

    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = track(
      new THREE.PointsMaterial({
        color: 0xf4dc9f,
        size: 0.036,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(pGeo, pMat);
    stageGroup.add(particles);

    // Subtle expanding ripple halo ring at fusion moment
    const rippleGeo = track(new THREE.TorusGeometry(0.75, 0.016, 12, 64));
    const rippleMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xfff0c8,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const rippleRing = new THREE.Mesh(rippleGeo, rippleMat);
    rippleRing.position.set(0, 1.72, 0);
    stageGroup.add(rippleRing);

    // Pointer/touch drag & click handling
    let dragging = false;
    let startDragX = 0;
    let startDragY = 0;
    let movedDrag = false;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startDragX = e.clientX;
      startDragY = e.clientY;
      movedDrag = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      animRef.current.pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      animRef.current.pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      if (dragging) {
        const dx = e.clientX - startDragX;
        const dy = e.clientY - startDragY;
        if (Math.hypot(dx, dy) > 7) movedDrag = true;
        animRef.current.dragOffsetY = THREE.MathUtils.clamp(dx * 0.0068, -0.9, 0.9);
        animRef.current.dragOffsetX = THREE.MathUtils.clamp(dy * 0.0045, -0.35, 0.35);
      }
    };

    const onPointerUp = () => {
      if (dragging && !movedDrag && !zoomingOutRef.current) {
        if (!animRef.current.opened) {
          animRef.current.opened = true;
          animRef.current.elapsed = 0.01;
          onBoxClickRef.current?.();
        } else if (animRef.current.lastPhase === 'illuminated') {
          onRingClickRef.current?.();
        }
      }
      dragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOutQuart = (x: number) =>
      x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;

    let lastTime = performance.now();
    let stageRotX = 0.08;
    let stageRotY = -0.18;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      animRef.current.idleClock += dt;
      const idleT = animRef.current.idleClock;

      if (animRef.current.opened && !reduced) {
        animRef.current.elapsed += dt;
      }
      const t = animRef.current.elapsed;

      // Determine exhibition box phase
      let phase: BoxPhase = 'idle';
      if (animRef.current.opened) {
        if (t >= 4.85) phase = 'illuminated';
        else if (t >= 1.55) phase = 'coalescing';
        else phase = 'opening';
      }

      if (phase !== animRef.current.lastPhase) {
        animRef.current.lastPhase = phase;
        onPhaseRef.current?.(phase);
      }

      // Trigger zoom portal when entering main front page (~1.25s proper duration)
      if (zoomingOutRef.current && !animRef.current.zoomDone) {
        animRef.current.zoomProgress = Math.min(1, animRef.current.zoomProgress + dt * 0.85);
      }
      const zP = easeInOutQuart(animRef.current.zoomProgress);

      // Gentle inviting glow pulse on the closed velvet box clasp
      const idlePulse = 0.5 + 0.5 * Math.sin(idleT * 2.4);
      claspMat.emissiveIntensity = animRef.current.opened ? 0.1 : 0.25 + idlePulse * 0.95;
      claspAuraMat.opacity = animRef.current.opened ? 0.0 : 0.28 + idlePulse * 0.52;
      claspAura.scale.setScalar(1.0 + idlePulse * 0.22);

      // 1. Dome lid opens smoothly (0 -> 1.75s)
      const lidProg = animRef.current.opened ? THREE.MathUtils.clamp(t / 1.75, 0, 1) : 0;
      const lidEased = easeInOutQuart(lidProg);
      lidPivot.rotation.x = -lidEased * THREE.MathUtils.degToRad(104);

      innerBoxLight.intensity = THREE.MathUtils.lerp(0.6, 5.4, lidEased) + zP * 9.0;

      // 2. Liquid water-energy ring formation (1.4s -> 4.85s)
      const coalRaw = animRef.current.opened ? THREE.MathUtils.clamp((t - 1.35) / 3.4, 0, 1) : 0;
      const coalBell = Math.sin(coalRaw * Math.PI); // swells during swirl, calms cleanly as ring finishes
      const coalFinished = THREE.MathUtils.clamp((t - 4.4) / 0.8, 0, 1);

      // Animate every ring element streaming along curved water-like vortex paths to unite
      const ringReady = animRef.current.opened && t > 1.2;
      ringGroup.visible = ringReady;

      for (const part of parts) {
        const localRaw = THREE.MathUtils.clamp((t - 1.35 - part.delay) / 2.9, 0, 1);
        const eased = easeInOutQuart(localRaw);
        const swirlEnv = Math.sin(localRaw * Math.PI);
        const angle = part.swirlPhase + (1 - eased) * Math.PI * 2.2;

        const x =
          THREE.MathUtils.lerp(part.startPos.x, part.restPos.x, eased) +
          Math.cos(angle) * part.swirlRadius * swirlEnv;
        const y =
          THREE.MathUtils.lerp(part.startPos.y, part.restPos.y, eased) +
          Math.sin(localRaw * Math.PI * 2) * 0.25 * swirlEnv;
        const z =
          THREE.MathUtils.lerp(part.startPos.z, part.restPos.z, eased) +
          Math.sin(angle) * part.swirlRadius * swirlEnv;

        part.obj.position.set(x, y, z);
        part.obj.rotation.set(
          THREE.MathUtils.lerp(part.startRot.x, part.restRot.x, eased),
          THREE.MathUtils.lerp(part.startRot.y, part.restRot.y, eased),
          THREE.MathUtils.lerp(part.startRot.z, part.restRot.z, eased)
        );
      }

      // Whole ring floats up +5% bigger than typical size (1.45 vs 1.38)
      const hoverY = phase === 'illuminated' ? Math.sin((t - 4.85) * 1.55) * 0.065 : 0;
      const ringRise = easeOutCubic(THREE.MathUtils.clamp((t - 1.25) / 2.8, 0, 1));
      ringGroup.position.y = THREE.MathUtils.lerp(0.75, 1.66, ringRise) + hoverY + zP * 0.35;
      ringGroup.scale.setScalar(THREE.MathUtils.lerp(0.88, 1.45, ringRise) + zP * 2.05);

      ringGroup.rotation.y =
        (phase === 'illuminated'
          ? Math.PI * 2 + 0.18 + (t - 4.85) * 0.48
          : THREE.MathUtils.lerp(0.15, Math.PI * 2 + 0.18, ringRise)) +
        animRef.current.dragOffsetY * 1.4;
      ringGroup.rotation.x = THREE.MathUtils.lerp(0.02, 0.22, ringRise) + animRef.current.dragOffsetX;

      // Liquid water-gold energy ribbons swirl richly during formation & whisper softly once formed
      ribbonGroup.rotation.y = idleT * 1.15;
      ribbonGroup.rotation.z = Math.sin(idleT * 0.7) * 0.16;
      ribbonMeshes.forEach((mesh, idx) => {
        const s = 0.65 + 0.45 * coalBell + Math.sin(idleT * 2.0 + idx) * 0.06;
        mesh.scale.set(s, 0.7 + coalBell * 0.55, s);
        mesh.rotation.y = idx * 0.8 + idleT * (0.65 + idx * 0.25);
        ribbonMats[idx].opacity =
          animRef.current.opened
            ? Math.max(0.0, coalBell * 0.78 + coalFinished * (0.09 + 0.04 * Math.sin(idleT * 2 + idx)) + zP * 0.5)
            : 0.0;
      });

      // Spiraling water-energy droplet field
      const posAttr = pGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < pCount; i++) {
        const ang = pBaseAngles[i] + idleT * pSpeeds[i] * (0.55 + coalBell * 1.45);
        const rad = THREE.MathUtils.lerp(pBaseRadii[i], pBaseRadii[i] * 0.42, coalBell * 0.65);
        const h = pBaseHeights[i] * (0.85 + 0.35 * Math.sin(idleT + i)) + 1.5;
        arr[i * 3] = Math.cos(ang) * rad;
        arr[i * 3 + 1] = h;
        arr[i * 3 + 2] = Math.sin(ang) * rad;
      }
      posAttr.needsUpdate = true;
      pMat.opacity = animRef.current.opened
        ? THREE.MathUtils.clamp(coalBell * 0.92 + coalFinished * 0.52 + zP * 0.35, 0, 1)
        : idlePulse * 0.16;
      pMat.size = 0.032 + coalBell * 0.022 + zP * 0.025;

      // Coalescence flash & expanding golden halo ripple at moment ring finishes uniting
      const flashRaw = THREE.MathUtils.clamp((t - 4.15) / 1.15, 0, 1);
      const flashWave = Math.sin(flashRaw * Math.PI);
      fusionLight.intensity = flashWave * 11.0 + zP * 14.0;
      rippleMat.opacity = flashWave * 0.85;
      rippleRing.scale.setScalar(0.5 + flashRaw * 2.4);
      rippleRing.lookAt(camera.position);

      // Gentle camera choreography
      const idleBreathingZ = !animRef.current.opened ? Math.sin(idleT * 1.1) * 0.08 : 0;
      const baseCamY = THREE.MathUtils.lerp(2.48, 1.92, ringRise);
      const baseCamZ = THREE.MathUtils.lerp(6.15, 5.28, ringRise) + idleBreathingZ;
      camera.position.y = THREE.MathUtils.lerp(baseCamY, 2.38, zP);
      camera.position.z = THREE.MathUtils.lerp(baseCamZ, 1.12, zP);
      camera.lookAt(0, THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.42, 0.98, ringRise), 2.15, zP), 0);

      const targetY = animRef.current.pointerX * 0.34 + animRef.current.dragOffsetY;
      const targetX = animRef.current.pointerY * 0.14 + 0.05 + animRef.current.dragOffsetX;
      stageRotY = THREE.MathUtils.damp(stageRotY, targetY * (1 - zP), 4.5, dt);
      stageRotX = THREE.MathUtils.damp(stageRotX, targetX * (1 - zP), 4.5, dt);
      stageGroup.rotation.set(stageRotX, stageRotY, 0);

      renderer.render(scene, camera);

      if (animRef.current.zoomProgress >= 1 && !animRef.current.zoomDone) {
        animRef.current.zoomDone = true;
        onZoomCompleteRef.current?.();
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      for (const d of disposables) d.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        onClick={onRingClick}
        className="relative w-full h-full flex items-center justify-center bg-transparent cursor-pointer"
      >
        <img
          src={MEDIA_MANIFEST.heroRing.src}
          alt={MEDIA_MANIFEST.heroRing.alt}
          referrerPolicy="no-referrer"
          className="w-full max-w-xl aspect-[16/10] object-cover flow-soft animate-photo-crossfade"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{ touchAction: 'none' }}
      className="w-full h-full cursor-pointer select-none"
      aria-label="Sculpted velvet jewellery box that opens on click, forming a glowing diamond ring from flowing liquid energy"
      role="img"
    />
  );
};
