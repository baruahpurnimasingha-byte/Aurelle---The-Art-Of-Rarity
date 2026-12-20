import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { detectWebGL, prefersReducedMotion } from '../lib/webgl';
import { soundEngine } from '../lib/sound';
import { MEDIA_MANIFEST } from '../data/manifest';

interface HeroScene3DProps {
  className?: string;
}

/**
 * Constructs a multi-faceted diamond crystal BufferGeometry (table, crown, girdle, pavilion).
 */
function createFacetedDiamondGeometry(
  radius: number,
  crownHeight: number,
  pavilionDepth: number,
  tableRatio = 0.56,
  sides = 12
): THREE.BufferGeometry {
  const positions: number[] = [];
  const tableR = radius * tableRatio;
  const girdleY = 0;
  const tableY = crownHeight;
  const culetY = -pavilionDepth;

  const pushTri = (a: [number, number, number], b: [number, number, number], c: [number, number, number]) => {
    positions.push(...a, ...b, ...c);
  };

  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2;
    const a1 = ((i + 1) / sides) * Math.PI * 2;
    const am = ((i + 0.5) / sides) * Math.PI * 2;

    const t0: [number, number, number] = [Math.cos(a0) * tableR, tableY, Math.sin(a0) * tableR];
    const t1: [number, number, number] = [Math.cos(a1) * tableR, tableY, Math.sin(a1) * tableR];
    const g0: [number, number, number] = [Math.cos(a0) * radius, girdleY, Math.sin(a0) * radius];
    const g1: [number, number, number] = [Math.cos(a1) * radius, girdleY, Math.sin(a1) * radius];
    const gm: [number, number, number] = [
      Math.cos(am) * radius * 0.995,
      girdleY - 0.02,
      Math.sin(am) * radius * 0.995,
    ];
    const tableCenter: [number, number, number] = [0, tableY, 0];
    const culet: [number, number, number] = [0, culetY, 0];

    pushTri(tableCenter, t1, t0);
    pushTri(t0, t1, gm);
    pushTri(t0, gm, g0);
    pushTri(t1, g1, gm);
    pushTri(g0, gm, culet);
    pushTri(gm, g1, culet);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Genuine Three.js WebGL interactive hero sculpture:
 * Drag, swipe, or touch to spin with inertia; pinch or scroll to zoom into the solitaire diamond;
 * tap/double-tap to trigger a warm optical sparkle burst.
 */
export const HeroScene3D: React.FC<HeroScene3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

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
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 600);
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 800) / (container.clientHeight || 600),
      0.1,
      60
    );
    camera.position.set(0, 1.3, 5.9);
    camera.lookAt(0, 0.15, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xc9d7f0, 0x261d14, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.9);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e6ff, 2.0);
    rimLight.position.set(-4.5, 3, -3.5);
    scene.add(rimLight);

    const warmAccent = new THREE.PointLight(0xd2b174, 3.6, 16, 2);
    warmAccent.position.set(2.4, -1.2, 2.8);
    scene.add(warmAccent);

    const sparkleLight = new THREE.PointLight(0xfff8e6, 0.0, 9, 2);
    sparkleLight.position.set(0, 1.85, 1.2);
    scene.add(sparkleLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff8ee, 4.2, 5, 2.5);
      softbox.position.set(0, 4.2, 2.2);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    const platinumMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6e9ee,
      metalness: 0.96,
      roughness: 0.11,
      clearcoat: 0.65,
      clearcoatRoughness: 0.09,
    });

    const satinGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc7a972,
      metalness: 0.92,
      roughness: 0.3,
    });

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: 0xf9fbff,
      metalness: 0.04,
      roughness: 0.015,
      ior: 2.38,
      iridescence: 0.95,
      iridescenceIOR: 1.48,
      transmission: isSoftwareGl ? 0 : 0.93,
      transparent: true,
      opacity: isSoftwareGl ? 0.9 : 1,
      thickness: 1.9,
      attenuationColor: new THREE.Color(0xcddbf5),
      attenuationDistance: 2.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.015,
      flatShading: true,
      envMapIntensity: 2.4,
    });

    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 0.2, 0);
    scene.add(ringGroup);

    const shankGeo = new THREE.TorusGeometry(1.12, 0.115, 28, 96);
    const shank = new THREE.Mesh(shankGeo, platinumMat);
    ringGroup.add(shank);

    const innerBandGeo = new THREE.TorusGeometry(1.015, 0.026, 16, 80);
    const innerBand = new THREE.Mesh(innerBandGeo, satinGoldMat);
    ringGroup.add(innerBand);

    const collarGeo = new THREE.TorusGeometry(0.46, 0.038, 16, 48);
    const collar = new THREE.Mesh(collarGeo, platinumMat);
    collar.position.set(0, 1.38, 0);
    collar.rotation.x = Math.PI / 2;
    ringGroup.add(collar);

    const seatGeo = new THREE.TorusGeometry(0.28, 0.032, 16, 36);
    const seat = new THREE.Mesh(seatGeo, satinGoldMat);
    seat.position.set(0, 1.12, 0);
    seat.rotation.x = Math.PI / 2;
    ringGroup.add(seat);

    const prongGeo = new THREE.CylinderGeometry(0.026, 0.044, 0.54, 12);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const prong = new THREE.Mesh(prongGeo, platinumMat);
      prong.position.set(Math.cos(a) * 0.42, 1.35, Math.sin(a) * 0.42);
      prong.rotation.z = -Math.cos(a) * 0.34;
      prong.rotation.x = Math.sin(a) * 0.34;
      ringGroup.add(prong);
    }

    const diamondGeo = createFacetedDiamondGeometry(0.62, 0.28, 0.46, 0.56, 12);
    const diamond = new THREE.Mesh(diamondGeo, diamondMat);
    diamond.position.set(0, 1.48, 0);
    ringGroup.add(diamond);

    const haloArcGeo = new THREE.TorusGeometry(2.05, 0.008, 8, 120);
    const haloArc = new THREE.Mesh(haloArcGeo, satinGoldMat);
    haloArc.rotation.x = Math.PI * 0.42;
    haloArc.rotation.y = Math.PI * 0.14;
    scene.add(haloArc);

    const haloArc2Geo = new THREE.TorusGeometry(2.45, 0.005, 8, 120);
    const haloArc2 = new THREE.Mesh(haloArc2Geo, platinumMat);
    haloArc2.rotation.x = -Math.PI * 0.36;
    haloArc2.rotation.z = Math.PI * 0.2;
    scene.add(haloArc2);

    const particleCount = 72;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.8;
      particlePositions[i * 3] = Math.cos(theta) * radius;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(theta) * radius - 0.8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe6cfa0,
      size: 0.028,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interactive touch/drag rotation + inertia + pinch/wheel zoom state
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let rotX = 0.22;
    let rotY = -0.35;
    let velX = 0;
    let velY = 0;
    let targetZoomZ = 5.9;
    let currentZoomZ = 5.9;
    let sparklePulse = 0;
    let scalePulse = 0;

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastTap = 0;
    let pinchStartDist = 0;
    let pinchStartZ = 6.2;

    const triggerSparkle = (boost = 1.0) => {
      sparklePulse = Math.min(1.6, sparklePulse + boost);
      scalePulse = Math.min(0.14, scalePulse + 0.07 * boost);
      soundEngine.playTouchSparkle();
    };

    const handleGlobalMove = (e: PointerEvent) => {
      if (dragging) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerOffsetY = nx * 0.4;
      pointerOffsetX = ny * 0.22;
    };

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      container.setPointerCapture?.(e.pointerId);
      container.style.cursor = 'grabbing';

      const now = performance.now();
      if (now - lastTap < 310) {
        targetZoomZ = targetZoomZ < 4.5 ? 6.2 : 3.65;
        triggerSparkle(1.3);
      } else {
        triggerSparkle(0.75);
      }
      lastTap = now;
    };

    const handleDragMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const sens = 0.0085;
      velY = dx * sens;
      velX = dy * sens;
      rotY += velY;
      rotX = THREE.MathUtils.clamp(rotX + velX, -1.05, 1.05);
    };

    const handleUp = () => {
      dragging = false;
      container.style.cursor = 'grab';
    };

    const handleWheel = (e: WheelEvent) => {
      // Allow Ctrl/Alt or focused zooming on the ring smoothly without trapping page scroll at extremes
      const wantsZoomIn = e.deltaY < 0 && targetZoomZ > 3.25;
      const wantsZoomOut = e.deltaY > 0 && targetZoomZ < 6.5;
      if (wantsZoomIn || wantsZoomOut || e.ctrlKey) {
        if (e.ctrlKey || targetZoomZ < 5.95) {
          e.preventDefault();
        }
        targetZoomZ = THREE.MathUtils.clamp(targetZoomZ + e.deltaY * 0.004, 3.2, 6.8);
        sparklePulse = Math.max(sparklePulse, 0.45);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZ = targetZoomZ;
        triggerSparkle(0.8);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = pinchStartDist / Math.max(1, dist);
        targetZoomZ = THREE.MathUtils.clamp(pinchStartZ * ratio, 3.1, 7.0);
      }
    };

    const handleTouchEnd = () => {
      pinchStartDist = 0;
    };

    container.addEventListener('pointerdown', handleDown);
    container.addEventListener('pointermove', handleDragMove);
    container.addEventListener('pointerup', handleUp);
    container.addEventListener('pointercancel', handleUp);
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('pointermove', handleGlobalMove, { passive: true });

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const startTime = performance.now();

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

    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      if (!dragging) {
        rotY += velY + (reduced ? 0 : 0.22 * dt);
        rotX = THREE.MathUtils.clamp(rotX + velX, -1.05, 1.05);
        velX *= Math.pow(0.08, dt);
        velY *= Math.pow(0.08, dt);
      }

      sparklePulse = THREE.MathUtils.damp(sparklePulse, 0, 3.2, dt);
      scalePulse = THREE.MathUtils.damp(scalePulse, 0, 6.0, dt);
      currentZoomZ = THREE.MathUtils.damp(currentZoomZ, targetZoomZ, 6.5, dt);

      camera.position.z = currentZoomZ;
      camera.lookAt(0, THREE.MathUtils.lerp(0.15, 1.05, THREE.MathUtils.clamp((5.9 - currentZoomZ) / 3, 0, 1)), 0);

      if (!reduced) {
        ringGroup.position.y = 0.05 + Math.sin(elapsed * 0.9) * 0.08;
        haloArc.rotation.z = elapsed * 0.08 + rotY * 0.12;
        haloArc2.rotation.y = -elapsed * 0.06 + rotX * 0.18;
        particles.rotation.y = elapsed * 0.03 + rotY * 0.08;
      }

      ringGroup.rotation.set(
        rotX + pointerOffsetX * (dragging ? 0 : 0.35),
        rotY + pointerOffsetY * (dragging ? 0 : 0.4),
        Math.sin(elapsed * 0.4) * 0.035
      );
      ringGroup.scale.setScalar(1.05 + scalePulse);

      sparkleLight.intensity = sparklePulse * 7.5;
      pMat.size = 0.028 + sparklePulse * 0.022;
      pMat.opacity = Math.min(0.95, 0.56 + sparklePulse * 0.35);
      warmAccent.position.x = Math.cos(elapsed * 0.5) * 3.2;
      warmAccent.position.z = Math.sin(elapsed * 0.5) * 3.2;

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
      container.removeEventListener('pointerdown', handleDown);
      container.removeEventListener('pointermove', handleDragMove);
      container.removeEventListener('pointerup', handleUp);
      container.removeEventListener('pointercancel', handleUp);
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('pointermove', handleGlobalMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      shankGeo.dispose();
      innerBandGeo.dispose();
      collarGeo.dispose();
      seatGeo.dispose();
      prongGeo.dispose();
      diamondGeo.dispose();
      haloArcGeo.dispose();
      haloArc2Geo.dispose();
      pGeo.dispose();
      platinumMat.dispose();
      satinGoldMat.dispose();
      diamondMat.dispose();
      pMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#0B0A09] ${className}`}>
        <img
          src={MEDIA_MANIFEST.heroRing.src}
          alt={MEDIA_MANIFEST.heroRing.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/40" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{ cursor: 'grab', touchAction: 'none' }}
      className={`relative w-full h-full select-none ${className}`}
      aria-label="Interactive 3D solitaire diamond ring sculpture — drag or touch to rotate, pinch or double-tap to zoom"
      role="img"
    />
  );
};
