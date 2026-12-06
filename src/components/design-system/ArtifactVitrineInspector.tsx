"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Sun, ZoomIn, ZoomOut, ShieldCheck, Box } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { AuthenticityBadge } from "@/components/design-system/EpistemicBadges";
import type { CanonicalArtifact } from "@/lib/archiveRepository";
import { cn } from "@/lib/utils";

type InspectMode = "PHOTOGRAPH" | "RAKING_3D";

export function ArtifactVitrineInspector({
  artifact,
  defaultMode = "PHOTOGRAPH",
  initialRakingDeg = 26,
  compactHeight = false,
}: {
  artifact: CanonicalArtifact;
  defaultMode?: InspectMode;
  initialRakingDeg?: number;
  compactHeight?: boolean;
}) {
  const primaryModel = artifact.models3d.find((m) => m.allowBrowserWebgl && m.webglGlbUrl) ?? null;
  const canInspect3d = Boolean(primaryModel || artifact.imageUrl);

  const [mode, setMode] = useState<InspectMode>(
    defaultMode === "RAKING_3D" && canInspect3d ? "RAKING_3D" : "PHOTOGRAPH"
  );
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging2d, setDragging2d] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; px: number; py: number }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
  });

  const [rakingElevationDeg, setRakingElevationDeg] = useState<number>(initialRakingDeg);
  const [rakingAzimuthDeg, setRakingAzimuthDeg] = useState<number>(38);
  const [modelLoaded, setModelLoaded] = useState<boolean>(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const rakingLightRef = useRef<THREE.DirectionalLight | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0.12, -0.08, 1.35));
  const isHorizontalDioramaRef = useRef<boolean>(false);

  // Sync mode when switching exhibits in Museum view
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRakingElevationDeg(initialRakingDeg);
    if (defaultMode === "RAKING_3D" && canInspect3d) {
      setMode("RAKING_3D");
    } else {
      setMode("PHOTOGRAPH");
    }
  }, [artifact.id, defaultMode, initialRakingDeg, canInspect3d]);

  // Update directional raking light position live when sliders move
  useEffect(() => {
    const light = rakingLightRef.current;
    if (!light) return;
    const elRad = (rakingElevationDeg * Math.PI) / 180;
    const azRad = (rakingAzimuthDeg * Math.PI) / 180;
    const dist = 3.2;
    const horiz = dist * Math.cos(elRad);
    if (isHorizontalDioramaRef.current) {
      light.position.set(
        horiz * Math.cos(azRad),
        Math.max(0.25, dist * Math.sin(elRad)),
        horiz * Math.sin(azRad)
      );
    } else {
      light.position.set(
        horiz * Math.cos(azRad),
        horiz * Math.sin(azRad),
        Math.max(0.22, dist * Math.sin(elRad))
      );
    }
  }, [rakingElevationDeg, rakingAzimuthDeg]);

  // Mount WebGL 3D Raking-Light Scene
  useEffect(() => {
    if (mode !== "RAKING_3D" || !mountRef.current) return;
    const container = mountRef.current;
    setModelLoaded(false);

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a0f);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.01, 50);
    camera.position.set(0, -0.06, 1.45);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio gallery PMREM environment so high-metallic bronze/silver/gold reflect warm light instead of black void
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.62;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.08;
    controls.maxDistance = 4.2;
    controlsRef.current = controls;

    // Restrained warm museum gallery fill + controllable raking light with soft shadows
    const ambient = new THREE.HemisphereLight(0xeae2d0, 0x0b121b, 0.42);
    scene.add(ambient);

    const raking = new THREE.DirectionalLight(0xffe6b8, 2.55);
    raking.castShadow = true;
    raking.shadow.mapSize.set(1024, 1024);
    raking.shadow.camera.near = 0.2;
    raking.shadow.camera.far = 8.0;
    raking.shadow.camera.left = -1.2;
    raking.shadow.camera.right = 1.2;
    raking.shadow.camera.top = 1.2;
    raking.shadow.camera.bottom = -1.2;
    raking.shadow.bias = -0.0004;
    const elRad = (rakingElevationDeg * Math.PI) / 180;
    const azRad = (rakingAzimuthDeg * Math.PI) / 180;
    raking.position.set(
      3.2 * Math.cos(elRad) * Math.cos(azRad),
      3.2 * Math.cos(elRad) * Math.sin(azRad),
      3.2 * Math.sin(elRad)
    );
    scene.add(raking);
    rakingLightRef.current = raking;

    const rim = new THREE.DirectionalLight(0x6c8aad, 0.55);
    rim.position.set(-2.0, 1.4, -1.8);
    scene.add(rim);

    let disposed = false;
    let animId = 0;

    const fitObjectToCamera = (obj: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.01);
      const isHorizDiorama = size.y < Math.max(size.x, size.z) * 0.85;
      isHorizontalDioramaRef.current = isHorizDiorama;
      const scale = (isHorizDiorama ? 0.96 : 0.82) / maxDim;
      obj.scale.multiplyScalar(scale);
      obj.position.sub(center.multiplyScalar(scale));
      if (isHorizDiorama) {
        defaultCamPosRef.current.set(-0.34, 0.36, 0.96);
        const horiz = 3.2 * Math.cos(elRad);
        raking.position.set(
          horiz * Math.cos(azRad),
          Math.max(0.25, 3.2 * Math.sin(elRad)),
          horiz * Math.sin(azRad)
        );
      } else {
        defaultCamPosRef.current.set(0.12, -0.08, 1.35);
      }
      camera.position.copy(defaultCamPosRef.current);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    if (primaryModel && primaryModel.webglGlbUrl) {
      const loader = new GLTFLoader();
      loader.load(
        primaryModel.webglGlbUrl,
        (gltf) => {
          if (disposed) return;
          gltf.scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
          fitObjectToCamera(gltf.scene);
          scene.add(gltf.scene);
          setModelLoaded(true);
        },
        undefined,
        () => {
          if (!disposed) setModelLoaded(true);
        }
      );
    } else if (artifact.imageUrl) {
      // Fallback 2.5D raking-light study tablet from cleared archival photograph
      const texLoader = new THREE.TextureLoader();
      texLoader.load(artifact.imageUrl, (tex) => {
        if (disposed) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        const img = tex.image as { width?: number; height?: number };
        const aspect = img?.width && img?.height ? img.width / img.height : 1.25;
        const w = aspect >= 1 ? 0.86 : 0.86 * aspect;
        const h = aspect >= 1 ? 0.86 / aspect : 0.86;
        const geom = new THREE.BoxGeometry(w, h, 0.035, 32, 32, 2);
        const mat = new THREE.MeshStandardMaterial({
          map: tex,
          bumpMap: tex,
          bumpScale: 0.018,
          roughness: 0.72,
          metalness: 0.14,
        });
        const sideMat = new THREE.MeshStandardMaterial({
          color: 0x1a222d,
          roughness: 0.88,
        });
        const mesh = new THREE.Mesh(geom, [sideMat, sideMat, sideMat, sideMat, mat, sideMat]);
        scene.add(mesh);
        setModelLoaded(true);
      });
    }

    const onResize = () => {
      if (!container || disposed) return;
      const nw = container.clientWidth || width;
      const nh = container.clientHeight || height;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      if (disposed) return;
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [mode, artifact.id, artifact.imageUrl, primaryModel]);

  const handle3dZoom = (factor: number) => {
    const cam = cameraRef.current;
    const ctrls = controlsRef.current;
    if (!cam || !ctrls) return;
    cam.position.multiplyScalar(factor);
    const len = cam.position.length();
    if (len < 0.16) cam.position.setLength(0.16);
    if (len > 3.8) cam.position.setLength(3.8);
    ctrls.update();
  };

  const resetInspection = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRakingElevationDeg(initialRakingDeg);
    setRakingAzimuthDeg(38);
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(defaultCamPosRef.current);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const stageHeightClass = compactHeight ? "h-[340px] sm:h-[440px]" : "h-[360px] sm:h-[470px]";

  return (
    <div className="flex flex-col justify-between border border-bronze/35 bg-bathymetry p-3 sm:p-5">
      {/* VITRINE HEADER BAR */}
      <div className="flex flex-col gap-2.5 border-b border-bronze/20 pb-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-2.5">
          <AuthenticityBadge authenticityClass={artifact.objectAuthenticityClass} />
          <span className="truncate font-mono text-[10.5px] text-slate-archival sm:text-[11px]">
            {artifact.accession.split("(")[0].trim()}
          </span>
        </div>

        {canInspect3d && (
          <div
            className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap"
            role="tablist"
            aria-label="Vitrine inspection mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "PHOTOGRAPH"}
              onClick={() => setMode("PHOTOGRAPH")}
              className={cn(
                "border px-2.5 py-2 text-center font-mono text-[10px] tracking-wider uppercase transition-colors sm:px-3 sm:py-1.5",
                mode === "PHOTOGRAPH"
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
              )}
            >
              <span className="sm:hidden">I. 2D Plate</span>
              <span className="hidden sm:inline">I. Archival Photograph</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "RAKING_3D"}
              onClick={() => setMode("RAKING_3D")}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 border px-2.5 py-2 font-mono text-[10px] tracking-wider uppercase transition-colors sm:px-3 sm:py-1.5",
                mode === "RAKING_3D"
                  ? "border-gold bg-bronze/20 text-gold"
                  : "border-bronze/25 bg-obsidian text-parchment-muted hover:text-parchment"
              )}
            >
              <Box className="h-3 w-3 shrink-0" />
              <span className="sm:hidden">II. 3D Raking Light</span>
              <span className="hidden sm:inline">II. Interactive 3D Raking-Light Study</span>
            </button>
          </div>
        )}
      </div>

      {/* RECESSED OBSIDIAN SPECIMEN STAGE (100% UNOBSTRUCTED CANVAS!) */}
      <div
        className={cn(
          "relative mt-3 mb-2.5 overflow-hidden border border-bronze/20 bg-obsidian select-none sm:my-4",
          stageHeightClass
        )}
      >
        {mode === "PHOTOGRAPH" ? (
          artifact.imageUrl ? (
            <div
              className={cn(
                "flex h-full w-full items-center justify-center p-6",
                zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
              )}
              onMouseDown={(e) => {
                if (zoom <= 1) return;
                setDragging2d(true);
                dragStartRef.current = {
                  x: e.clientX,
                  y: e.clientY,
                  px: pan.x,
                  py: pan.y,
                };
              }}
              onMouseMove={(e) => {
                if (!dragging2d) return;
                setPan({
                  x: dragStartRef.current.px + (e.clientX - dragStartRef.current.x),
                  y: dragStartRef.current.py + (e.clientY - dragStartRef.current.y),
                });
              }}
              onMouseUp={() => setDragging2d(false)}
              onMouseLeave={() => setDragging2d(false)}
              onClick={() => {
                if (zoom === 1) setZoom(1.85);
              }}
            >
              <img
                src={artifact.imageUrl}
                alt={`${artifact.title} — ${artifact.accession}`}
                width={artifact.imageWidth ?? 1200}
                height={artifact.imageHeight ?? 1200}
                decoding="async"
                fetchPriority="high"
                draggable={false}
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transition: dragging2d ? "none" : "transform 180ms ease-out",
                }}
                className="max-h-full max-w-full object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.85)]"
              />

              {/* Magnification Controls */}
              <div className="absolute top-3 right-3 flex items-center gap-1 border border-bronze/35 bg-obsidian/92 p-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoom((z) => Math.min(3.4, +(z + 0.45).toFixed(2)));
                  }}
                  aria-label="Magnify archival plate"
                  className="p-1.5 text-parchment-muted hover:text-gold"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 font-mono text-[10px] text-gold">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoom((z) => {
                      const next = Math.max(1, +(z - 0.45).toFixed(2));
                      if (next === 1) setPan({ x: 0, y: 0 });
                      return next;
                    });
                  }}
                  aria-label="Reduce magnification"
                  className="p-1.5 text-parchment-muted hover:text-gold"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetInspection();
                  }}
                  aria-label="Reset plate view"
                  className="p-1.5 text-parchment-muted hover:text-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <span className="border border-bronze/40 bg-bathymetry px-3 py-1 font-mono text-[10px] tracking-wider text-gold uppercase">
                Curatorial Rights Hold · Epigraphic Metadata Published
              </span>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-parchment-muted">
                {artifact.imageWithheldNotice}
              </p>
              <a
                href={artifact.institutionalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 border border-bronze/40 bg-bathymetry px-4 py-2 font-mono text-xs text-gold uppercase hover:border-gold"
              >
                Inspect Holding Institution Catalog Record →
              </a>
            </div>
          )
        ) : (
          <div className="relative h-full w-full">
            <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

            {/* 3D Zoom & Reset Controls */}
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1 border border-bronze/35 bg-obsidian/92 p-1 sm:top-3 sm:right-3">
              <button
                type="button"
                onClick={() => handle3dZoom(0.82)}
                aria-label="Zoom in 3D view"
                className="p-1.5 text-parchment-muted hover:text-gold"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handle3dZoom(1.22)}
                aria-label="Zoom out 3D view"
                className="p-1.5 text-parchment-muted hover:text-gold"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetInspection}
                aria-label="Reset 3D orientation and raking light"
                className="p-1.5 text-parchment-muted hover:text-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {!modelLoaded && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian/70 font-mono text-xs text-gold uppercase">
                Loading Raking-Light Geometry...
              </div>
            )}
          </div>
        )}

        {/* Bottom Vitrine Telemetry Strip (Desktop Only inside 2D stage; moved below on mobile) */}
        {mode === "PHOTOGRAPH" && artifact.imageUrl && (
          <div className="pointer-events-none absolute right-3 bottom-3 left-3 hidden flex-wrap items-center justify-between gap-2 sm:flex">
            <span className="border border-bronze/25 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] text-slate-archival">
              {artifact.materialAndDimensions}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-bronze/35 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] text-gold">
              <ShieldCheck className="h-3 w-3 text-tier-verified" />
              {artifact.licenseBadge}
            </span>
          </div>
        )}
      </div>

      {/* MANDATORY RECONSTRUCTION / STUDY DISCLOSURE BAR (MOUNTED CLEANLY BELOW CANVAS — ZERO RELIC OCCLUSION!) */}
      {mode === "RAKING_3D" && (
        <div className="mb-3 border-l-2 border-gold/70 bg-obsidian/90 px-3 py-2 font-mono text-[10px] leading-relaxed text-gold/95">
          {primaryModel
            ? primaryModel.mandatoryDisclosure
            : "INTERACTIVE 2.5D GRAZING-LIGHT STUDY — Generated dynamically from cleared archival plate for raking-light relief examination."}
        </div>
      )}

      {/* INTERACTIVE RAKING-LIGHT CONTROLS (WHEN IN 3D MODE) OR PROVENANCE FOOTER */}
      {mode === "RAKING_3D" ? (
        <div className="space-y-3 border-t border-bronze/20 pt-3.5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="flex items-center justify-between font-mono text-[10px] tracking-wider text-bronze uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Sun className="h-3 w-3 text-gold" />
                  Grazing Light Elevation
                </span>
                <span className="text-gold">{rakingElevationDeg}°</span>
              </span>
              <input
                type="range"
                min={8}
                max={82}
                value={rakingElevationDeg}
                onChange={(e) => setRakingElevationDeg(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#e5b45b]"
              />
            </label>

            <label className="block">
              <span className="flex items-center justify-between font-mono text-[10px] tracking-wider text-bronze uppercase">
                <span>Raking Light Azimuth</span>
                <span className="text-gold">{rakingAzimuthDeg}°</span>
              </span>
              <input
                type="range"
                min={0}
                max={360}
                value={rakingAzimuthDeg}
                onChange={(e) => setRakingAzimuthDeg(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#e5b45b]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-archival">
            <span>[DRAG] Orbit &amp; Tilt · [SCROLL] Magnify Surface</span>
            <span>
              {primaryModel
                ? `${primaryModel.triangles?.toLocaleString() ?? "—"} Triangles · ${primaryModel.textureMaxResolution}`
                : "Real-Time Tangent Relief Grazing Shader"}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bronze/15 pt-3 font-mono text-[11px] text-slate-archival">
          <span>Collection: {artifact.holdingInstitution}</span>
          {artifact.imageSha256 && (
            <span className="text-parchment-muted">
              SHA-256: {artifact.imageSha256.slice(0, 12)}…
            </span>
          )}
        </div>
      )}
    </div>
  );
}
