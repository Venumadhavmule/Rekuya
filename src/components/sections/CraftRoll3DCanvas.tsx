"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { assetUrl } from "@/lib/assets";

interface CraftRoll3DCanvasProps {
  /** Progress strictly inside Act 5 folding & rolling window [0..1] */
  rollProgressRef: React.MutableRefObject<number>;
  /** Controls whether WebGL canvas should actively render on progress changes */
  activeRef: React.MutableRefObject<boolean>;
  /** Expose imperative render trigger for GSAP ScrollTrigger onUpdate */
  onRegisterRender?: (renderFn: () => void) => void;
  onFallback?: () => void;
}

const SHEET_WIDTH = 3.2;
const SHEET_HEIGHT = 2.15;
const SEG_X = 64;
const SEG_Y = 48;

/**
 * Real-textured Three.js WebGL Poothareku folding & Archimedean spiral cylinder roll mesh.
 * - u in [0.00..0.34]: Left & right translucent rice-paper hems lift and fold cleanly inward.
 * - u in [0.34..1.00]: Layered parcel coils bottom-to-top into a tight crisp cylinder.
 * Renders strictly on demand (ScrollTrigger tick / texture load / resize) with full GPU disposal.
 */
export function CraftRoll3DCanvas({
  rollProgressRef,
  activeRef,
  onRegisterRender,
  onFallback,
}: CraftRoll3DCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFallback?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onFallback?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 30);
    camera.position.set(0, 2.55, 3.65);
    camera.lookAt(0, 0.08, 0);

    // Warm Konaseema side-window studio lighting + golden cow ghee rim specular
    const hemiLight = new THREE.HemisphereLight(0xfff6e6, 0x3b2618, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.25);
    keyLight.position.set(2.8, 4.2, 2.4);
    scene.add(keyLight);

    const gheeRimLight = new THREE.PointLight(0xe6be6a, 1.9, 10);
    gheeRimLight.position.set(-2.4, 1.4, -1.8);
    scene.add(gheeRimLight);

    const texLoader = new THREE.TextureLoader();
    let disposed = false;

    const sheetGeo = new THREE.PlaneGeometry(
      SHEET_WIDTH,
      SHEET_HEIGHT,
      SEG_X,
      SEG_Y
    );
    // Filling sits cleanly in center bed so folded rice-paper hems enclose it completely
    const fillingGeo = new THREE.PlaneGeometry(
      SHEET_WIDTH * 0.44,
      SHEET_HEIGHT * 0.72,
      40,
      32
    );

    const sheetBasePos = new Float32Array(
      sheetGeo.attributes.position.array as Float32Array
    );
    const fillingBasePos = new Float32Array(
      fillingGeo.attributes.position.array as Float32Array
    );

    const sheetMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xf7efe0),
      roughness: 0.7,
      metalness: 0.03,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });

    const fillingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xffffff),
      roughness: 0.4,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });

    const sheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
    const fillingMesh = new THREE.Mesh(fillingGeo, fillingMat);
    const group = new THREE.Group();
    group.add(sheetMesh);
    group.add(fillingMesh);
    scene.add(group);

    let lastRenderedProgress = -1;

    const applyDeformation = (pRaw: number) => {
      const p = Math.max(0, Math.min(1, pRaw));
      // Smooth continuous hem tuck (0..0.36) overlapped cleanly into spiral roll (0.30..1.00)
      const tuckPhase = Math.max(0, Math.min(1, p / 0.36));
      const tuckSmooth =
        tuckPhase < 0.5
          ? 2 * tuckPhase * tuckPhase
          : 1 - Math.pow(-2 * tuckPhase + 2, 2) / 2;
      const rollPhase = Math.max(0, Math.min(1, (p - 0.3) / 0.7));
      // Mild easing on coil start/finish without stalling middle scrub progress
      const rollSmooth = rollPhase * 0.65 + (rollPhase * rollPhase * (3 - 2 * rollPhase)) * 0.35;

      const flapStartX = SHEET_WIDTH * 0.242; // outer ~25.8% on each side folds right to center overlap
      const tuckAngleMax = Math.PI; // flat 180-deg artisanal tuck

      const deformGeometry = (
        geo: THREE.PlaneGeometry,
        base: Float32Array,
        normalLift: number,
        allowFlaps: boolean
      ) => {
        const pos = geo.attributes.position;
        const vTotal = SHEET_HEIGHT;
        const yBottom = -vTotal / 2;
        const rollFrontY = yBottom + rollSmooth * vTotal * 1.04;
        const baseRadius = 0.132;
        const spiralGrowth = 0.015;

        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];

          let x = bx;
          let yLocal = 0;
          let z = -by;

          // Step 1: Left & right hem inward fold completely enclosing the filling bed
          if (allowFlaps && Math.abs(bx) > flapStartX) {
            const sign = bx < 0 ? -1 : 1;
            const excess = Math.abs(bx) - flapStartX;
            const maxExcess = SHEET_WIDTH * 0.5 - flapStartX;
            const hingeX = sign * flapStartX;
            const creaseFactor = Math.min(1, (excess / maxExcess) * 0.4 + 0.65);
            const theta =
              tuckSmooth *
              tuckAngleMax *
              Math.min(1, creaseFactor + (1 - creaseFactor) * tuckSmooth);
            x = hingeX + sign * excess * Math.cos(theta);
            // Offset right over left slightly so overlapping hems never z-fight
            const overlapLift = sign > 0 ? 0.036 : 0.024;
            yLocal += excess * Math.sin(theta) + overlapLift * tuckSmooth;
          } else {
            yLocal += normalLift;
          }

          // Taper outer sheet corners subtly so the parcel looks round-sheared from a kunda pot
          if (allowFlaps && Math.abs(bx) > flapStartX && Math.abs(by) > SHEET_HEIGHT * 0.34) {
            const cornerT = (Math.abs(by) - SHEET_HEIGHT * 0.34) / (SHEET_HEIGHT * 0.16);
            x *= 1 - cornerT * 0.06;
          }

          // Step 2: Bottom-to-top Archimedean spiral cylinder roll
          if (rollSmooth > 0.0001 && by < rollFrontY) {
            const arcDist = rollFrontY - by;
            const angle = arcDist / (baseRadius + spiralGrowth * 1.05);
            const r = baseRadius + spiralGrowth * (angle / (Math.PI * 2));
            const rollCenterZ = -rollFrontY;
            const rollCenterY = baseRadius + 0.04;
            const layerOffset = yLocal * 0.72;
            z = rollCenterZ + (r + layerOffset) * Math.sin(angle);
            yLocal = rollCenterY - (r + layerOffset) * Math.cos(angle);
          }

          pos.setXYZ(i, x, yLocal, z);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      };

      deformGeometry(sheetGeo, sheetBasePos, 0, true);
      deformGeometry(fillingGeo, fillingBasePos, 0.012, false);

      // Keep the coiling cylinder centered cleanly toward world origin (0, 0) for seamless Act 6 handoff
      group.position.z = rollSmooth * (SHEET_HEIGHT * 0.52);
      group.position.y = 0;
      group.rotation.y = Math.sin(rollSmooth * Math.PI) * 0.05;

      camera.position.set(
        0,
        2.35 - rollSmooth * 0.35,
        3.4 - rollSmooth * 0.28
      );
      camera.lookAt(0, 0.06, 0);
    };

    const renderNow = (force = false) => {
      if (disposed) return;
      if (!force && !activeRef.current) return;
      const p = rollProgressRef.current;
      if (!force && Math.abs(p - lastRenderedProgress) < 0.0001) return;
      lastRenderedProgress = p;
      applyDeformation(p);
      renderer.render(scene, camera);
    };

    const sheetTex = texLoader.load(
      assetUrl("/images/craft/reku-sheet-texture.png"),
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        sheetMat.map = tex;
        sheetMat.needsUpdate = true;
        renderNow(true);
      }
    );

    const fillingTex = texLoader.load(
      assetUrl("/images/craft/reku-filling-texture.png"),
      (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        fillingMat.map = tex;
        fillingMat.needsUpdate = true;
        renderNow(true);
      }
    );

    const syncSize = () => {
      if (disposed || !host) return;
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderNow(true);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    onRegisterRender?.(() => renderNow(false));

    return () => {
      disposed = true;
      ro.disconnect();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      sheetGeo.dispose();
      fillingGeo.dispose();
      sheetMat.dispose();
      fillingMat.dispose();
      sheetTex.dispose();
      fillingTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [rollProgressRef, activeRef, onRegisterRender, onFallback]);

  return (
    <div
      ref={hostRef}
      data-craft-3d-canvas
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
