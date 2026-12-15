"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import {
  Canvas,
  extend,
  useFrame,
  useThree,
  type ThreeElement,
  type ThreeEvent,
} from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRapier,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
  type RigidBodyProps,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

export interface LanyardCardConfig {
  id: string;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  lanyardWidth?: number;
  anchorPosition?: [number, number, number];
  initialOffset?: number;
  cardScale?: number;
  spawnFromLeft?: boolean;
  onExited?: (id: string) => void;
}

const FRONT_ATLAS_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_ATLAS_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

const imageCache = new Map<string, HTMLImageElement>();
const textureCache = new Map<
  string,
  { texture: THREE.CanvasTexture; users: number }
>();
const texturePending = new Map<string, Promise<THREE.CanvasTexture>>();

function acquireCompositeTexture(
  key: string,
  create: () => Promise<THREE.CanvasTexture>
): Promise<THREE.CanvasTexture> {
  const existing = textureCache.get(key);
  if (existing) {
    existing.users += 1;
    return Promise.resolve(existing.texture);
  }

  let pending = texturePending.get(key);
  if (!pending) {
    pending = create()
      .then((texture) => {
        textureCache.set(key, { texture, users: 0 });
        return texture;
      })
      .finally(() => texturePending.delete(key));
    texturePending.set(key, pending);
  }

  return pending.then((texture) => {
    const entry = textureCache.get(key);
    if (entry) entry.users += 1;
    return texture;
  });
}

function releaseCompositeTexture(key: string) {
  const entry = textureCache.get(key);
  if (!entry) return;
  entry.users -= 1;
  if (entry.users <= 0) {
    entry.texture.dispose();
    textureCache.delete(key);
  }
}

export function preloadPassImage(url?: string | null): Promise<HTMLImageElement | null> {
  if (!url) return Promise.resolve(null);
  const cached = imageCache.get(url);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve) => {
    const img = new Image();
    if (url.startsWith("http://") || url.startsWith("https://")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      imageCache.set(url, img);
      resolve(img);
    };
    img.onerror = (err) => {
      console.warn("[Lanyard] Image load error:", err, url.slice(0, 60));
      resolve(null);
    };
    img.src = url;
    if (img.complete && img.naturalWidth > 0) {
      imageCache.set(url, img);
      resolve(img);
    }
  });
}

function useCompositeCardTexture(
  frontUrl: string | null | undefined,
  backUrl: string | null | undefined,
  fit: "cover" | "contain" = "cover",
  baseMap?: THREE.Texture | null
): THREE.Texture | null {
  const [tex, setTex] = useState<THREE.Texture | null>(() => {
    const key = `${frontUrl || ""}__${backUrl || ""}__${fit}`;
    return textureCache.get(key)?.texture || baseMap || null;
  });

  useEffect(() => {
    if (!frontUrl && !backUrl) {
      const t = setTimeout(() => setTex(baseMap || null), 0);
      return () => clearTimeout(t);
    }
    const key = `${frontUrl || ""}__${backUrl || ""}__${fit}`;
    let mounted = true;
    let acquired = false;
    acquireCompositeTexture(key, async () => {
      const [frontImg, backImg] = await Promise.all([
        preloadPassImage(frontUrl),
        preloadPassImage(backUrl),
      ]);
      if (!frontImg && !backImg) {
        throw new Error("No pass images were available.");
      }

      const canvas = document.createElement("canvas");
      canvas.width = 2048;
      canvas.height = 2048;
      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) throw new Error("Could not create the pass texture.");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, 2048, 2048);

      const drawHalf = (
        img: HTMLImageElement,
        rect: { x: number; y: number; w: number; h: number }
      ) => {
        if (!img.width || !img.height) return;
        const rx = 2048 * rect.x;
        const ry = 2048 * rect.y;
        const rw = 2048 * rect.w;
        const rh = 2048 * rect.h;
        const scale =
          fit === "contain"
            ? Math.min(rw / img.width, rh / img.height)
            : Math.max(rw / img.width, rh / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.drawImage(img, rx + (rw - dw) / 2, ry + (rh - dh) / 2, dw, dh);
        ctx.restore();
      };

      if (frontImg) drawHalf(frontImg, FRONT_ATLAS_RECT);
      if (backImg) drawHalf(backImg, BACK_ATLAS_RECT);

      const canvasTex = new THREE.CanvasTexture(canvas);
      canvasTex.colorSpace = THREE.SRGBColorSpace;
      canvasTex.flipY = baseMap?.flipY ?? true;
      canvasTex.generateMipmaps = true;
      canvasTex.minFilter = THREE.LinearMipmapLinearFilter;
      canvasTex.magFilter = THREE.LinearFilter;
      canvasTex.anisotropy = 16;
      canvasTex.needsUpdate = true;
      return canvasTex;
    })
      .then((texture) => {
        acquired = true;
        if (mounted) setTex(texture);
        else releaseCompositeTexture(key);
      })
      .catch(() => {
        if (mounted) setTex(baseMap || null);
      });

    return () => {
      mounted = false;
      if (acquired) releaseCompositeTexture(key);
    };
  }, [frontUrl, backUrl, fit, baseMap]);

  return tex || baseMap || null;
}

