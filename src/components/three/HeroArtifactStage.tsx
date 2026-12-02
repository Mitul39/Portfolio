"use client";

import { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface ArtifactSpec {
  id: string;
  targetId: string;
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
  bg: string;
  desktopPos: [number, number, number];
  desktopRot: [number, number, number];
  mobilePos: [number, number, number];
  mobileRot: [number, number, number];
}

const ARTIFACTS: ArtifactSpec[] = [
  {
    id: "devmirror",
    targetId: "work",
    tag: "01 / CLOUD IDE",
    title: "DevMirror",
    subtitle: "Monaco · Yjs CRDT · WebSockets",
    accent: "#C8B6E2",
    bg: "#12131A",
    desktopPos: [-5.15, 1.5, -1.7],
    desktopRot: [0.12, 0.34, -0.06],
    mobilePos: [-1.45, 2.55, -2.6],
    mobileRot: [0.14, 0.22, -0.05],
  },
  {
    id: "cmapss",
    targetId: "chapter-02",
    tag: "02 / TELEMETRY ML",
    title: "C-MAPSS RUL",
    subtitle: "RMSE 13.04 · R² 0.90 · CNN-BiLSTM",
    accent: "#D4A359",
    bg: "#151310",
    desktopPos: [5.2, 1.35, -1.5],
    desktopRot: [0.1, -0.36, 0.05],
    mobilePos: [1.45, 2.45, -2.8],
    mobileRot: [0.12, -0.24, 0.06],
  },
  {
    id: "smartcom",
    targetId: "chapter-03",
    tag: "03 / PUBLICATION",
    title: "SmartCom 2025",
    subtitle: "LightGBM · NLP · Pune",
    accent: "#D8A7B1",
    bg: "#171115",
    desktopPos: [-4.95, -1.65, -1.3],
    desktopRot: [-0.12, 0.3, 0.05],
    mobilePos: [-1.35, -2.5, -2.7],
    mobileRot: [-0.1, 0.2, 0.04],
  },
  {
    id: "techelecon",
    targetId: "chapter-04-experience",
    tag: "04 / INTERNSHIP",
    title: "Tech Elecon",
    subtitle: "Data Science · Random Forest · XGBoost",
    accent: "#C8B6E2",
    bg: "#111216",
    desktopPos: [5.05, -1.55, -1.8],
    desktopRot: [-0.1, -0.3, -0.05],
    mobilePos: [1.35, -2.55, -2.5],
    mobileRot: [-0.12, -0.22, -0.05],
  },
];

function navigateToArtifactTarget(targetId: string) {
  const el = document.getElementById(targetId);
  if (!el) return;

  const section = el.closest(".spatial-section") as HTMLElement | null;
  if (section && el !== section) {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const offsetInside = el.offsetTop;
    window.scrollTo({
      top: Math.max(0, sectionTop + offsetInside - 72),
      behavior: "smooth",
    });
    return;
  }

  const rect = el.getBoundingClientRect();
  window.scrollTo({
    top: Math.max(0, rect.top + window.scrollY),
    behavior: "smooth",
  });
}

function createArtifactTexture(spec: ArtifactSpec): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Card background
    ctx.fillStyle = spec.bg;
    ctx.fillRect(0, 0, 512, 320);

    // Subtle hairline border
    ctx.strokeStyle = "rgba(245, 241, 234, 0.16)";
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, 500, 308);

    // Top accent bar
    ctx.fillStyle = spec.accent;
    ctx.fillRect(28, 30, 48, 3);

    // Tag
    ctx.fillStyle = spec.accent;
    ctx.font = "500 18px monospace";
    ctx.fillText(spec.tag, 28, 66);

    // Title
    ctx.fillStyle = "#F5F1EA";
    ctx.font = "500 44px Georgia, serif";
    ctx.fillText(spec.title, 28, 152);

    // Subtitle
    ctx.fillStyle = "rgba(245, 241, 234, 0.72)";
    ctx.font = "400 20px sans-serif";
    ctx.fillText(spec.subtitle, 28, 204);

    // Bottom rule + index marker
    ctx.strokeStyle = "rgba(245, 241, 234, 0.12)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(28, 250);
    ctx.lineTo(484, 250);
    ctx.stroke();

    ctx.fillStyle = "rgba(245, 241, 234, 0.45)";
    ctx.font = "400 15px monospace";
    ctx.fillText("MITUL MISTRY · PORTFOLIO ARTIFACT", 28, 282);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function ArtifactPlane({
  spec,
  index,
  inView,
  isMobile,
  pointerRef,
  scrollRef,
}: {
  spec: ArtifactSpec;
  index: number;
  inView: boolean;
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const arrivalRef = useRef(0);
  const prevInViewRef = useRef(inView);
  const texture = useMemo(() => createArtifactTexture(spec), [spec]);

  useEffect(() => {
    return () => {
      texture.dispose();
      document.body.style.cursor = "auto";
    };
  }, [texture]);

  useEffect(() => {
    if (inView && !prevInViewRef.current) {
      arrivalRef.current = 0;
    }
    prevInViewRef.current = inView;
  }, [inView]);

  const basePos = isMobile ? spec.mobilePos : spec.desktopPos;
  const baseRot = isMobile ? spec.mobileRot : spec.desktopRot;
  const planeScale = isMobile ? 0.56 : 1;

  const flipDirection = index % 2 === 0 ? 1 : -1;
  const initPos: [number, number, number] = [
    basePos[0] * 1.18,
    basePos[1] - 0.45,
    basePos[2] - 2.8,
  ];
  const initRot: [number, number, number] = [
    baseRot[0] + (index < 2 ? -0.18 : 0.18),
    baseRot[1] + Math.PI * 0.68 * flipDirection,
    baseRot[2],
  ];

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Clamp delta to prevent frame-spike jumps on initial load or tab resume
    const dt = Math.min(delta, 0.05);

    // Advance staggered arrival (0 -> 1) cleanly on load or re-arrival
    arrivalRef.current = Math.min(1, arrivalRef.current + dt * 0.88);
    const delay = index * 0.09;
    const rawT = Math.min(1, Math.max(0, (arrivalRef.current - delay) / (1 - delay)));
    // Quartic ease-out for silky deceleration without abrupt stops
    const easeT = 1 - Math.pow(1 - rawT, 4);

    const h = window.innerHeight || 900;
    const s = Math.min(1, Math.max(0, window.scrollY / h));
    scrollRef.current = s;

    // Controlled scroll choreography: artifacts drift outward & tilt gently
    const spreadX = basePos[0] * (1 + s * 0.45);
    const spreadY = basePos[1] - s * 1.4;
    const spreadZ = basePos[2] - s * 1.8;

    const targetRotX = baseRot[0] + pointerRef.current.y * 0.12 + s * 0.25;
    const targetRotY = baseRot[1] + pointerRef.current.x * 0.16;

    const desiredX = THREE.MathUtils.lerp(initPos[0], spreadX, easeT);
    const desiredY = THREE.MathUtils.lerp(initPos[1], spreadY, easeT);
    const desiredZ = THREE.MathUtils.lerp(initPos[2], spreadZ, easeT);
    const desiredRotX = THREE.MathUtils.lerp(initRot[0], targetRotX, easeT);
    const desiredRotY = THREE.MathUtils.lerp(initRot[1], targetRotY, easeT);

    // Frame-rate-independent exponential smoothing
    const smoothFactor = 1 - Math.exp(-(rawT < 1 ? 14 : 6) * dt);

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      desiredX,
      smoothFactor
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      desiredY,
      smoothFactor
    );
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      desiredZ,
      smoothFactor
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      desiredRotX,
      smoothFactor
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      desiredRotY,
      smoothFactor
    );

    if (materialRef.current) {
      const targetOpacity = (hovered ? 1 : 0.94) * Math.min(1, rawT * 2.4);
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        targetOpacity,
        1 - Math.exp(-12 * dt)
      );
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.28}>
      <mesh
        ref={meshRef}
        position={initPos}
        rotation={initRot}
        scale={[planeScale, planeScale, 1]}
        onClick={(e) => {
          e.stopPropagation();
          navigateToArtifactTarget(spec.targetId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          setHovered(true);
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
          setHovered(false);
        }}
      >
        <planeGeometry args={[2.75, 1.72]} />
        <meshStandardMaterial
          ref={materialRef}
          map={texture}
          roughness={0.26}
          metalness={0.42}
          transparent
          opacity={0}
        />
      </mesh>
    </Float>
  );
}

