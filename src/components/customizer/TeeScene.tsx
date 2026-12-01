/**
 * SUBVERSE — Cena 3D do "Monte sua peça" (protótipo).
 *
 * A camiseta é gerada no código (silhueta oversized extrudada com bordas
 * arredondadas). Quando houver o modelo real (.glb) do corte da marca, basta
 * trocar `TeeBody` por um <primitive> carregado com useGLTF — os decals
 * continuam funcionando do mesmo jeito.
 *
 * Carregado sob demanda (React.lazy) só na rota /monte: three.js não pesa o
 * resto do site.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  CameraControls,
  CameraControlsImpl,
  ContactShadows,
  Decal,
  useTexture,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  PLACEMENTS,
  PRINTS,
  TEE_COLORS,
  type Placement,
  type PlacementId,
  type PrintArt,
  type TeeConfig,
} from "@/data/customizer";

/* ───────────────────────────── geometria da peça ─────────────────────────── */

const FRONT_Z = 0.111; // face da frente (depth/2 + bevel)

function createTeeGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0.22, 1.04);
  s.quadraticCurveTo(0.42, 1.02, 0.62, 0.96); // ombro caído
  s.lineTo(1.08, 0.64); // topo da manga
  s.lineTo(0.91, 0.395); // punho
  s.lineTo(0.66, 0.57); // baixo da manga
  s.quadraticCurveTo(0.64, 0.55, 0.64, 0.46); // axila
  s.lineTo(0.64, -0.98); // lateral reta (boxy)
  s.lineTo(-0.64, -0.98); // barra
  s.lineTo(-0.64, 0.46);
  s.quadraticCurveTo(-0.64, 0.55, -0.66, 0.57);
  s.lineTo(-0.91, 0.395);
  s.lineTo(-1.08, 0.64);
  s.lineTo(-0.62, 0.96);
  s.quadraticCurveTo(-0.42, 1.02, -0.22, 1.04);
  s.absarc(0, 1.04, 0.22, Math.PI, 2 * Math.PI, false); // decote

  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.061,
    bevelSize: 0.045,
    bevelSegments: 10,
    curveSegments: 48,
  });
  g.translate(0, 0, -0.05);
  g.computeVertexNormals();
  return g;
}

/** Textura de malha (ruído fino) usada como relevo do tecido. */
function createKnitTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = i % size;
    const rib = Math.sin(x * 1.6) * 18; // nervuras verticais sutis
    const v = 128 + rib + (Math.random() - 0.5) * 70;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

/** Letreiro SUBVERSE desenhado em canvas (estampa provisória). */
function createWordmarkTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 288;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "240px Anton, 'Arial Narrow', sans-serif";
  ctx.fillText("SUBVERSE", 512, 150, 1000);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ───────────────────────────────── decals ────────────────────────────────── */

function decalTransform(p: Placement, art: PrintArt, scale: number) {
  const w = p.size * scale;
  const h = w * art.aspect;
  const angle = THREE.MathUtils.degToRad(p.angle ?? 0);
  if (p.side === "back") {
    return {
      position: [-p.position[0], p.position[1], -FRONT_Z] as [number, number, number],
      rotation: [0, Math.PI, -angle] as [number, number, number],
      scale: [w, h, 0.3] as [number, number, number],
    };
  }
  return {
    position: [p.position[0], p.position[1], FRONT_Z] as [number, number, number],
    rotation: [0, 0, angle] as [number, number, number],
    scale: [w, h, 0.3] as [number, number, number],
  };
}

function PrintDecal({
  placementId,
  printId,
  scale,
  ink,
  textures,
}: {
  placementId: PlacementId;
  printId: string;
  scale: number;
  ink: "white" | "black";
  textures: Record<string, THREE.Texture>;
}) {
  const placement = PLACEMENTS.find((p) => p.id === placementId)!;
  const art = PRINTS.find((p) => p.id === printId)!;
  const map = textures[art.id] ?? null;
  const t = decalTransform(placement, art, scale);
  return (
    <Decal position={t.position} rotation={t.rotation} scale={t.scale}>
      <meshStandardMaterial
        map={map}
        transparent
        polygonOffset
        polygonOffsetFactor={-4}
        depthWrite={false}
        roughness={0.85}
        color={ink === "white" ? "#f4f4f2" : "#111111"}
      />
    </Decal>
  );
}

/* ──────────────────────────────── a camiseta ─────────────────────────────── */