interface GLTFNodes {
  card: THREE.Mesh;
  clip: THREE.Mesh;
  clamp: THREE.Mesh;
}

interface GLTFMaterials {
  base?: THREE.MeshStandardMaterial;
}

type LerpedRigidBody = RapierRigidBody & { lerped?: THREE.Vector3 };

function LanyardBand({
  nodes,
  materials,
  lanyardTexture,
  id,
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = "cover",
  lanyardWidth = 0.85,
  anchorPosition = [0, 4.4, 0],
  initialOffset = 0,
  cardScale = 3.55,
  spawnFromLeft = false,
  onExited,
}: {
  nodes: GLTFNodes;
  materials: GLTFMaterials;
  lanyardTexture: THREE.Texture;
  id: string;
  maxSpeed?: number;
  minSpeed?: number;
  isMobile?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  lanyardWidth?: number;
  anchorPosition?: [number, number, number];
  initialOffset?: number;
  cardScale?: number;
  spawnFromLeft?: boolean;
  onExited?: (id: string) => void;
}) {
  const bandRef = useRef<THREE.Mesh>(null);
  const fixedRef = useRef<RapierRigidBody>(null!);
  const j1Ref = useRef<LerpedRigidBody>(null!);
  const j2Ref = useRef<LerpedRigidBody>(null!);
  const j3Ref = useRef<RapierRigidBody>(null!);
  const cardRef = useRef<RapierRigidBody>(null!);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const attachPt = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);

  const lastScrollRef = useRef(0);
  const scrollVelRef = useRef(0);
  const exitedRef = useRef(false);

  const segmentProps: Partial<RigidBodyProps> = {
    type: "dynamic",
    canSleep: false,
    colliders: false,
    angularDamping: 3.2,
    linearDamping: 3.2,
  };

  const compositeMap = useCompositeCardTexture(
    frontImage,
    backImage,
    imageFit,
    materials?.base?.map
  );

  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = "chordal";
    return c;
  });

  const meshLineArgs = useMemo(
    () => ({
      color: "white",
      resolution: new THREE.Vector2(1000, isMobile ? 2000 : 1000),
      useMap: 1,
      map: lanyardTexture,
      repeat: new THREE.Vector2(-4, 1),
      lineWidth: lanyardWidth,
    }),
    [isMobile, lanyardTexture, lanyardWidth]
  );

  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  const [ax, ay, az] = anchorPosition;
  const startX = spawnFromLeft ? (isMobile ? ax - 4.5 : ax - 4.8) : ax;
  const curX = useRef(startX);
  const curY = useRef(ay);
  const curZ = useRef(az);
  const velX = useRef(0);
  const velY = useRef(0);
  const clipYOffset = -1.2 + 1.228 * cardScale;

  useRopeJoint(fixedRef, j1Ref, [[0, 0, 0], [0, 0, 0], 0.68]);
  useRopeJoint(j1Ref, j2Ref, [[0, 0, 0], [0, 0, 0], 0.68]);
  useRopeJoint(j2Ref, j3Ref, [[0, 0, 0], [0, 0, 0], 0.68]);
  useSphericalJoint(j3Ref, cardRef, [
    [0, 0, 0],
    [0, clipYOffset, -0.05],
  ]);

  const { rapier, world } = useRapier();
  void rapier;
  void world;

  useEffect(() => {
    if (hovered || dragged) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => {
        document.body.style.cursor = "auto";
      };
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const dx = ax - curX.current;
    const dy = ay - curY.current;

    if (Math.abs(dx) > 0.001 || Math.abs(velX.current) > 0.001) {
      velX.current += dx * dt * 22;
      velX.current *= Math.exp(-6.8 * dt);
      curX.current += velX.current * dt;
      if (Math.abs(velX.current) > 0.04 && cardRef.current && !dragged) {
        cardRef.current.wakeUp();
        j1Ref.current?.wakeUp();
        j2Ref.current?.wakeUp();
        j3Ref.current?.wakeUp();
        cardRef.current.applyTorqueImpulse(
          { x: 0, y: -velX.current * dt * 0.2, z: -velX.current * dt * 0.55 },
          true
        );
      }
    } else {
      curX.current = ax;
      velX.current = 0;
    }

    if (Math.abs(dy) > 0.001 || Math.abs(velY.current) > 0.001) {
      velY.current += dy * dt * 22;
      velY.current *= Math.exp(-6.8 * dt);
      curY.current += velY.current * dt;
    } else {
      curY.current = ay;
      velY.current = 0;
    }

    if (ax > 5 && curX.current > 5.2 && !exitedRef.current) {
      exitedRef.current = true;
      onExited?.(id);
    }

    const targetZ = dragged ? az + 1.8 : hovered ? az + 1 : az;
    curZ.current = THREE.MathUtils.lerp(curZ.current, targetZ, 8 * dt);
    fixedRef.current?.setNextKinematicTranslation({
      x: curX.current,
      y: curY.current,
      z: curZ.current,
    });

    const sy = window.scrollY;
    const sDelta = sy - lastScrollRef.current;
    lastScrollRef.current = sy;
    scrollVelRef.current = THREE.MathUtils.lerp(
      scrollVelRef.current,
      sDelta,
      12 * dt
    );

    if (Math.abs(scrollVelRef.current) > 0.05 && cardRef.current && !dragged) {
      const signX = ax < 0 ? -1 : ax > 0 ? 1 : 0;
      const clamped = THREE.MathUtils.clamp(
        0.012 * scrollVelRef.current,
        -0.22,
        0.22
      );
      cardRef.current.wakeUp();
      j1Ref.current?.wakeUp();
      j2Ref.current?.wakeUp();
      j3Ref.current?.wakeUp();
      cardRef.current.applyImpulse(
        {
          x: -(0.35 * clamped) * (signX || 0.4),
          y: -(0.12 * Math.abs(clamped)),
          z: -(0.75 * clamped),
        },
        true
      );
      cardRef.current.applyTorqueImpulse(
        {
          x: 0.5 * clamped,
          y: -(0.18 * clamped) * (signX || 1),
          z: 0.28 * clamped * (signX || 0.5),
        },
        true
      );
    }

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [cardRef, j1Ref, j2Ref, j3Ref, fixedRef].forEach((ref) =>
        ref.current?.wakeUp()
      );
      cardRef.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    if (fixedRef.current && cardRef.current) {
      [j1Ref, j2Ref].forEach((ref) => {
        if (!ref.current) return;
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(
            ref.current.translation() as unknown as THREE.Vector3
          );
        }
        const curT = ref.current.translation();
        const curV = new THREE.Vector3(curT.x, curT.y, curT.z);
        const clampedDist = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(curV))
        );
        ref.current.lerped.lerp(
          curV,
          dt * (minSpeed + clampedDist * (maxSpeed - minSpeed))
        );
      });

      if (j2Ref.current && j1Ref.current) {
        const cardT = cardRef.current.translation();
        const cardR = cardRef.current.rotation();
        quat.set(cardR.x, cardR.y, cardR.z, cardR.w);
        attachPt
          .set(0, clipYOffset, -0.05)
          .applyQuaternion(quat)
          .add(new THREE.Vector3(cardT.x, cardT.y, cardT.z));

        curve.points[0].copy(attachPt);
        if (j2Ref.current.lerped) curve.points[1].copy(j2Ref.current.lerped);
        if (j1Ref.current.lerped) curve.points[2].copy(j1Ref.current.lerped);
        const fT = fixedRef.current.translation();
        curve.points[3].set(fT.x, fT.y, fT.z);

        const geom = bandRef.current?.geometry as
          | { setPoints?: (pts: THREE.Vector3[]) => void }
          | undefined;
        geom?.setPoints?.(curve.getPoints(isMobile ? 16 : 32));
      }

      const av = cardRef.current.angvel();
      const cv = cardRef.current.rotation();
      ang.set(av.x, av.y, av.z);
      rot.set(cv.x, cv.y, cv.z);
      cardRef.current.setAngvel(
        { x: 0.98 * ang.x, y: (ang.y - 0.25 * rot.y) * 0.98, z: 0.98 * ang.z },
        true
      );
    }
  });

  const isHighlighted = hovered || Boolean(dragged);

  return (
    <>
      <RigidBody
        ref={fixedRef}
        {...segmentProps}
        type="kinematicPosition"
        position={[startX, ay, az]}
      />
      <RigidBody
        position={[startX + 0.15 + initialOffset, ay - 0.35, az]}
        ref={j1Ref}
        {...segmentProps}
      >
        <BallCollider args={[0.08]} />
      </RigidBody>
      <RigidBody
        position={[startX + 0.3 + initialOffset, ay - 0.7, az]}
        ref={j2Ref}
        {...segmentProps}
      >
        <BallCollider args={[0.08]} />
      </RigidBody>
      <RigidBody
        position={[startX + 0.45 + initialOffset, ay - 1.05, az]}
        ref={j3Ref}
        {...segmentProps}
      >
        <BallCollider args={[0.08]} />
      </RigidBody>

      <RigidBody
        position={[startX + 0.6 + initialOffset, ay - 1.45, az]}
        ref={cardRef}
        {...segmentProps}
        type={dragged ? "kinematicPosition" : "dynamic"}
      >
        <CuboidCollider
          args={[(cardScale / 2.4) * 1.05, (cardScale / 2.4) * 1.5, 0.015]}
        />
        <group
          scale={cardScale}
          position={[0, -1.2, -0.05]}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            hover(true);
          }}
          onPointerOut={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            hover(false);
          }}
          onPointerUp={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            (e.target as HTMLElement | null)?.releasePointerCapture?.(
              e.pointerId
            );
            drag(false);
          }}
          onPointerDown={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            (e.target as HTMLElement | null)?.setPointerCapture?.(e.pointerId);
            const t = cardRef.current.translation();
            drag(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(t.x, t.y, t.z)));
          }}
        >
          <mesh geometry={nodes.card.geometry} renderOrder={isHighlighted ? 50 : 1}>
            <meshBasicMaterial
              map={compositeMap}
              map-anisotropy={16}
              transparent
              opacity={1}
              toneMapped={false}
            />
          </mesh>
          <mesh geometry={nodes.clip.geometry} renderOrder={isHighlighted ? 50 : 1}>
            <meshStandardMaterial
              color="#E2E8F0"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          <mesh geometry={nodes.clamp.geometry} renderOrder={isHighlighted ? 50 : 1}>
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.88}
              roughness={0.2}
            />
          </mesh>
        </group>
      </RigidBody>

      <mesh ref={bandRef} renderOrder={isHighlighted ? 40 : 0}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[meshLineArgs]}
          depthTest={false}
          map={lanyardTexture}
          lineWidth={lanyardWidth}
        />
      </mesh>
    </>
  );
}

