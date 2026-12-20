import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, Sun, Play, Pause } from 'lucide-react';
import type { GemstoneProfile, GemstoneCutStyle } from '../data/gemstones';
import { detectWebGL, prefersReducedMotion } from '../lib/webgl';
import { JewelleryPlate } from './JewelleryPlate';

interface GemstoneViewer3DProps {
  gemstone: GemstoneProfile;
}

function buildCrystalGeometry(cut: GemstoneCutStyle): THREE.BufferGeometry {
  switch (cut) {
    case 'sphere':
      return new THREE.SphereGeometry(0.95, 48, 36);
    case 'cabochon': {
      const geo = new THREE.SphereGeometry(1.0, 42, 28, 0, Math.PI * 2, 0, Math.PI * 0.56);
      geo.scale(0.92, 0.9, 1.12);
      return geo;
    }
    case 'octagonal':
    case 'asscher': {
      const geo = new THREE.CylinderGeometry(
        cut === 'asscher' ? 0.85 : 0.72,
        0.96,
        0.62,
        8,
        1
      );
      if (cut === 'octagonal') geo.scale(0.86, 1, 1.18);
      geo.rotateY(Math.PI / 8);
      return geo;
    }
    case 'trillion':
      return new THREE.OctahedronGeometry(1.05, 0);
    case 'marquise': {
      const geo = new THREE.OctahedronGeometry(0.98, 1);
      geo.scale(0.62, 0.75, 1.38);
      return geo;
    }
    case 'pear': {
      const pts = [
        new THREE.Vector2(0.001, -1.1),
        new THREE.Vector2(0.65, -0.35),
        new THREE.Vector2(0.78, 0.12),
        new THREE.Vector2(0.45, 0.72),
        new THREE.Vector2(0.001, 1.18),
      ];
      return new THREE.LatheGeometry(pts, 12);
    }
    case 'oval': {
      const geo = new THREE.DodecahedronGeometry(0.96, 0);
      geo.scale(0.82, 0.68, 1.24);
      return geo;
    }
    case 'cushion': {
      const geo = new THREE.BoxGeometry(1.38, 0.72, 1.38, 2, 1, 2);
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const factor = 1 - 0.18 * (v.x * v.x + v.z * v.z) / 1.8;
        v.y *= factor;
        if (Math.abs(v.y) < 0.15) {
          v.x *= 1.08;
          v.z *= 1.08;
        }
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    }
    case 'brilliant':
    default: {
      // Multi-faceted brilliant cut crown + pavilion
      const positions: number[] = [];
      const sides = 12;
      const r = 1.02;
      const tR = 0.56;
      const tY = 0.44;
      const cY = -0.82;
      const push = (a: [number, number, number], b: [number, number, number], c: [number, number, number]) => {
        positions.push(...a, ...b, ...c);
      };
      for (let i = 0; i < sides; i++) {
        const a0 = (i / sides) * Math.PI * 2;
        const a1 = ((i + 1) / sides) * Math.PI * 2;
        const t0: [number, number, number] = [Math.cos(a0) * tR, tY, Math.sin(a0) * tR];
        const t1: [number, number, number] = [Math.cos(a1) * tR, tY, Math.sin(a1) * tR];
        const g0: [number, number, number] = [Math.cos(a0) * r, 0, Math.sin(a0) * r];
        const g1: [number, number, number] = [Math.cos(a1) * r, 0, Math.sin(a1) * r];
        push([0, tY, 0], t1, t0);
        push(t0, t1, g0);
        push(t1, g1, g0);
        push(g0, g1, [0, cY, 0]);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.computeVertexNormals();
      return geo;
    }
  }
}

/**
 * Interactive Three.js WebGL Gemstone Specimen Viewer.
 * Supports drag/touch rotation, zoom, light-angle control, auto-rotation, and reset.
 * Consolidates controls into a clean bottom bar leaving the specimen 100% unobstructed.
 */
export const GemstoneViewer3D: React.FC<GemstoneViewer3DProps> = ({ gemstone }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(4.6);
  const [lightAngle, setLightAngle] = useState(38);
  const [controlsOpen, setControlsOpen] = useState(true);

  const stateRef = useRef({
    autoRotate: true,
    zoom: 4.6,
    lightAngle: 38,
    rotX: 0.35,
    rotY: 0.45,
    targetRotX: 0.35,
    targetRotY: 0.45,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const sceneObjsRef = useRef<{
    gemMesh: THREE.Mesh | null;
    gemMat: THREE.MeshPhysicalMaterial | null;
    metalMat: THREE.MeshPhysicalMaterial | null;
    keyLight: THREE.DirectionalLight | null;
    isSoftwareGl: boolean;
  }>({
    gemMesh: null,
    gemMat: null,
    metalMat: null,
    keyLight: null,
    isSoftwareGl: false,
  });

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.zoom = zoom;
  }, [zoom]);

  useEffect(() => {
    stateRef.current.lightAngle = lightAngle;
  }, [lightAngle]);

  // Swap specimen geometry & PBR optical material smoothly when selected gemstone changes
  useEffect(() => {
    const objs = sceneObjsRef.current;
    if (!objs.gemMesh || !objs.gemMat || !objs.metalMat) return;

    const oldGeo = objs.gemMesh.geometry;
    objs.gemMesh.geometry = buildCrystalGeometry(gemstone.cutStyle);
    oldGeo.dispose();

    const p = gemstone.renderParams;
    objs.gemMat.color.setHex(p.color);
    objs.gemMat.attenuationColor.setHex(p.attenuationColor);
    objs.gemMat.roughness = p.roughness;
    objs.gemMat.metalness = p.metalness;
    objs.gemMat.ior = p.ior;
    objs.gemMat.iridescence = p.iridescence;
    objs.gemMat.clearcoat = p.clearcoat;
    objs.gemMat.emissive.setHex(p.emissive);
    objs.gemMat.emissiveIntensity = p.emissiveIntensity;
    objs.gemMat.flatShading =
      gemstone.cutStyle !== 'sphere' && gemstone.cutStyle !== 'cabochon';
    objs.gemMat.transmission = objs.isSoftwareGl ? 0 : p.transmission;
    objs.gemMat.opacity = objs.isSoftwareGl ? (p.transmission > 0.4 ? 0.85 : 1) : 1;
    objs.gemMat.needsUpdate = true;

    objs.metalMat.color.set(gemstone.metalHex);
  }, [gemstone]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const webgl = detectWebGL();
    if (!webgl.supported) {
      setFallback(true);
      return;
    }

    const isSoftwareGl = webgl.isSoftwareGl;
    const reduced = prefersReducedMotion();
    sceneObjsRef.current.isSoftwareGl = isSoftwareGl;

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
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 640) / (container.clientHeight || 480),
      0.1,
      50
    );
    camera.position.set(0, 0.75, stateRef.current.zoom);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xeef3ff, 0x201a14, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.9);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8d9ff, 1.8);
    rimLight.position.set(-4, 2.2, -3.5);
    scene.add(rimLight);

    const p = gemstone.renderParams;
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: p.color,
      attenuationColor: new THREE.Color(p.attenuationColor),
      attenuationDistance: 1.8,
      roughness: p.roughness,
      metalness: p.metalness,
      ior: p.ior,
      iridescence: p.iridescence,
      iridescenceIOR: 1.42,
      transmission: isSoftwareGl ? 0 : p.transmission,
      transparent: true,
      opacity: isSoftwareGl ? 0.86 : 1,
      thickness: 1.6,
      clearcoat: p.clearcoat,
      clearcoatRoughness: 0.04,
      emissive: new THREE.Color(p.emissive),
      emissiveIntensity: p.emissiveIntensity,
      flatShading: gemstone.cutStyle !== 'sphere' && gemstone.cutStyle !== 'cabochon',
      envMapIntensity: 2.0,
    });

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(gemstone.metalHex),
      metalness: 0.94,
      roughness: 0.22,
    });

    // Composite specimen group: crystal + architectural gallery cradle + floating ring + prongs
    const specimenGroup = new THREE.Group();
    scene.add(specimenGroup);

    const gemMesh = new THREE.Mesh(buildCrystalGeometry(gemstone.cutStyle), gemMat);
    gemMesh.position.y = 0.22;
    specimenGroup.add(gemMesh);

    const lowerRingGeo = new THREE.TorusGeometry(0.95, 0.025, 16, 64);
    const lowerRing = new THREE.Mesh(lowerRingGeo, metalMat);
    lowerRing.rotation.x = Math.PI / 2;
    lowerRing.position.y = -0.35;
    specimenGroup.add(lowerRing);

    const basePlinthGeo = new THREE.CylinderGeometry(1.12, 1.24, 0.14, 48);
    const basePlinthMat = new THREE.MeshStandardMaterial({
      color: 0x161412,
      roughness: 0.78,
      metalness: 0.12,
    });
    const basePlinth = new THREE.Mesh(basePlinthGeo, basePlinthMat);
    basePlinth.position.y = -1.16;
    specimenGroup.add(basePlinth);

    const plinthTrimGeo = new THREE.TorusGeometry(1.13, 0.014, 12, 64);
    const plinthTrim = new THREE.Mesh(plinthTrimGeo, metalMat);
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.position.y = -1.09;
    specimenGroup.add(plinthTrim);

    // 4 delicate support prongs
    const prongGeo = new THREE.CylinderGeometry(0.018, 0.028, 0.72, 10);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const prong = new THREE.Mesh(prongGeo, metalMat);
      prong.position.set(Math.cos(a) * 0.85, -0.02, Math.sin(a) * 0.85);
      prong.rotation.z = -Math.cos(a) * 0.18;
      prong.rotation.x = Math.sin(a) * 0.18;
      specimenGroup.add(prong);
    }

    sceneObjsRef.current = {
      gemMesh,
      gemMat,
      metalMat,
      keyLight,
      isSoftwareGl,
    };

    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!stateRef.current.dragging) return;
      const dx = e.clientX - stateRef.current.lastX;
      const dy = e.clientY - stateRef.current.lastY;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      stateRef.current.targetRotY += dx * 0.008;
      stateRef.current.targetRotX = THREE.MathUtils.clamp(
        stateRef.current.targetRotX + dy * 0.006,
        -0.75,
        1.1
      );
    };

    const onPointerUp = () => {
      stateRef.current.dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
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

    let last = performance.now();
    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;

      const s = stateRef.current;
      if (s.autoRotate && !s.dragging && !reduced) {
        s.targetRotY += dt * 0.42;
      }

      s.rotX = THREE.MathUtils.damp(s.rotX, s.targetRotX, 6, dt);
      s.rotY = THREE.MathUtils.damp(s.rotY, s.targetRotY, 6, dt);
      specimenGroup.rotation.set(s.rotX * 0.45, s.rotY, 0);

      camera.position.z = THREE.MathUtils.damp(camera.position.z, s.zoom, 6, dt);
      const rad = THREE.MathUtils.degToRad(s.lightAngle);
      keyLight.position.set(Math.cos(rad) * 5.2, 4.2, Math.sin(rad) * 4.8);

      renderer.render(scene, camera);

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
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      gemMesh.geometry.dispose();
      gemMat.dispose();
      metalMat.dispose();
      lowerRingGeo.dispose();
      basePlinthGeo.dispose();
      basePlinthMat.dispose();
      plinthTrimGeo.dispose();
      prongGeo.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleReset = () => {
    setZoom(4.6);
    setLightAngle(38);
    setAutoRotate(true);
    stateRef.current.targetRotX = 0.35;
    stateRef.current.targetRotY = 0.45;
  };

  if (fallback) {
    return (
      <div
        className="relative w-full aspect-[4/3] max-h-[520px] flex items-center justify-center flow-soft bg-[#0B0A09]/55 overflow-hidden"
        style={{ boxShadow: '0 32px 70px -28px rgba(0,0,0,0.8)' }}
      >
        <div className="w-72 h-72">
          <JewelleryPlate
            id={`3D-FALLBACK-${gemstone.id}`}
            category="Pendants"
            gemstone={gemstone.name}
            metal="Platinum"
            cut={gemstone.cutStyle}
            variant={Number(gemstone.index)}
            className="w-full h-full"
          />
        </div>
        <p className="absolute bottom-4 left-4 right-4 text-center text-xs text-[#A8A095]">
          Interactive WebGL preview unavailable on this device. Showing archival cut plate.
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] flow-soft bg-[#0B0A09]/45 overflow-hidden select-none"
      style={{ boxShadow: '0 38px 90px -28px rgba(0,0,0,0.86)' }}
    >
      {/* Unobstructed 3D mount container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D conceptual study of a ${gemstone.name}. Drag to rotate.`}
      />

      {/* Top minimal caption */}
      <div className="pointer-events-none absolute top-5 left-7 right-7 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#A8A095]">
        <span className="tabular-nums-mono">3D Study · {gemstone.index}/10</span>
        <span className="hidden sm:inline">Drag to inspect</span>
      </div>

      {/* Collapsible bottom dock (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center max-w-[94%] z-10">
        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          className="px-4 py-1 rounded-t-2xl text-[10px] tracking-[0.16em] uppercase text-[#A8A095] hover:text-[#F4EFE6] bg-[#141210]/94 border border-b-0 border-[#F4EFE6]/14 transition-colors whitespace-nowrap"
          aria-expanded={controlsOpen}
        >
          {controlsOpen ? 'Hide Controls' : 'Show Controls'}
        </button>

        {controlsOpen && (
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-[#141210]/94 border border-[#F4EFE6]/14 text-[#F4EFE6] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-[#F4EFE6]/85 hover:text-[#C7A972] transition-colors whitespace-nowrap"
              title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoRotate ? 'Pause' : 'Rotate'}</span>
            </button>

            <span className="h-4 w-px bg-[#F4EFE6]/15" aria-hidden="true" />

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(3.1, +(z - 0.45).toFixed(2)))}
                className="p-1 text-[#F4EFE6]/80 hover:text-[#C7A972] transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(6.4, +(z + 0.45).toFixed(2)))}
                className="p-1 text-[#F4EFE6]/80 hover:text-[#C7A972] transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="h-4 w-px bg-[#F4EFE6]/15" aria-hidden="true" />

            <label className="flex items-center gap-2 text-[11px] text-[#A8A095] whitespace-nowrap">
              <Sun className="w-3.5 h-3.5 text-[#C7A972]" />
              <span className="sr-only">Light angle</span>
              <input
                type="range"
                min={0}
                max={360}
                value={lightAngle}
                onChange={(e) => setLightAngle(Number(e.target.value))}
                className="w-20 accent-[#C7A972] cursor-pointer"
              />
            </label>

            <span className="h-4 w-px bg-[#F4EFE6]/15" aria-hidden="true" />

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-[11px] tracking-wider uppercase text-[#F4EFE6]/80 hover:text-[#C7A972] transition-colors whitespace-nowrap"
              title="Reset view"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