function StageContent({
  inView,
  pointerRef,
  scrollRef,
}: {
  inView: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const { camera, viewport } = useThree();
  const isMobile = viewport.width < 6.2;

  useFrame((_, delta) => {
    const targetX = pointerRef.current.x * 0.35;
    const targetY = pointerRef.current.y * 0.22;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 2.5);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, delta * 2.5);
    camera.lookAt(0, 0, -1);
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#F5F1EA" />
      <directionalLight position={[4, 6, 5]} intensity={1.65} color="#D4A359" />
      <pointLight position={[0, 1.5, 4]} intensity={0.9} color="#E6B96E" />
      <directionalLight position={[-5, -3, 3]} intensity={0.65} color="#C8B6E2" />

      {ARTIFACTS.map((spec, idx) => (
        <ArtifactPlane
          key={spec.id}
          spec={spec}
          index={idx}
          inView={inView}
          isMobile={isMobile}
          pointerRef={pointerRef}
          scrollRef={scrollRef}
        />
      ))}
    </>
  );
}

export default function HeroArtifactStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    const onScroll = () => {
      const h = window.innerHeight || 900;
      const visible = window.scrollY < h * 1.1;
      setInView((prev) => (prev === visible ? prev : visible));
    };
    onScroll();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden"
    >
      <Suspense fallback={null}>
        <Canvas
          frameloop={inView ? "always" : "never"}
          camera={{ position: [0, 0, 8.2], fov: 44 }}
          dpr={[1, 1.25]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <StageContent inView={inView} pointerRef={pointerRef} scrollRef={scrollRef} />
        </Canvas>
      </Suspense>
    </div>
  );
}
