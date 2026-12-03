/**
 * SUBVERSE — Cena 3D do "Monte sua peça" (protótipo).
 *
 * Usa um modelo 3D real de camiseta (public/models/tshirt.glb). Para trocar
 * pelo corte da SubVerse, basta substituir o arquivo e ajustar WIDEN e as
 * posições em data/customizer.ts — as estampas são projetadas na superfície.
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
  useGLTF,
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

/* ─────────────────────────────── modelo 3D ───────────────────────────────── */

// Modelo base: "Tshirt" por Tabbuso (Sketchfab), licença CC-BY 4.0.
// Otimizado com gltf-transform (373k → 45k triângulos, 10,9 MB → 216 KB, meshopt).
const MODEL_URL = "/models/tshirt.glb";
const TARGET_HEIGHT = 2.05;
/** O modelo tem corte regular; alargamos para aproximar o oversized da SubVerse. */
const WIDEN = 1.35;

/** Carrega o modelo, copia para uma geometria só e normaliza posição/escala. */
function useTeeGeometry() {
  // sem Draco (não baixa decoder de CDN), com meshopt (decoder embutido)
  const { scene } = useGLTF(MODEL_URL, false, true);
  return useMemo(() => {
    scene.updateMatrixWorld(true);
    let source: THREE.Mesh | undefined;
    scene.traverse((o) => {
      if (!source && (o as THREE.Mesh).isMesh) source = o as THREE.Mesh;
    });
    if (!source) throw new Error("Modelo da camiseta sem malha");

    // Atributos vêm quantizados (int16 normalizado); copiamos para float
    const g = new THREE.BufferGeometry();
    for (const name of ["position", "normal"] as const) {
      const a = source.geometry.getAttribute(name);
      const out = new Float32Array(a.count * 3);
      for (let k = 0; k < a.count; k++) {
        out[k * 3] = a.getX(k);
        out[k * 3 + 1] = a.getY(k);
        out[k * 3 + 2] = a.getZ(k);
      }
      g.setAttribute(name, new THREE.BufferAttribute(out, 3));
    }
    if (source.geometry.index) g.setIndex(source.geometry.index.clone());
    g.applyMatrix4(source.matrixWorld);

    g.computeBoundingBox();
    const box = g.boundingBox!;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const s = TARGET_HEIGHT / size.y;
    g.translate(-center.x, -center.y, -center.z);
    g.scale(s * WIDEN, s, s);
    g.computeVertexNormals();
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }, [scene]);
}

useGLTF.preload(MODEL_URL, false, true);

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

/**
 * Ângulo (rad) de onde se vê a manga: câmera e raio da estampa. O modelo tem
 * a manga aberta (~42°); deste ângulo ela aparece "pendurada", como numa foto
 * de perfil, e a estampa fica no meio do que se vê dela.
 */
const SLEEVE_AZIMUTH = 1.2;
const raycaster = new THREE.Raycaster();

/**
 * Acha o ponto da superfície onde a estampa encosta: dispara um raio na
 * direção de onde a câmera olha aquele lado e orienta a estampa pela
 * normal do tecido (mantendo "em pé").
 */
function surfaceTransform(target: THREE.Mesh, p: Placement, art: PrintArt, scale: number) {
  const [x, y] = p.position;
  let dir: THREE.Vector3;
  if (p.side === "back") dir = new THREE.Vector3(0, 0, 1);
  else if (p.side === "sleeve")
    dir = new THREE.Vector3(-Math.sin(SLEEVE_AZIMUTH), 0, -Math.cos(SLEEVE_AZIMUTH));
  else dir = new THREE.Vector3(0, 0, -1);

  const origin = new THREE.Vector3(p.side === "back" ? -x : x, y, 0).addScaledVector(dir, -5);
  raycaster.set(origin, dir);
  const hit = raycaster.intersectObject(target, false)[0];
  if (!hit?.face) return null;

  const normal = hit.face.normal.clone();
  if (normal.dot(dir) > 0) normal.negate(); // normal voltada para fora (para a câmera)
  const m = new THREE.Matrix4().lookAt(
    hit.point.clone().add(normal),
    hit.point,
    new THREE.Vector3(0, 1, 0),
  );
  const q = new THREE.Quaternion().setFromRotationMatrix(m);
  q.multiply(
    new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 0, 1),
      THREE.MathUtils.degToRad(p.angle ?? 0),
    ),
  );

  // Cabe na caixa size × maxHeight (arte alta fica limitada pela altura)
  const w = Math.min(p.size, (p.maxHeight ?? Infinity) / art.aspect) * scale;
  return {
    position: hit.point,
    rotation: new THREE.Euler().setFromQuaternion(q),
    scale: new THREE.Vector3(w, w * art.aspect, p.side === "sleeve" ? 0.16 : 0.32),
  };
}

function PrintDecal({
  target,
  placementId,
  printId,
  scale,
  ink,
  textures,
}: {
  target: THREE.Mesh;
  placementId: PlacementId;
  printId: string;
  scale: number;
  ink: "white" | "black";
  textures: Record<string, THREE.Texture>;
}) {
  const placement = PLACEMENTS.find((p) => p.id === placementId)!;
  const art = PRINTS.find((p) => p.id === printId)!;
  const map = textures[art.id] ?? null;
  const t = useMemo(
    () => surfaceTransform(target, placement, art, scale),
    [target, placement, art, scale],
  );
  if (!t) return null;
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
  const geometry = useTeeGeometry();
  // Malha "sonda" só para os raios das estampas (mesma geometria da peça)
  const probe = useMemo(() => new THREE.Mesh(geometry), [geometry]);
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

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} roughness={0.92} metalness={0} side={THREE.DoubleSide} />
      {(Object.keys(config.prints) as PlacementId[]).map((id) => {
        const print = config.prints[id];
        if (!print) return null;
        return (
          <PrintDecal
            key={`${id}-${print.printId}`}
            target={probe}
            placementId={id}
            printId={print.printId}
            scale={print.scale}
            ink={config.ink}
            textures={textures}
          />
        );
      })}
    </mesh>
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

const AZIMUTH: Record<Placement["side"], number> = {
  front: 0,
  back: Math.PI,
  sleeve: SLEEVE_AZIMUTH,
};

function frame(c: CameraControlsImpl, side: Placement["side"], smooth: boolean) {
  void c.rotateTo(AZIMUTH[side], Math.PI / 2, smooth);
}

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
    frame(controls.current, focus.side, true);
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
      <ContactShadows position={[0, -1.08, 0]} opacity={0.45} scale={4} blur={2.6} far={2.2} />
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
    frame(controls.current, focus.side, false);
  }, [focus]);
  return <CameraControls ref={controls} makeDefault minDistance={3.2} maxDistance={7} />;
}