function InitialFrameKick() {
  const { invalidate } = useThree();
  useEffect(() => {
    let ticks = 0;
    const id = setInterval(() => {
      invalidate();
      if (++ticks > 60) clearInterval(id);
    }, 50);
    return () => clearInterval(id);
  }, [invalidate]);
  return null;
}

function CameraUpdater({
  position,
  fov,
  isMobile,
}: {
  position: [number, number, number];
  fov: number;
  isMobile: boolean;
}) {
  const updatedRef = useRef("");
  useFrame((state) => {
    const sig = `${position.join(",")}-${fov}-${isMobile}`;
    if (updatedRef.current === sig) return;
    updatedRef.current = sig;
    const p = isMobile ? ([0, -0.3, 16.5] as const) : position;
    state.camera.position.set(p[0], p[1], p[2]);
    if (state.camera instanceof THREE.PerspectiveCamera && state.camera.fov !== fov) {
      state.camera.fov = fov;
      state.camera.updateProjectionMatrix();
    }
  });
  return null;
}

function LanyardPhysicsScene({
  cards,
  isMobile,
  gravity,
}: {
  cards: LanyardCardConfig[];
  isMobile: boolean;
  gravity: [number, number, number];
}) {
  const gltf = useGLTF("/card.glb") as unknown as {
    nodes: GLTFNodes;
    materials: GLTFMaterials;
  };
  const rawLanyardTex = useTexture("/lanyard.webp");
  const lanyardTex = useMemo(() => {
    const cloned = rawLanyardTex.clone();
    cloned.wrapS = THREE.RepeatWrapping;
    cloned.wrapT = THREE.RepeatWrapping;
    cloned.needsUpdate = true;
    return cloned;
  }, [rawLanyardTex]);

  useEffect(() => () => lanyardTex.dispose(), [lanyardTex]);

  return (
    <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
      {cards.map((card, idx) => (
        <LanyardBand
          key={card.id || idx}
          nodes={gltf.nodes}
          materials={gltf.materials}
          lanyardTexture={lanyardTex}
          id={card.id}
          isMobile={isMobile}
          frontImage={card.frontImage}
          backImage={card.backImage}
          imageFit={card.imageFit || "cover"}
          lanyardWidth={card.lanyardWidth ?? (isMobile ? 0.75 : 0.85)}
          anchorPosition={card.anchorPosition || [0, 4.4, 0]}
          initialOffset={card.initialOffset || 0}
          cardScale={card.cardScale ?? (isMobile ? 3 : 3.55)}
          spawnFromLeft={card.spawnFromLeft}
          onExited={card.onExited}
        />
      ))}
    </Physics>
  );
}

class LanyardErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function Lanyard3D({
  position = [0, -0.4, 14],
  gravity = [0, -36, 0],
  fov = 23,
  transparent = true,
  cards = [],
  fallback,
}: {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
  cards?: LanyardCardConfig[];
  fallback?: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const sync = () => setIsMobile(window.innerWidth < 768);
    const t = setTimeout(sync, 0);
    window.addEventListener("resize", sync);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <LanyardErrorBoundary fallback={fallback || null}>
      <div className="lanyard-wrapper w-full h-full">
        <Canvas
          frameloop="always"
          camera={{ position: isMobile ? [0, -0.3, 16.5] : position, fov }}
          dpr={[1, isMobile ? 1.5 : 2]}
          gl={{
            alpha: transparent,
            antialias: true,
            powerPreference: "high-performance",
            preserveDrawingBuffer: false,
            stencil: false,
            depth: true,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(new THREE.Color(0), transparent ? 0 : 1);
          }}
        >
          <CameraUpdater position={position} fov={fov} isMobile={isMobile} />
          <ambientLight intensity={1.85} />
          <directionalLight position={[0, 4, 10]} intensity={0.5} />
          <directionalLight position={[-4, 4, 6]} intensity={0.3} />
          <Suspense fallback={null}>
            <InitialFrameKick />
            <LanyardPhysicsScene
              cards={cards}
              isMobile={isMobile}
              gravity={gravity}
            />
          </Suspense>
        </Canvas>
      </div>
    </LanyardErrorBoundary>
  );
}

export default Lanyard3D;