function Tee({ config }: { config: TeeConfig }) {
  const geometry = useMemo(createTeeGeometry, []);
  const knit = useMemo(createKnitTexture, []);
  const wordmark = useMemo(createWordmarkTexture, []);
  const imageUrls = PRINTS.filter((p) => p.src !== "wordmark").map((p) => p.src);
  const loaded = useTexture(imageUrls);

  // Redesenha o letreiro quando a fonte Anton terminar de carregar
  useEffect(() => {
    document.fonts?.load("240px Anton").then(() => {
      const fresh = createWordmarkTexture();
      wordmark.image = fresh.image;
      wordmark.needsUpdate = true;
    });
  }, [wordmark]);

  const textures = useMemo(() => {
    const map: Record<string, THREE.Texture> = { wordmark };
    PRINTS.filter((p) => p.src !== "wordmark").forEach((p, i) => {
      const tex = loaded[i]!;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      map[p.id] = tex;
    });
    return map;
  }, [loaded, wordmark]);

  const color = TEE_COLORS.find((c) => c.id === config.colorId)?.hex ?? "#141414";
  const ribColor = useMemo(() => new THREE.Color(color).multiplyScalar(0.82), [color]);

  return (
    <group position={[0, -0.02, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={color}
          roughness={0.93}
          metalness={0}
          bumpMap={knit}
          bumpScale={0.35}
        />
        {(Object.keys(config.prints) as PlacementId[]).map((id) => {
          const print = config.prints[id];
          if (!print) return null;
          return (
            <PrintDecal
              key={`${id}-${print.printId}`}
              placementId={id}
              printId={print.printId}
              scale={print.scale}
              ink={config.ink}
              textures={textures}
            />
          );
        })}
      </mesh>

      {/* Gola canelada */}
      <mesh position={[0, 1.04, 0]} rotation={[0, 0, Math.PI]} scale={[1, 1, 2.7]}>
        <torusGeometry args={[0.222, 0.05, 20, 72, Math.PI]} />
        <meshStandardMaterial color={ribColor} roughness={0.95} bumpMap={knit} bumpScale={0.5} />
      </mesh>
    </group>
  );
}

/* ─────────────────────────────── câmera e cena ───────────────────────────── */

/** Distância da câmera conforme a largura do palco (celular mais perto). */
function useFitDistance(controls: React.RefObject<CameraControlsImpl | null>) {
  const width = useThree((s) => s.size.width);
  useEffect(() => {
    void controls.current?.dollyTo(width < 640 ? 4.3 : 5.4, false);
  }, [width, controls]);
}

const AZIMUTH: Record<Placement["side"], number> = { front: 0, back: Math.PI, sleeve: 0.65 };

function Rig({ focus }: { focus: { side: Placement["side"]; nonce: number } | null }) {
  const controls = useRef<CameraControlsImpl>(null);
  const [idle, setIdle] = useState(true);
  useFitDistance(controls);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    c.mouseButtons.right = CameraControlsImpl.ACTION.NONE;
    c.mouseButtons.middle = CameraControlsImpl.ACTION.NONE;
    c.mouseButtons.wheel = CameraControlsImpl.ACTION.DOLLY;
    c.touches.two = CameraControlsImpl.ACTION.TOUCH_DOLLY;
    c.touches.three = CameraControlsImpl.ACTION.NONE;
  }, []);

  // Ao escolher um local, gira a câmera até ele
  useEffect(() => {
    if (!focus || !controls.current) return;
    setIdle(false);
    void controls.current.rotateTo(AZIMUTH[focus.side], Math.PI / 2, true);
  }, [focus]);

  // Giro lento até a pessoa interagir
  useFrame((_, delta) => {
    if (idle && controls.current) controls.current.rotate(delta * 0.35, 0, false);
  });

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={3.2}
      maxDistance={7}
      minPolarAngle={Math.PI / 2.8}
      maxPolarAngle={Math.PI / 1.6}
      smoothTime={0.35}
      onControlStart={() => setIdle(false)}
    />
  );
}

export default function TeeScene({
  config,
  focus,
  onCanvas,
  autoRotate = true,
}: {
  config: TeeConfig;
  focus: { side: Placement["side"]; nonce: number } | null;
  onCanvas?: (canvas: HTMLCanvasElement) => void;
  autoRotate?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 5.4], fov: 34 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      onCreated={({ gl }) => onCanvas?.(gl.domElement)}
    >
      <ambientLight intensity={0.7} />
      <hemisphereLight args={["#ffffff", "#3a3a3a", 0.6]} />
      <directionalLight position={[2.5, 3, 4]} intensity={1.8} />
      <directionalLight position={[-2.5, 2, 3]} intensity={0.6} />
      <directionalLight position={[-3, 1.5, -3.5]} intensity={0.9} />
      <Suspense fallback={null}>
        <Tee config={config} />
      </Suspense>
      <ContactShadows position={[0, -1.12, 0]} opacity={0.45} scale={4} blur={2.6} far={2.2} />
      {autoRotate ? <Rig focus={focus} /> : <StaticRig focus={focus} />}
    </Canvas>
  );
}

/** Sem giro automático (movimento reduzido). */
function StaticRig({ focus }: { focus: { side: Placement["side"]; nonce: number } | null }) {
  const controls = useRef<CameraControlsImpl>(null);
  useFitDistance(controls);
  useEffect(() => {
    if (!focus || !controls.current) return;
    void controls.current.rotateTo(AZIMUTH[focus.side], Math.PI / 2, false);
  }, [focus]);
  return <CameraControls ref={controls} makeDefault minDistance={3.2} maxDistance={7} />;
}
