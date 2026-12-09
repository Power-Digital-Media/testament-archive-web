"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Eye,
  Footprints,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { TierBadge } from "@/components/design-system/EpistemicBadges";
import rawWorldsManifest from "@/generated/walkableWorldsManifest.json";
import type { ConfidenceTierId } from "@/lib/archiveRepository";
import { cn } from "@/lib/utils";

export interface WalkableAabb {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  topY: number;
}

export interface WalkableHotspot {
  id: string;
  title: string;
  tier: ConfidenceTierId;
  position: [number, number, number];
  lookFrom: [number, number, number];
  originalText: string;
  translation: string;
  note: string;
  dossierHref: string;
}

export type LightingPresetId =
  | "LAMP_CHAMBER_NIGHT"
  | "CYPRUS_SUN_COLONNADE"
  | "CLERESTORY_WARM_HALL"
  | "MEDITERRANEAN_SUN_OUTDOOR"
  | "JERUSALEM_SUN_OUTDOOR"
  | "MUSEUM_SPOT_GALLERY"
  | "SUBTERRANEAN_OCULUS_VAULT";

export interface WalkableWorldSpec {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  eraAndPlace: string;
  chapterTimestamp: string;
  posterUrl: string;
  glbUrl: string;
  glbSizeMb: number;
  triangles: number;
  lightingPreset: LightingPresetId;
  spawnPos: [number, number, number];
  spawnYawDeg: number;
  eyeHeightM: number;
  crouchHeightM: number;
  walkBounds: WalkableAabb;
  obstacles: WalkableAabb[];
  steps: WalkableAabb[];
  hotspots: WalkableHotspot[];
}

interface GlideTransition {
  startTime: number;
  durationMs: number;
  fromX: number;
  fromZ: number;
  fromFloorY: number;
  fromYaw: number;
  fromPitch: number;
  toX: number;
  toZ: number;
  toFloorY: number;
  toYaw: number;
  toPitch: number;
}

const WORLDS: WalkableWorldSpec[] = (
  rawWorldsManifest as unknown as { worlds: WalkableWorldSpec[] }
).worlds;

