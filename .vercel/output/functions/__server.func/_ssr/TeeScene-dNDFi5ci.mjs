import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime, _ as Quaternion, a as Decal, b as Vector3, c as useFrame, d as BufferGeometry, f as CanvasTexture, g as Mesh, h as Matrix4, i as useGLTF, l as useThree, m as MathUtils, n as CameraControls$1, o as useTexture, p as Euler, r as CameraControls, s as Canvas, t as ContactShadows, u as BufferAttribute, v as Raycaster, y as SRGBColorSpace } from "../_libs/@react-three/drei+[...].mjs";
import { i as TEE_COLORS, n as PLACEMENTS, r as PRINTS } from "./monte--B-mb9LA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TeeScene-dNDFi5ci.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
var MODEL_URL = "/models/tshirt.glb";
var TARGET_HEIGHT = 2.05;
/** O modelo tem corte regular; alargamos para aproximar o oversized da SubVerse. */
var WIDEN = 1.35;
/** Carrega o modelo, copia para uma geometria só e normaliza posição/escala. */
function useTeeGeometry() {
	const { scene } = useGLTF(MODEL_URL, false, true);
	return (0, import_react.useMemo)(() => {
		scene.updateMatrixWorld(true);
		let source;
		scene.traverse((o) => {
			if (!source && o.isMesh) source = o;
		});
		if (!source) throw new Error("Modelo da camiseta sem malha");
		const g = new BufferGeometry();
		for (const name of ["position", "normal"]) {
			const a = source.geometry.getAttribute(name);
			const out = new Float32Array(a.count * 3);
			for (let k = 0; k < a.count; k++) {
				out[k * 3] = a.getX(k);
				out[k * 3 + 1] = a.getY(k);
				out[k * 3 + 2] = a.getZ(k);
			}
			g.setAttribute(name, new BufferAttribute(out, 3));
		}
		if (source.geometry.index) g.setIndex(source.geometry.index.clone());
		g.applyMatrix4(source.matrixWorld);
		g.computeBoundingBox();
		const box = g.boundingBox;
		const center = box.getCenter(new Vector3());
		const s = TARGET_HEIGHT / box.getSize(new Vector3()).y;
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
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = "#ffffff";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.font = "240px Anton, 'Arial Narrow', sans-serif";
	ctx.fillText("SUBVERSE", 512, 150, 1e3);
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = 8;
	return tex;
}
var SLEEVE_AZIMUTH = .65;
var raycaster = new Raycaster();
/**
* Acha o ponto da superfície onde a estampa encosta: dispara um raio na
* direção de onde a câmera olha aquele lado e orienta a estampa pela
* normal do tecido (mantendo "em pé").
*/
function surfaceTransform(target, p, art, scale) {
	const [x, y] = p.position;
	let dir;
	if (p.side === "back") dir = new Vector3(0, 0, 1);
	else if (p.side === "sleeve") dir = new Vector3(-Math.sin(SLEEVE_AZIMUTH), 0, -Math.cos(SLEEVE_AZIMUTH));
	else dir = new Vector3(0, 0, -1);
	const origin = new Vector3(p.side === "back" ? -x : x, y, 0).addScaledVector(dir, -5);
	raycaster.set(origin, dir);
	const hit = raycaster.intersectObject(target, false)[0];
	if (!hit?.face) return null;
	const normal = hit.face.normal.clone();
	if (normal.dot(dir) > 0) normal.negate();
	const m = new Matrix4().lookAt(hit.point.clone().add(normal), hit.point, new Vector3(0, 1, 0));
	const q = new Quaternion().setFromRotationMatrix(m);
	q.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), MathUtils.degToRad(p.angle ?? 0)));
	const w = p.size * scale;
	return {
		position: hit.point,
		rotation: new Euler().setFromQuaternion(q),
		scale: new Vector3(w, w * art.aspect, p.side === "sleeve" ? .16 : .32)
	};
}
function PrintDecal({ target, placementId, printId, scale, ink, textures }) {
	const placement = PLACEMENTS.find((p) => p.id === placementId);
	const art = PRINTS.find((p) => p.id === printId);
	const map = textures[art.id] ?? null;
	const t = (0, import_react.useMemo)(() => surfaceTransform(target, placement, art, scale), [
		target,
		placement,
		art,
		scale
	]);
	if (!t) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decal, {
		position: t.position,
		rotation: t.rotation,
		scale: t.scale,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			map,
			transparent: true,
			polygonOffset: true,
			polygonOffsetFactor: -4,
			depthWrite: false,
			roughness: .85,
			color: ink === "white" ? "#f4f4f2" : "#111111"
		})
	});
}
function Tee({ config }) {
	const geometry = useTeeGeometry();
	const probe = (0, import_react.useMemo)(() => new Mesh(geometry), [geometry]);
	const wordmark = (0, import_react.useMemo)(createWordmarkTexture, []);
	const imageUrls = PRINTS.filter((p) => p.src !== "wordmark").map((p) => p.src);
	const loaded = useTexture(imageUrls);
	(0, import_react.useEffect)(() => {
		document.fonts?.load("240px Anton").then(() => {
			const fresh = createWordmarkTexture();
			wordmark.image = fresh.image;
			wordmark.needsUpdate = true;
		});
	}, [wordmark]);
	const textures = (0, import_react.useMemo)(() => {
		const map = { wordmark };
		PRINTS.filter((p) => p.src !== "wordmark").forEach((p, i) => {
			const tex = loaded[i];
			tex.colorSpace = SRGBColorSpace;
			tex.anisotropy = 8;
			map[p.id] = tex;
		});
		return map;
	}, [loaded, wordmark]);
	const color = TEE_COLORS.find((c) => c.id === config.colorId)?.hex ?? "#141414";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		geometry,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color,
			roughness: .92,
			metalness: 0,
			side: 2
		}), Object.keys(config.prints).map((id) => {
			const print = config.prints[id];
			if (!print) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintDecal, {
				target: probe,
				placementId: id,
				printId: print.printId,
				scale: print.scale,
				ink: config.ink,
				textures
			}, `${id}-${print.printId}`);
		})]
	});
}
/** Distância da câmera conforme a largura do palco (celular mais perto). */
function useFitDistance(controls) {
	const width = useThree((s) => s.size.width);
	(0, import_react.useEffect)(() => {
		controls.current?.dollyTo(width < 640 ? 4.3 : 5.4, false);
	}, [width, controls]);
}
var AZIMUTH = {
	front: 0,
	back: Math.PI,
	sleeve: SLEEVE_AZIMUTH
};
function Rig({ focus }) {
	const controls = (0, import_react.useRef)(null);
	const [idle, setIdle] = (0, import_react.useState)(true);
	useFitDistance(controls);
	(0, import_react.useEffect)(() => {
		const c = controls.current;
		if (!c) return;
		c.mouseButtons.right = CameraControls.ACTION.NONE;
		c.mouseButtons.middle = CameraControls.ACTION.NONE;
		c.mouseButtons.wheel = CameraControls.ACTION.DOLLY;
		c.touches.two = CameraControls.ACTION.TOUCH_DOLLY;
		c.touches.three = CameraControls.ACTION.NONE;
	}, []);
	(0, import_react.useEffect)(() => {
		if (!focus || !controls.current) return;
		setIdle(false);
		controls.current.rotateTo(AZIMUTH[focus.side], Math.PI / 2, true);
	}, [focus]);
	useFrame((_, delta) => {
		if (idle && controls.current) controls.current.rotate(delta * .35, 0, false);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraControls$1, {
		ref: controls,
		makeDefault: true,
		minDistance: 3.2,
		maxDistance: 7,
		minPolarAngle: Math.PI / 2.8,
		maxPolarAngle: Math.PI / 1.6,
		smoothTime: .35,
		onControlStart: () => setIdle(false)
	});
}
function TeeScene({ config, focus, onCanvas, autoRotate = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		dpr: [1, 1.75],
		camera: {
			position: [
				0,
				.05,
				5.4
			],
			fov: 34
		},
		gl: {
			preserveDrawingBuffer: true,
			antialias: true
		},
		onCreated: ({ gl }) => onCanvas?.(gl.domElement),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .7 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
				"#ffffff",
				"#3a3a3a",
				.6
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					2.5,
					3,
					4
				],
				intensity: 1.8
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					-2.5,
					2,
					3
				],
				intensity: .6
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					-3,
					1.5,
					-3.5
				],
				intensity: .9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tee, { config })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
				position: [
					0,
					-1.08,
					0
				],
				opacity: .45,
				scale: 4,
				blur: 2.6,
				far: 2.2
			}),
			autoRotate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rig, { focus }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaticRig, { focus })
		]
	});
}
/** Sem giro automático (movimento reduzido). */
function StaticRig({ focus }) {
	const controls = (0, import_react.useRef)(null);
	useFitDistance(controls);
	(0, import_react.useEffect)(() => {
		if (!focus || !controls.current) return;
		controls.current.rotateTo(AZIMUTH[focus.side], Math.PI / 2, false);
	}, [focus]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraControls$1, {
		ref: controls,
		makeDefault: true,
		minDistance: 3.2,
		maxDistance: 7
	});
}
//#endregion
export { TeeScene as default };