function shortestAngleDelta(fromRad: number, toRad: number): number {
  let diff = ((toRad - fromRad + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function computeFloorYAt(
  x: number,
  z: number,
  currentFloorY: number,
  steps: WalkableAabb[],
  allowDirectTeleport = false
): number {
  let targetY = 0;
  for (const s of steps) {
    if (
      x >= s.minX - 0.16 &&
      x <= s.maxX + 0.16 &&
      z >= s.minZ - 0.16 &&
      z <= s.maxZ + 0.16
    ) {
      if (allowDirectTeleport || s.topY <= currentFloorY + 0.58) {
        if (s.topY > targetY) targetY = s.topY;
      }
    }
  }
  return targetY;
}

function resolveHorizontalCollisions(
  x: number,
  z: number,
  floorY: number,
  radius: number,
  bounds: WalkableAabb,
  obstacles: WalkableAabb[]
): { x: number; z: number } {
  let px = x;
  let pz = z;

  for (let pass = 0; pass < 2; pass++) {
    for (const ob of obstacles) {
      // Only collide if obstacle rises meaningfully above the player's current step/floor height
      if (ob.topY <= floorY + 0.36) continue;
      const cx = Math.max(ob.minX, Math.min(px, ob.maxX));
      const cz = Math.max(ob.minZ, Math.min(pz, ob.maxZ));
      const dx = px - cx;
      const dz = pz - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist;
          px += (dx / dist) * push;
          pz += (dz / dist) * push;
        } else {
          // Inside AABB: push out along nearest edge
          const leftPen = Math.abs(px - ob.minX);
          const rightPen = Math.abs(ob.maxX - px);
          const minZPen = Math.abs(pz - ob.minZ);
          const maxZPen = Math.abs(ob.maxZ - pz);
          const minPen = Math.min(leftPen, rightPen, minZPen, maxZPen);
          if (minPen === leftPen) px = ob.minX - radius;
          else if (minPen === rightPen) px = ob.maxX + radius;
          else if (minPen === minZPen) pz = ob.minZ - radius;
          else pz = ob.maxZ + radius;
        }
      }
    }
  }

  px = Math.max(bounds.minX, Math.min(px, bounds.maxX));
  pz = Math.max(bounds.minZ, Math.min(pz, bounds.maxZ));
  return { x: px, z: pz };
}

function configureWorldLighting(
  scene: THREE.Scene,
  preset: LightingPresetId
): { flickerLight: THREE.PointLight | null } {
  let flickerLight: THREE.PointLight | null = null;

  if (preset === "LAMP_CHAMBER_NIGHT") {
    scene.background = new THREE.Color(0x090706);
    scene.fog = new THREE.FogExp2(0x0c0907, 0.085);

    const hemi = new THREE.HemisphereLight(0x6e5942, 0x16110d, 0.55);
    scene.add(hemi);

    // Warm flickering Herodian olive-oil lamp flame light right above desk nozzle
    const flame = new THREE.PointLight(0xff9d3b, 3.6, 7.5, 1.55);
    flame.position.set(0.05, 0.92, -0.12);
    flame.castShadow = true;
    flame.shadow.mapSize.set(1024, 1024);
    flame.shadow.bias = -0.0006;
    scene.add(flame);
    flickerLight = flame;

    // Soft cool pre-dawn casement rim fill + warm Jerusalem stone bounce
    const casement = new THREE.DirectionalLight(0x7fa4cc, 0.75);
    casement.position.set(-2.4, 2.6, 1.8);
    scene.add(casement);

    const alcoveFill = new THREE.PointLight(0xffcfa0, 1.15, 6.5, 1.4);
    alcoveFill.position.set(0.0, 2.35, 1.1);
    scene.add(alcoveFill);
  } else if (
    preset === "MEDITERRANEAN_SUN_OUTDOOR" ||
    preset === "JERUSALEM_SUN_OUTDOOR" ||
    preset === "CYPRUS_SUN_COLONNADE"
  ) {
    const isOutdoor = preset !== "CYPRUS_SUN_COLONNADE";
    const skyColor =
      preset === "JERUSALEM_SUN_OUTDOOR"
        ? 0xcbdcf0
        : preset === "MEDITERRANEAN_SUN_OUTDOOR"
          ? 0xc3daf2
          : 0x1d242e;
    scene.background = new THREE.Color(skyColor);
    scene.fog = new THREE.FogExp2(
      isOutdoor ? 0xd9cfb8 : 0x1b2028,
      isOutdoor ? 0.022 : 0.038
    );

    const hemi = new THREE.HemisphereLight(
      0xfff5e4,
      0x6c5d49,
      isOutdoor ? 0.95 : 0.72
    );
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff0d4, isOutdoor ? 3.25 : 2.85);
    sun.position.set(6.5, 11.5, 5.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 34;
    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 12;
    sun.shadow.camera.bottom = -12;
    sun.shadow.bias = -0.0004;
    scene.add(sun);

    const bounce = new THREE.DirectionalLight(0x9fbbe0, 0.65);
    bounce.position.set(-5.0, 4.0, -6.0);
    scene.add(bounce);
  } else if (preset === "CLERESTORY_WARM_HALL") {
    scene.background = new THREE.Color(0x13110e);
    scene.fog = new THREE.FogExp2(0x171410, 0.042);

    const hemi = new THREE.HemisphereLight(0xf5e6cc, 0x2c241b, 0.82);
    scene.add(hemi);

    const clerestory = new THREE.DirectionalLight(0xffebd0, 2.75);
    clerestory.position.set(4.2, 8.8, 3.6);
    clerestory.castShadow = true;
    clerestory.shadow.mapSize.set(2048, 2048);
    clerestory.shadow.camera.near = 0.5;
    clerestory.shadow.camera.far = 26;
    clerestory.shadow.camera.left = -7;
    clerestory.shadow.camera.right = 7;
    clerestory.shadow.camera.top = 8;
    clerestory.shadow.camera.bottom = -8;
    clerestory.shadow.bias = -0.0004;
    scene.add(clerestory);

    const northFill = new THREE.PointLight(0xffe1b5, 1.65, 14, 1.3);
    northFill.position.set(0, 3.2, -2.5);
    scene.add(northFill);
  } else if (preset === "MUSEUM_SPOT_GALLERY") {
    scene.background = new THREE.Color(0x0b0d11);
    scene.fog = new THREE.FogExp2(0x0c0f14, 0.055);

    const hemi = new THREE.HemisphereLight(0xe8dfd0, 0x171a21, 0.58);
    scene.add(hemi);

    const keySpot = new THREE.SpotLight(0xffe9c4, 16, 14, Math.PI / 3.2, 0.45, 1.35);
    keySpot.position.set(0.0, 4.1, 1.1);
    keySpot.target.position.set(0.0, 0.9, -0.35);
    keySpot.castShadow = true;
    keySpot.shadow.mapSize.set(2048, 2048);
    keySpot.shadow.bias = -0.0003;
    scene.add(keySpot);
    scene.add(keySpot.target);

    const rimSpotL = new THREE.PointLight(0xffdfad, 1.8, 9, 1.4);
    rimSpotL.position.set(-2.2, 2.9, -1.2);
    scene.add(rimSpotL);

    const rimSpotR = new THREE.PointLight(0xc2d6f0, 1.35, 9, 1.4);
    rimSpotR.position.set(2.2, 2.9, 1.4);
    scene.add(rimSpotR);
  } else {
    // SUBTERRANEAN_OCULUS_VAULT
    scene.background = new THREE.Color(0x07090c);
    scene.fog = new THREE.FogExp2(0x090c11, 0.062);

    const hemi = new THREE.HemisphereLight(0xcdd9ea, 0x141210, 0.48);
    scene.add(hemi);

    const oculus = new THREE.SpotLight(0xeef4ff, 26, 18, Math.PI / 4.4, 0.52, 1.35);
    oculus.position.set(0.0, 5.4, -1.65);
    oculus.target.position.set(0.0, 0.9, -1.65);
    oculus.castShadow = true;
    oculus.shadow.mapSize.set(2048, 2048);
    oculus.shadow.bias = -0.0004;
    scene.add(oculus);
    scene.add(oculus.target);

    // Subtle volumetric-style translucent oculus shaft cone
    const shaftGeo = new THREE.ConeGeometry(1.55, 5.2, 32, 1, true);
    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xdce9ff,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
    shaftMesh.position.set(0.0, 2.65, -1.65);
    scene.add(shaftMesh);

    const rearLoculiFill = new THREE.PointLight(0xd9c39e, 1.5, 11, 1.4);
    rearLoculiFill.position.set(0.0, 2.4, -5.8);
    scene.add(rearLoculiFill);
  }

  return { flickerLight };
}

export function WalkableWorldExplorer({
  initialWorldId = "paphos-proconsular-hall",
}: {
  initialWorldId?: string;
}) {
  const defaultWorld = useMemo(
    () => WORLDS.find((w) => w.id === initialWorldId) ?? WORLDS[0],
    [initialWorldId]
  );

  const [activeWorldId, setActiveWorldId] = useState<string>(defaultWorld.id);
  const [isEntered, setIsEntered] = useState<boolean>(false);
  const [isPointerLocked, setIsPointerLocked] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isTouchCapable, setIsTouchCapable] = useState<boolean>(false);
  const [isCrouching, setIsCrouching] = useState<boolean>(false);
  const [fovDeg, setFovDeg] = useState<number>(58);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [worldLoaded, setWorldLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [aimedHotspot, setAimedHotspot] = useState<WalkableHotspot | null>(null);
  const [inspectedHotspot, setInspectedHotspot] = useState<WalkableHotspot | null>(null);
  const [hudElevationM, setHudElevationM] = useState<number>(0);
  const [stickOffset, setStickOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activeWorld = useMemo(
    () => WORLDS.find((w) => w.id === activeWorldId) ?? WORLDS[0],
    [activeWorldId]
  );

  const shellRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const rendererDomRef = useRef<HTMLCanvasElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  // Mutable simulation refs for 60fps loop without React re-render overhead
  const isEnteredRef = useRef<boolean>(false);
  const isCrouchingRef = useRef<boolean>(false);
  const targetFovRef = useRef<number>(58);
  const keysPressedRef = useRef<Set<string>>(new Set());
  const playerPosRef = useRef<{ x: number; z: number; floorY: number; eyeY: number }>({
    x: defaultWorld.spawnPos[0],
    z: defaultWorld.spawnPos[2],
    floorY: defaultWorld.spawnPos[1],
    eyeY: defaultWorld.spawnPos[1] + defaultWorld.eyeHeightM,
  });
  const lookAnglesRef = useRef<{ yaw: number; pitch: number }>({
    yaw: (defaultWorld.spawnYawDeg * Math.PI) / 180,
    pitch: 0,
  });
  const walkBobPhaseRef = useRef<number>(0);
  const glideRef = useRef<GlideTransition | null>(null);
  const aimedHotspotIdRef = useRef<string | null>(null);
  const inspectedHotspotIdRef = useRef<string | null>(null);

  // Mouse drag fallback when PointerLock is not active
  const draggingLookRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  // Touch thumbstick & look refs
  const stickInputRef = useRef<{ x: number; y: number; touchId: number | null; originX: number; originY: number }>({
    x: 0,
    y: 0,
    touchId: null,
    originX: 0,
    originY: 0,
  });
  const touchLookRef = useRef<{ touchId: number | null; lastX: number; lastY: number }>({
    touchId: null,
    lastX: 0,
    lastY: 0,
  });

  // Read `?world=` query parameter on initial client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia?.("(pointer: coarse)")?.matches || navigator.maxTouchPoints > 0;
    setIsTouchCapable(Boolean(coarse));

    const params = new URLSearchParams(window.location.search);
    const requestedWorld = params.get("world");
    if (requestedWorld && WORLDS.some((w) => w.id === requestedWorld)) {
      setActiveWorldId(requestedWorld);
    }
  }, []);

  useEffect(() => {
    isEnteredRef.current = isEntered;
    if (!isEntered) {
      keysPressedRef.current.clear();
    }
  }, [isEntered]);

  useEffect(() => {
    isCrouchingRef.current = isCrouching;
  }, [isCrouching]);

  useEffect(() => {
    targetFovRef.current = fovDeg;
  }, [fovDeg]);

  useEffect(() => {
    inspectedHotspotIdRef.current = inspectedHotspot?.id ?? null;
  }, [inspectedHotspot]);

  // Reset player spawn & state whenever active world changes
  const resetToSpawn = useCallback(
    (world: WalkableWorldSpec) => {
      glideRef.current = null;
      const startFloor = computeFloorYAt(
        world.spawnPos[0],
        world.spawnPos[2],
        world.spawnPos[1],
        world.steps,
        true
      );
      playerPosRef.current = {
        x: world.spawnPos[0],
        z: world.spawnPos[2],
        floorY: startFloor,
        eyeY: startFloor + world.eyeHeightM,
      };
      lookAnglesRef.current = {
        yaw: (world.spawnYawDeg * Math.PI) / 180,
        pitch: 0,
      };
      setIsCrouching(false);
      setFovDeg(58);
      setHudElevationM(startFloor);
      setInspectedHotspot(null);
    },
    []
  );

  const selectWorld = useCallback(
    (worldId: string) => {
      const next = WORLDS.find((w) => w.id === worldId);
      if (!next) return;
      setActiveWorldId(next.id);
      resetToSpawn(next);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("world", next.id);
        window.history.replaceState(null, "", url.toString());
      }
    },
    [resetToSpawn]
  );

  const glideToHotspot = useCallback(
    (hs: WalkableHotspot, openDrawer = true) => {
      const targetFloor = computeFloorYAt(
        hs.lookFrom[0],
        hs.lookFrom[2],
        playerPosRef.current.floorY,
        activeWorld.steps,
        true
      );
      const eyeH = isCrouchingRef.current ? activeWorld.crouchHeightM : activeWorld.eyeHeightM;
      const dx = hs.position[0] - hs.lookFrom[0];
      const dy = hs.position[1] - (targetFloor + eyeH);
      const dz = hs.position[2] - hs.lookFrom[2];
      const horiz = Math.max(0.001, Math.hypot(dx, dz));
      const toYaw = Math.atan2(-dx, -dz);
      const toPitch = Math.max(-1.15, Math.min(1.15, Math.atan2(dy, horiz)));

      glideRef.current = {
        startTime: performance.now(),
        durationMs: 850,
        fromX: playerPosRef.current.x,
        fromZ: playerPosRef.current.z,
        fromFloorY: playerPosRef.current.floorY,
        fromYaw: lookAnglesRef.current.yaw,
        fromPitch: lookAnglesRef.current.pitch,
        toX: hs.lookFrom[0],
        toZ: hs.lookFrom[2],
        toFloorY: targetFloor,
        toYaw: lookAnglesRef.current.yaw + shortestAngleDelta(lookAnglesRef.current.yaw, toYaw),
        toPitch,
      };

      setIsEntered(true);
      if (openDrawer) {
        setInspectedHotspot(hs);
      }
    },
    [activeWorld]
  );

  const enterWorld = useCallback(() => {
    setIsEntered(true);
    setInspectedHotspot(null);
    const canvas = rendererDomRef.current;
    if (canvas && !isTouchCapable && typeof canvas.requestPointerLock === "function") {
      try {
        const maybePromise = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (maybePromise && typeof maybePromise.catch === "function") {
          maybePromise.catch(() => {
            // PointerLock declined or unavailable (e.g. automated browser): drag-look + WASD/Arrows still work seamlessly
          });
        }
      } catch {
        // Fallback drag-look stays active
      }
    }
  }, [isTouchCapable]);

  const exitWalkMode = useCallback(() => {
    setIsEntered(false);
    keysPressedRef.current.clear();
    if (typeof document !== "undefined" && document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {
        // ignore
      }
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = shellRef.current;
    if (!el || typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Track PointerLock & Fullscreen state changes
  useEffect(() => {
    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === rendererDomRef.current;
      setIsPointerLocked(locked);
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("pointerlockchange", onPointerLockChange);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("pointerlockchange", onPointerLockChange);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  // Keyboard controls: BOTH WASD AND Arrow Keys + Shift + C + E + 1-3 + R + F + Zoom
  useEffect(() => {
    const movementCodes = new Set([
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ShiftLeft",
      "ShiftRight",
    ]);

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!isEnteredRef.current) return;

      if (movementCodes.has(e.code)) {
        // Prevent ArrowUp / ArrowDown from scrolling the page while walking inside the 3D world!
        if (e.code.startsWith("Arrow")) {
          e.preventDefault();
        }
        glideRef.current = null;
        keysPressedRef.current.add(e.code);
        return;
      }

      if (e.code === "KeyC") {
        e.preventDefault();
        setIsCrouching((c) => !c);
      } else if (e.code === "KeyE") {
        e.preventDefault();
        const aimedId = aimedHotspotIdRef.current;
        const found = activeWorld.hotspots.find((h) => h.id === aimedId);
        if (found) {
          if (document.pointerLockElement) {
            try {
              document.exitPointerLock();
            } catch {
              // ignore
            }
          }
          setInspectedHotspot((prev) => (prev?.id === found.id ? null : found));
        } else if (inspectedHotspot) {
          setInspectedHotspot(null);
        }
      } else if (e.code === "KeyQ") {
        setInspectedHotspot(null);
      } else if (e.code === "KeyR") {
        e.preventDefault();
        resetToSpawn(activeWorld);
      } else if (e.code === "KeyF") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.code === "Equal" || e.code === "NumpadAdd") {
        e.preventDefault();
        setFovDeg((f) => Math.max(18, f - 6));
      } else if (e.code === "Minus" || e.code === "NumpadSubtract") {
        e.preventDefault();
        setFovDeg((f) => Math.min(64, f + 6));
      } else if (e.code === "Digit1" || e.code === "Digit2" || e.code === "Digit3") {
        const idx = Number(e.code.replace("Digit", "")) - 1;
        const hs = activeWorld.hotspots[idx];
        if (hs) {
          e.preventDefault();
          glideToHotspot(hs, true);
        }
      } else if (e.code === "Escape" && !document.pointerLockElement) {
        if (inspectedHotspot) {
          setInspectedHotspot(null);
        } else {
          setIsEntered(false);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current.delete(e.code);
    };

    const onWindowBlur = () => {
      keysPressedRef.current.clear();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onWindowBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [activeWorld, glideToHotspot, inspectedHotspot, resetToSpawn, toggleFullscreen]);

  // Main Three.js WebGL AgX Scene & 60fps First-Person Physics Loop
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    resetToSpawn(activeWorld);
    setWorldLoaded(false);
    setLoadingProgress(0);
    setLoadError(null);
    setAimedHotspot(null);
    aimedHotspotIdRef.current = null;

    const width = container.clientWidth || 1024;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, width / height, 0.05, 95);
    camera.rotation.order = "YXZ";
    camera.position.set(
      activeWorld.spawnPos[0],
      activeWorld.spawnPos[1] + activeWorld.eyeHeightM,
      activeWorld.spawnPos[2]
    );
    camera.rotation.y = (activeWorld.spawnYawDeg * Math.PI) / 180;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure =
      activeWorld.lightingPreset === "LAMP_CHAMBER_NIGHT" ? 1.16 : 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    rendererDomRef.current = renderer.domElement;

    // Warm gallery environment reflections for bronze/silver/gold/polished marble
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity =
      activeWorld.lightingPreset === "LAMP_CHAMBER_NIGHT"
        ? 0.28
        : activeWorld.lightingPreset === "SUBTERRANEAN_OCULUS_VAULT"
          ? 0.36
          : 0.58;

    const { flickerLight } = configureWorldLighting(scene, activeWorld.lightingPreset);

    // Interactive 3D Epigraphic Hotspot Micro-Beacons (subtle museum pins that auto-fade up close / during inspection!)
    const hotspotGroup = new THREE.Group();
    const hotspotPickMeshes: {
      mesh: THREE.Mesh;
      beaconMat: THREE.MeshStandardMaterial;
      haloMat: THREE.MeshBasicMaterial;
      hotspot: WalkableHotspot;
      halo: THREE.Mesh;
      baseY: number;
    }[] = [];

    const isMacroRoom =
      activeWorld.id === "scribal-study-jerusalem" ||
      activeWorld.id === "curatorial-evidentiary-gallery";
    const pinScale = isMacroRoom ? 0.55 : 1.0;
    const yLift = isMacroRoom ? 0.09 : 0.22;

    const diamondGeo = new THREE.OctahedronGeometry(0.026 * pinScale, 0);
    const haloGeo = new THREE.RingGeometry(0.038 * pinScale, 0.048 * pinScale, 28);

    for (const hs of activeWorld.hotspots) {
      const isUnknown = hs.tier === "UNKNOWN";
      const colorHex = isUnknown ? 0xa3b3c6 : 0xd4af37;
      const baseY = hs.position[1] + yLift;
      const beaconMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.9,
        roughness: 0.22,
        metalness: 0.82,
        transparent: true,
        opacity: 0.88,
      });
      const diamond = new THREE.Mesh(diamondGeo, beaconMat);
      diamond.position.set(hs.position[0], baseY, hs.position[2]);
      diamond.userData = { hotspotId: hs.id };
      hotspotGroup.add(diamond);

      const haloMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(hs.position[0], baseY, hs.position[2]);
      hotspotGroup.add(halo);

      hotspotPickMeshes.push({ mesh: diamond, beaconMat, haloMat, hotspot: hs, halo, baseY });
    }
    scene.add(hotspotGroup);

    // Load full-scale 360° room .glb
    let disposed = false;
    const loader = new GLTFLoader();
    loader.load(
      activeWorld.glbUrl,
      (gltf) => {
        if (disposed) return;
        gltf.scene.traverse((child) => {
          const m = child as THREE.Mesh;
          if (m.isMesh) {
            m.castShadow = true;
            m.receiveShadow = true;
            const mats = Array.isArray(m.material) ? m.material : [m.material];
            for (const mat of mats) {
              const std = mat as THREE.MeshStandardMaterial;
              if (std && std.map) {
                std.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
              }
            }
          }
        });
        scene.add(gltf.scene);
        setLoadingProgress(100);
        setWorldLoaded(true);
      },
      (evt) => {
        if (disposed) return;
        if (evt.total > 0) {
          setLoadingProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      (err) => {
        if (disposed) return;
        setLoadError(
          err instanceof Error ? err.message : "Unable to load 3D world geometry."
        );
      }
    );

    // Mouse Look (PointerLock + Click-Drag Fallback) & Raycast Click on 3D Beacons
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      if (!isEnteredRef.current) return;
      const zoomScale = camera.fov / 58;
      const sens = 0.0021 * zoomScale;

      if (document.pointerLockElement === renderer.domElement) {
        lookAnglesRef.current.yaw -= e.movementX * sens;
        lookAnglesRef.current.pitch = Math.max(
          -1.32,
          Math.min(1.28, lookAnglesRef.current.pitch - e.movementY * sens)
        );
      } else if (draggingLookRef.current.active) {
        const dx = e.clientX - draggingLookRef.current.lastX;
        const dy = e.clientY - draggingLookRef.current.lastY;
        draggingLookRef.current.lastX = e.clientX;
        draggingLookRef.current.lastY = e.clientY;
        lookAnglesRef.current.yaw -= dx * sens * 1.35;
        lookAnglesRef.current.pitch = Math.max(
          -1.32,
          Math.min(1.28, lookAnglesRef.current.pitch - dy * sens * 1.35)
        );
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (isEnteredRef.current && document.pointerLockElement !== renderer.domElement) {
        draggingLookRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
      }
    };

    const onMouseUp = (e: MouseEvent) => {
      draggingLookRef.current.active = false;
      if (!isEnteredRef.current) return;
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 6) return;

      // If PointerLock is active, clicking inspects currently aimed hotspot!
      if (document.pointerLockElement === renderer.domElement) {
        const aimed = activeWorld.hotspots.find((h) => h.id === aimedHotspotIdRef.current);
        if (aimed) {
          try {
            document.exitPointerLock();
          } catch {
            // ignore
          }
          setInspectedHotspot(aimed);
        }
        return;
      }

      // Otherwise raycast click against 3D hotspot diamonds
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        hotspotPickMeshes.map((p) => p.mesh),
        false
      );
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.hotspotId as string | undefined;
        const found = activeWorld.hotspots.find((h) => h.id === hitId);
        if (found) {
          setInspectedHotspot(found);
          return;
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!isEnteredRef.current) return;
      e.preventDefault();
      setFovDeg((prev) => {
        const next = prev + (e.deltaY > 0 ? 4.5 : -4.5);
        return Math.max(18, Math.min(64, Math.round(next * 10) / 10));
      });
    };

    // Right-Side Touch-Drag Look on Canvas
    const onTouchStart = (e: TouchEvent) => {
      if (!isEnteredRef.current) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (touchLookRef.current.touchId === null && t.identifier !== stickInputRef.current.touchId) {
          touchLookRef.current = {
            touchId: t.identifier,
            lastX: t.clientX,
            lastY: t.clientY,
          };
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isEnteredRef.current) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === touchLookRef.current.touchId) {
          e.preventDefault();
          const dx = t.clientX - touchLookRef.current.lastX;
          const dy = t.clientY - touchLookRef.current.lastY;
          touchLookRef.current.lastX = t.clientX;
          touchLookRef.current.lastY = t.clientY;
          const zoomScale = camera.fov / 58;
          lookAnglesRef.current.yaw -= dx * 0.0042 * zoomScale;
          lookAnglesRef.current.pitch = Math.max(
            -1.28,
            Math.min(1.24, lookAnglesRef.current.pitch - dy * 0.0042 * zoomScale)
          );
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchLookRef.current.touchId) {
          touchLookRef.current.touchId = null;
        }
      }
    };

    const dom = renderer.domElement;
    window.addEventListener("mousemove", onMouseMove);
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("touchstart", onTouchStart, { passive: true });
    dom.addEventListener("touchmove", onTouchMove, { passive: false });
    dom.addEventListener("touchend", onTouchEnd);
    dom.addEventListener("touchcancel", onTouchEnd);

    const onResize = () => {
      if (!container || disposed) return;
      const nw = container.clientWidth || width;
      const nh = container.clientHeight || height;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    // 60fps First-Person Simulation Loop
    let animId = 0;
    let prevTime = performance.now();
    let lastElevReport = playerPosRef.current.floorY;
    const camDirVec = new THREE.Vector3();
    const toHotspotVec = new THREE.Vector3();

    const tick = (now: number) => {
      if (disposed) return;
      animId = requestAnimationFrame(tick);

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      // Subtle olive-oil flame flicker in World 1
      if (flickerLight) {
        flickerLight.intensity =
          3.55 +
          Math.sin(now * 0.0085) * 0.22 +
          Math.sin(now * 0.021) * 0.11;
      }

      // Smooth optical zoom FOV interpolation
      if (Math.abs(camera.fov - targetFovRef.current) > 0.05) {
        camera.fov += (targetFovRef.current - camera.fov) * Math.min(1, dt * 12);
        camera.updateProjectionMatrix();
      }

      if (!isEnteredRef.current) {
        // Gentle museum showcase idle drift before clicking "Enter 3D World"
        const baseYaw = (activeWorld.spawnYawDeg * Math.PI) / 180;
        camera.position.set(
          activeWorld.spawnPos[0] + Math.sin(now * 0.00045) * 0.14,
          activeWorld.spawnPos[1] + activeWorld.eyeHeightM + Math.sin(now * 0.0007) * 0.02,
          activeWorld.spawnPos[2]
        );
        camera.rotation.y = baseYaw + Math.sin(now * 0.00035) * 0.065;
        camera.rotation.x = Math.sin(now * 0.0005) * 0.018;
      } else if (glideRef.current) {
        const g = glideRef.current;
        const u = Math.min(1, (now - g.startTime) / g.durationMs);
        const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        playerPosRef.current.x = g.fromX + (g.toX - g.fromX) * ease;
        playerPosRef.current.z = g.fromZ + (g.toZ - g.fromZ) * ease;
        playerPosRef.current.floorY = g.fromFloorY + (g.toFloorY - g.fromFloorY) * ease;
        const desiredEyeH = isCrouchingRef.current
          ? activeWorld.crouchHeightM
          : activeWorld.eyeHeightM;
        playerPosRef.current.eyeY = playerPosRef.current.floorY + desiredEyeH;
        lookAnglesRef.current.yaw = g.fromYaw + (g.toYaw - g.fromYaw) * ease;
        lookAnglesRef.current.pitch = g.fromPitch + (g.toPitch - g.fromPitch) * ease;

        camera.position.set(
          playerPosRef.current.x,
          playerPosRef.current.eyeY,
          playerPosRef.current.z
        );
        camera.rotation.y = lookAnglesRef.current.yaw;
        camera.rotation.x = lookAnglesRef.current.pitch;
        if (u >= 1) glideRef.current = null;
      } else {
        // Active First-Person WASD + Arrow Keys + Touch Thumbstick Walking!
        const keys = keysPressedRef.current;
        let moveForward = 0;
        let moveRight = 0;

        if (keys.has("KeyW") || keys.has("ArrowUp")) moveForward += 1;
        if (keys.has("KeyS") || keys.has("ArrowDown")) moveForward -= 1;
        if (keys.has("KeyD") || keys.has("ArrowRight")) moveRight += 1;
        if (keys.has("KeyA") || keys.has("ArrowLeft")) moveRight -= 1;

        // Add virtual thumbstick input
        moveForward += -stickInputRef.current.y;
        moveRight += stickInputRef.current.x;

        const inputMag = Math.hypot(moveForward, moveRight);
        if (inputMag > 1) {
          moveForward /= inputMag;
          moveRight /= inputMag;
        }

        const isBrisk = keys.has("ShiftLeft") || keys.has("ShiftRight");
        const baseSpeed = isCrouchingRef.current ? 1.15 : isBrisk ? 3.35 : 1.92;

        const yaw = lookAnglesRef.current.yaw;
        // Camera -Z forward in Three.js YXZ: (-sin(yaw), 0, -cos(yaw)); +X right: (cos(yaw), 0, -sin(yaw))
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const vx = (fwdX * moveForward + rightX * moveRight) * baseSpeed;
        const vz = (fwdZ * moveForward + rightZ * moveRight) * baseSpeed;

        const candidateX = playerPosRef.current.x + vx * dt;
        const candidateZ = playerPosRef.current.z + vz * dt;

        const targetFloor = computeFloorYAt(
          candidateX,
          candidateZ,
          playerPosRef.current.floorY,
          activeWorld.steps,
          false
        );

        const resolved = resolveHorizontalCollisions(
          candidateX,
          candidateZ,
          targetFloor,
          0.28,
          activeWorld.walkBounds,
          activeWorld.obstacles
        );

        playerPosRef.current.x = resolved.x;
        playerPosRef.current.z = resolved.z;
        playerPosRef.current.floorY +=
          (targetFloor - playerPosRef.current.floorY) * Math.min(1, dt * 11);

        const targetEyeY =
          playerPosRef.current.floorY +
          (isCrouchingRef.current ? activeWorld.crouchHeightM : activeWorld.eyeHeightM);
        playerPosRef.current.eyeY +=
          (targetEyeY - playerPosRef.current.eyeY) * Math.min(1, dt * 10);

        // Subtle natural footstep head-bob when moving at normal FOV
        let bobOffset = 0;
        if (inputMag > 0.08 && targetFovRef.current > 42) {
          walkBobPhaseRef.current += dt * (isBrisk ? 11.5 : 8.2) * Math.min(1, inputMag);
          bobOffset = Math.sin(walkBobPhaseRef.current) * 0.016 * Math.min(1, inputMag);
        }

        camera.position.set(
          playerPosRef.current.x,
          playerPosRef.current.eyeY + bobOffset,
          playerPosRef.current.z
        );
        camera.rotation.y = lookAnglesRef.current.yaw;
        camera.rotation.x = lookAnglesRef.current.pitch;
      }

      if (Math.abs(playerPosRef.current.floorY - lastElevReport) > 0.04) {
        lastElevReport = playerPosRef.current.floorY;
        setHudElevationM(playerPosRef.current.floorY);
      }

      // Animate 3D Hotspot Beacons & Detect Center-Reticle Aim
      camera.getWorldDirection(camDirVec);
      let bestHotspot: WalkableHotspot | null = null;
      let bestScore = -1;

      for (const item of hotspotPickMeshes) {
        item.mesh.rotation.y = now * 0.0014;
        item.mesh.position.y =
          item.baseY + Math.sin(now * 0.0028 + item.hotspot.position[0]) * 0.012;
        item.halo.position.y = item.mesh.position.y;
        item.halo.lookAt(camera.position);
        const pulse = 1 + Math.sin(now * 0.0032) * 0.12;
        item.halo.scale.setScalar(pulse);

        // Aim test against true artifact center (`item.hotspot.position`), while fading pin if inspected or very close!
        toHotspotVec.set(
          item.hotspot.position[0],
          item.hotspot.position[1],
          item.hotspot.position[2]
        ).sub(camera.position);
        const dist = toHotspotVec.length();

        const isBeingInspected = inspectedHotspotIdRef.current === item.hotspot.id;
        const closeFade = isBeingInspected
          ? 0.0
          : Math.max(0.12, Math.min(1.0, (dist - 0.75) / 0.85));
        item.beaconMat.opacity = 0.88 * closeFade;
        item.haloMat.opacity = 0.48 * closeFade;
        item.mesh.visible = closeFade > 0.02;
        item.halo.visible = closeFade > 0.02;

        if (dist < 5.6 && dist > 0.05) {
          toHotspotVec.divideScalar(dist);
          const alignment = camDirVec.dot(toHotspotVec);
          if ((alignment > 0.93 || (dist < 1.95 && alignment > 0.8)) && alignment > bestScore) {
            bestScore = alignment;
            bestHotspot = item.hotspot;
          }
        }
      }

      const nextAimId = bestHotspot?.id ?? null;
      if (nextAimId !== aimedHotspotIdRef.current) {
        aimedHotspotIdRef.current = nextAimId;
        setAimedHotspot(bestHotspot);
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      dom.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      dom.removeEventListener("wheel", onWheel);
      dom.removeEventListener("touchstart", onTouchStart);
      dom.removeEventListener("touchmove", onTouchMove);
      dom.removeEventListener("touchend", onTouchEnd);
      dom.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("resize", onResize);
      diamondGeo.dispose();
      haloGeo.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [activeWorld, resetToSpawn]);

  // Left Virtual Thumbstick Touch Handlers (Mobile / Tablet)
  const handleStickTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const t = e.changedTouches[0];
    if (!t) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = 40;
    const dx = Math.max(-maxR, Math.min(maxR, t.clientX - cx));
    const dy = Math.max(-maxR, Math.min(maxR, t.clientY - cy));
    glideRef.current = null;
    stickInputRef.current = {
      touchId: t.identifier,
      originX: cx,
      originY: cy,
      x: dx / maxR,
      y: dy / maxR,
    };
    setStickOffset({ x: dx, y: dy });
  };

  const handleStickTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === stickInputRef.current.touchId) {
        const maxR = 40;
        const rawX = t.clientX - stickInputRef.current.originX;
        const rawY = t.clientY - stickInputRef.current.originY;
        const dist = Math.hypot(rawX, rawY);
        const scale = dist > maxR ? maxR / dist : 1;
        const dx = rawX * scale;
        const dy = rawY * scale;
        stickInputRef.current.x = dx / maxR;
        stickInputRef.current.y = dy / maxR;
        setStickOffset({ x: dx, y: dy });
      }
    }
  };

  const handleStickTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === stickInputRef.current.touchId) {
        stickInputRef.current.touchId = null;
        stickInputRef.current.x = 0;
        stickInputRef.current.y = 0;
        setStickOffset({ x: 0, y: 0 });
      }
    }
  };

  const zoomMultiplier = (58 / fovDeg).toFixed(1);

  return (
    <section
      aria-label="Walkable First-Person 3D Historical Worlds"
      className="border border-gold/45 bg-obsidian shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
    >
      {/* TOP CURATORIAL HEADER & 9-WORLD SELECTOR STRIP */}
      <div className="border-b border-bronze/25 bg-bathymetry px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-gold uppercase">
              <Footprints className="h-3.5 w-3.5" />
              Live Interactive First-Person 3D Worlds · Episode S01E01 ({WORLDS.length} Full-Scale Rooms)
            </div>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-parchment sm:text-3xl">
              Step Inside &amp; Walk Around the First-Century Worlds
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
            <span className="border border-tier-verified/45 bg-tier-verified/10 px-2.5 py-1 text-tier-verified uppercase">
              WASD + Arrow Keys + Touch Ready
            </span>
            <span className="border border-bronze/35 bg-obsidian px-2.5 py-1 text-parchment-muted uppercase">
              AgX PBR · {activeWorld.glbSizeMb} MB
            </span>
          </div>
        </div>

        {/* 9 WALKABLE WORLDS SELECTOR */}
        <div
          role="tablist"
          aria-label="Select reconstructed first-century 3D world"
          className="mt-4 flex gap-2 overflow-x-auto pb-1.5"
        >
          {WORLDS.map((w) => {
            const selected = w.id === activeWorld.id;
            return (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectWorld(w.id)}
                className={cn(
                  "group shrink-0 border px-3 py-2 text-left transition-colors",
                  selected
                    ? "border-gold bg-bronze/25 text-parchment"
                    : "border-bronze/25 bg-obsidian/90 text-parchment-muted hover:border-bronze/55 hover:text-parchment"
                )}
              >
                <div className="flex items-center justify-between gap-3 font-mono text-[9.5px] tracking-wider uppercase">
                  <span className={selected ? "text-gold" : "text-bronze"}>
                    World {String(w.number).padStart(2, "0")}
                  </span>
                  <span className="text-slate-archival">{w.chapterTimestamp}</span>
                </div>
                <div className="mt-0.5 max-w-[205px] truncate font-serif text-sm font-semibold">
                  {w.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* INTERACTIVE 3D VIDEO-GAME VIEWPORT + HUD */}
      <div
        ref={shellRef}
        className={cn(
          "relative w-full overflow-hidden bg-obsidian select-none",
          isFullscreen ? "h-screen w-screen" : "h-[520px] sm:h-[640px] lg:h-[700px]"
        )}
      >
        {/* THREE.JS WEBGL CANVAS MOUNT */}
        <div
          ref={canvasMountRef}
          onClick={() => {
            if (!isEntered) {
              enterWorld();
            }
          }}
          className={cn(
            "h-full w-full",
            !isEntered
              ? "cursor-pointer"
              : isPointerLocked
                ? "cursor-none"
                : "cursor-grab active:cursor-grabbing"
          )}
        />

        {/* STREAMING PROGRESS BAR */}
        {!worldLoaded && !loadError && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
            <div className="h-1 w-full bg-obsidian">
              <div
                className="h-full bg-gold transition-all duration-200"
                style={{ width: `${Math.max(12, loadingProgress)}%` }}
              />
            </div>
            <div className="mx-auto mt-3 w-fit border border-gold/40 bg-obsidian/90 px-3.5 py-1.5 font-mono text-[10.5px] tracking-wider text-gold uppercase">
              Streaming 3D Architecture ({activeWorld.title}) ·{" "}
              {loadingProgress > 0 ? `${loadingProgress}%` : "Initializing"}…
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-obsidian/90 p-6 text-center">
            <div className="max-w-md border border-bronze/40 bg-bathymetry p-6">
              <div className="font-mono text-xs text-gold uppercase">3D World Load Notice</div>
              <p className="mt-2 text-sm text-parchment-muted">{loadError}</p>
            </div>
          </div>
        )}

        {/* CLICK / TAP TO ENTER 3D WORLD OVERLAY */}
        {!isEntered && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-obsidian/55 p-4">
            <div className="pointer-events-auto max-w-xl border border-gold/55 bg-obsidian/92 p-5 text-center shadow-[0_24px_64px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-8">
              <div className="inline-flex items-center gap-2 border border-gold/35 bg-bronze/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                <Compass className="h-3.5 w-3.5" />
                World {String(activeWorld.number).padStart(2, "0")} · {activeWorld.eraAndPlace}
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-parchment sm:text-4xl">
                {activeWorld.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-parchment-muted sm:text-sm">
                {activeWorld.subtitle}
              </p>

              <button
                type="button"
                onClick={enterWorld}
                className="mt-5 inline-flex items-center justify-center gap-2.5 border border-gold bg-gold px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-obsidian uppercase transition-transform hover:scale-[1.02] active:scale-[0.99]"
              >
                <Footprints className="h-4 w-4" />
                Click or Tap to Enter 3D World
              </button>

              {/* CLEAR DESKTOP + MOBILE CONTROLS GUIDE */}
              <div className="mt-5 grid gap-2 border-t border-bronze/25 pt-4 text-left font-mono text-[10px] text-parchment-muted sm:grid-cols-2">
                <div className="border border-bronze/20 bg-bathymetry/70 p-2.5">
                  <div className="text-gold uppercase">Desktop Video-Game Controls</div>
                  <div className="mt-1 leading-relaxed">
                    <strong className="text-parchment">W A S D</strong> or{" "}
                    <strong className="text-parchment">↑ ↓ ← →</strong> Walk ·{" "}
                    <strong className="text-parchment">Mouse</strong> Look ·{" "}
                    <strong className="text-parchment">Shift</strong> Brisk Walk ·{" "}
                    <strong className="text-parchment">C</strong> Crouch ·{" "}
                    <strong className="text-parchment">Scroll</strong> Zoom ·{" "}
                    <strong className="text-parchment">E / Click</strong> Inspect
                  </div>
                </div>
                <div className="border border-bronze/20 bg-bathymetry/70 p-2.5">
                  <div className="text-gold uppercase">Phone &amp; Tablet Controls</div>
                  <div className="mt-1 leading-relaxed">
                    <strong className="text-parchment">Left Thumbstick</strong> Walk 360° ·{" "}
                    <strong className="text-parchment">Right Touch-Drag</strong> Look Around ·{" "}
                    <strong className="text-parchment">Tap Gold Beacons</strong> or{" "}
                    <strong className="text-parchment">1–3</strong> Guided Spots
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ACTIVE IN-WORLD FIRST-PERSON HUD */}
        {isEntered && (
          <>
            {/* TOP-LEFT COMPACT LOCATION & TELEMETRY PILL */}
            <div className="pointer-events-none absolute top-3 left-3 z-20 max-w-[62%] border border-bronze/40 bg-obsidian/85 px-3 py-2 backdrop-blur-sm sm:top-4 sm:left-4">
              <div className="truncate font-mono text-[9.5px] tracking-wider text-gold uppercase">
                World {String(activeWorld.number).padStart(2, "0")} · {activeWorld.eraAndPlace}
              </div>
              <div className="truncate font-serif text-sm font-semibold text-parchment sm:text-base">
                {activeWorld.title}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[9.5px] text-slate-archival">
                <span>{isCrouching ? "Stance: Crouched" : "Stance: Standing"}</span>
                {hudElevationM > 0.08 && (
                  <span className="text-gold">· Step Elev +{hudElevationM.toFixed(2)}m</span>
                )}
                {Number(zoomMultiplier) > 1.05 && (
                  <span className="text-gold">· Optical Loupe {zoomMultiplier}×</span>
                )}
              </div>
            </div>

            {/* TOP-RIGHT QUICK ACTION BAR */}
            <div className="absolute top-3 right-3 z-20 flex flex-wrap items-center gap-1 border border-bronze/40 bg-obsidian/88 p-1 backdrop-blur-sm sm:top-4 sm:right-4">
              {!isPointerLocked && !isTouchCapable && (
                <button
                  type="button"
                  onClick={enterWorld}
                  className="border border-gold/50 bg-bronze/20 px-2.5 py-1.5 font-mono text-[10px] text-gold uppercase hover:bg-bronze/35"
                  title="Lock mouse cursor for 360° free-look (Esc unlocks)"
                >
                  Lock Mouse
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsCrouching((c) => !c)}
                className={cn(
                  "px-2 py-1.5 font-mono text-[10px] uppercase transition-colors",
                  isCrouching
                    ? "bg-gold text-obsidian font-semibold"
                    : "text-parchment-muted hover:text-gold"
                )}
                title="Toggle Crouch [C]"
              >
                Crouch [C]
              </button>
              <button
                type="button"
                onClick={() => setFovDeg((f) => Math.max(18, f - 8))}
                aria-label="Optical zoom in"
                className="p-1.5 text-parchment-muted hover:text-gold"
                title="Zoom In (Scroll Up / +)"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setFovDeg((f) => Math.min(64, f + 8))}
                aria-label="Optical zoom out"
                className="p-1.5 text-parchment-muted hover:text-gold"
                title="Zoom Out (Scroll Down / -)"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => resetToSpawn(activeWorld)}
                aria-label="Reset position to room entrance"
                className="p-1.5 text-parchment-muted hover:text-gold"
                title="Reset Spawn [R]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="p-1.5 text-parchment-muted hover:text-gold"
                title="Fullscreen [F]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={exitWalkMode}
                aria-label="Exit walk mode"
                className="p-1.5 text-parchment-muted hover:text-gold"
                title="Pause / Exit Walk Mode"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* SUBTLE CENTER RETICLE CROSSHAIR */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div
                className={cn(
                  "rounded-full border transition-all duration-150",
                  aimedHotspot
                    ? "h-5 w-5 border-gold bg-gold/25 scale-110 shadow-[0_0_16px_rgba(212,175,55,0.75)]"
                    : "h-2.5 w-2.5 border-parchment/65 bg-parchment/20"
                )}
              />
            </div>

            {/* FLOATING [E] / TAP INTERACTION PROMPT WHEN AIMED AT A 3D MONUMENT */}
            {aimedHotspot && !inspectedHotspot && (
              <div className="absolute bottom-20 left-1/2 z-20 -translate-x-1/2 px-3">
                <button
                  type="button"
                  onClick={() => {
                    if (document.pointerLockElement) {
                      try {
                        document.exitPointerLock();
                      } catch {
                        // ignore
                      }
                    }
                    setInspectedHotspot(aimedHotspot);
                  }}
                  className="inline-flex items-center gap-2 border border-gold bg-obsidian/92 px-4 py-2 font-mono text-[11px] tracking-wider text-gold uppercase shadow-[0_12px_32px_rgba(0,0,0,0.85)] backdrop-blur-md hover:bg-bronze/25"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>[E] or Click — Inspect: {aimedHotspot.title}</span>
                </button>
              </div>
            )}

            {/* MOBILE / TABLET LEFT VIRTUAL ANALOG THUMBSTICK */}
            {isTouchCapable && (
              <div
                onTouchStart={handleStickTouchStart}
                onTouchMove={handleStickTouchMove}
                onTouchEnd={handleStickTouchEnd}
                onTouchCancel={handleStickTouchEnd}
                className=" absolute bottom-16 left-4 z-20 flex h-28 w-28 touch-none items-center justify-center rounded-full border-2 border-gold/45 bg-obsidian/65 backdrop-blur-sm"
                aria-label="Virtual walking thumbstick"
              >
                <div
                  style={{
                    transform: `translate(${stickOffset.x}px, ${stickOffset.y}px)`,
                  }}
                  className="h-11 w-11 rounded-full border border-gold bg-gold/35 shadow-[0_0_14px_rgba(212,175,55,0.45)]"
                />
              </div>
            )}

            {/* BOTTOM GUIDED WAYPOINT TELEPORT & CONTROLS STRIP */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-between gap-2 border-t border-bronze/30 bg-obsidian/88 px-3 py-2 backdrop-blur-md sm:px-4">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <span className="hidden shrink-0 font-mono text-[9.5px] tracking-wider text-bronze uppercase md:inline">
                  Guided Spots:
                </span>
                <button
                  type="button"
                  onClick={() => resetToSpawn(activeWorld)}
                  className="shrink-0 border border-bronze/30 bg-bathymetry px-2.5 py-1 font-mono text-[10px] text-parchment-muted uppercase hover:border-gold hover:text-gold"
                >
                  Entrance
                </button>
                {activeWorld.hotspots.map((hs, idx) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => glideToHotspot(hs, true)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] transition-colors",
                      inspectedHotspot?.id === hs.id
                        ? "border-gold bg-bronze/25 text-gold"
                        : "border-bronze/30 bg-bathymetry text-parchment-muted hover:border-gold/65 hover:text-parchment"
                    )}
                  >
                    <Eye className="h-3 w-3 text-gold" />
                    <span className="max-w-[175px] truncate">
                      [{idx + 1}] {hs.title}
                    </span>
                  </button>
                ))}
              </div>

              <div className="hidden font-mono text-[10px] text-slate-archival xl:block">
                Walk: <span className="text-parchment">WASD / Arrows</span> · Run:{" "}
                <span className="text-parchment">Shift</span> · Crouch:{" "}
                <span className="text-parchment">C</span> · Inspect:{" "}
                <span className="text-parchment">E</span> · Cursor:{" "}
                <span className="text-parchment">Esc</span>
              </div>
            </div>

            {/* CURATORIAL ARTIFACT & EPIGRAPHY INSPECTION DRAWER */}
            {inspectedHotspot && (
              <aside
                aria-label="Artifact Epigraphic Inspection Plaque"
                className="absolute top-16 right-3 bottom-14 z-30 flex w-[calc(100%-1.5rem)] max-w-md flex-col justify-between overflow-y-auto border border-gold/55 bg-obsidian/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.9)] backdrop-blur-md sm:right-4 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-bronze/25 pb-3">
                    <TierBadge tier={inspectedHotspot.tier} />
                    <button
                      type="button"
                      onClick={() => setInspectedHotspot(null)}
                      aria-label="Close inspection plaque"
                      className="border border-bronze/30 p-1 text-parchment-muted hover:border-gold hover:text-gold"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h4 className="mt-3 font-serif text-2xl leading-snug font-semibold text-parchment">
                    {inspectedHotspot.title}
                  </h4>

                  <div className="mt-4 border border-bronze/30 bg-bathymetry p-3.5">
                    <div className="font-mono text-[9.5px] tracking-[0.16em] text-bronze uppercase">
                      Inscribed / Material Witness
                    </div>
                    <p className="mt-1.5 font-mono text-xs leading-relaxed tracking-wide text-gold">
                      {inspectedHotspot.originalText}
                    </p>
                    <p className="mt-2 font-serif text-base italic text-parchment">
                      {inspectedHotspot.translation}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-parchment-muted">
                    {inspectedHotspot.note}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-bronze/25 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setInspectedHotspot(null);
                      enterWorld();
                    }}
                    className="border border-bronze/35 bg-bathymetry px-3 py-2 font-mono text-[10.5px] tracking-wider text-parchment uppercase hover:border-gold hover:text-gold"
                  >
                    Resume Walking
                  </button>

                  <Link
                    href={inspectedHotspot.dossierHref}
                    className="inline-flex items-center gap-1.5 border border-gold bg-bronze/20 px-3.5 py-2 font-mono text-[10.5px] tracking-wider text-gold uppercase hover:bg-bronze/35"
                  >
                    Open Full Dossier
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </aside>
            )}
          </>
        )}
      </div>

      {/* CRAWLABLE ARCHITECTURAL & EPIGRAPHIC INDEX OF ALL 13 WALKABLE 3D WORLDS */}
      <details className="border-t border-bronze/25 bg-bathymetry/70">
        <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-4 py-3.5 font-mono text-xs tracking-wider text-gold uppercase hover:bg-bronze/15 sm:px-6">
          <span>
            Complete Architectural &amp; Epigraphic Directory ({WORLDS.length} Walkable 3D Historical Worlds ·{" "}
            {WORLDS.reduce((acc, w) => acc + w.hotspots.length, 0)} Inscribed &amp; Material Witnesses)
          </span>
          <span className="text-[10.5px] text-parchment-muted">Expand / Inspect Catalog ↓</span>
        </summary>

        <div className="grid gap-4 border-t border-bronze/20 p-4 sm:p-6 md:grid-cols-2">
          {WORLDS.map((w) => (
            <article
              key={w.id}
              id={`world-${w.id}`}
              className="scroll-mt-24 flex flex-col justify-between border border-bronze/25 bg-obsidian p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-wider uppercase">
                  <span className="text-gold">
                    World {String(w.number).padStart(2, "0")} · {w.chapterTimestamp}
                  </span>
                  <span className="text-slate-archival">{w.eraAndPlace}</span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold text-parchment">
                  {w.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-parchment-muted">
                  {w.subtitle}
                </p>

                <ul className="mt-4 space-y-2.5 border-t border-bronze/15 pt-3.5">
                  {w.hotspots.map((hs) => (
                    <li key={hs.id} className="border-l-2 border-gold/45 pl-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-serif text-sm font-semibold text-parchment">
                          {hs.title}
                        </span>
                        <TierBadge tier={hs.tier} />
                      </div>
                      <p className="mt-0.5 font-mono text-[10.5px] text-gold">
                        {hs.originalText}
                      </p>
                      <p className="mt-0.5 text-xs italic text-parchment-muted">
                        {hs.translation}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-archival">
                        {hs.note}{" "}
                        <Link
                          href={hs.dossierHref}
                          className="font-mono text-[10px] text-gold uppercase underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
                        >
                          Dossier →
                        </Link>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-bronze/15 pt-3">
                <span className="font-mono text-[10px] text-slate-archival">
                  AgX PBR · {w.glbSizeMb} MB GLB
                </span>
                <button
                  type="button"
                  onClick={() => selectWorld(w.id)}
                  className="border border-gold/55 bg-bronze/20 px-3 py-1.5 font-mono text-[10px] tracking-wider text-gold uppercase hover:bg-bronze/35"
                >
                  Load in 3D Viewport ↑
                </button>
              </div>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
