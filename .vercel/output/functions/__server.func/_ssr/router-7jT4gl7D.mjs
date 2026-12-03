import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { a as useSpring, c as useScroll, f as AnimatePresence, i as useAnimationFrame, o as useTransform, p as wrap, r as useVelocity, s as useMotionValue, t as useInView, u as MotionConfig } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { M as notFound, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, l as useRouterState, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Lenis } from "../_libs/lenis.mjs";
import { i as __exportAll } from "./server-c5UWfK5C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ouroboros-BY3SQZk6.js
var ouroboros_default = "/assets/ouroboros-C4Kacdg5.webp";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/primitives-BvP8NbLW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* The SubVerse signature: Ouroboros mascote oficial da marca.
* Preserva a integridade e beleza visual da ilustração em todas as páginas.
*/
function Ouroboros({ className, variant = "intact", alt = "Ouroboros — SubVerse" }) {
	if (variant === "deteriorated") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative inline-flex items-center justify-center select-none", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: ouroboros_default,
			alt,
			width: 500,
			height: 500,
			className: "h-full w-full object-contain contrast-125 opacity-40 grayscale"
		})
	});
	if (variant === "forming") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative inline-flex items-center justify-center select-none", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: ouroboros_default,
			alt,
			width: 500,
			height: 500,
			className: "h-full w-full object-contain contrast-125 brightness-110 opacity-90 transition-transform duration-700"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative inline-flex items-center justify-center select-none", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: ouroboros_default,
			alt,
			width: 500,
			height: 500,
			className: cn("h-full w-full object-contain contrast-125 brightness-110 drop-shadow-[0_0_12px_rgba(255,255,255,0.05)]", variant === "fragmented" && "opacity-85")
		})
	});
}
var LenisContext = (0, import_react.createContext)(null);
function useLenis() {
	return (0, import_react.useContext)(LenisContext);
}
/** Trava o scroll da página (modais, menu mobile) — com e sem Lenis.
*  Contador global: modais um dentro do outro não destravam o fundo antes da hora. */
var activeLocks = 0;
function useScrollLock(active) {
	const lenis = useLenis();
	(0, import_react.useEffect)(() => {
		if (!active) return;
		activeLocks += 1;
		if (activeLocks === 1) {
			lenis?.stop();
			document.body.style.overflow = "hidden";
		}
		return () => {
			activeLocks -= 1;
			if (activeLocks === 0) {
				lenis?.start();
				document.body.style.overflow = "";
			}
		};
	}, [active, lenis]);
}
/** Rola suavemente até um seletor/elemento (usa Lenis quando disponível). */
function useScrollTo() {
	const lenis = useLenis();
	return (target, offset = -72) => {
		if (lenis) {
			lenis.scrollTo(target, {
				offset,
				duration: 1.4
			});
			return;
		}
		const el = typeof target === "string" ? document.querySelector(target) : target;
		if (el instanceof HTMLElement) window.scrollTo({
			top: el.getBoundingClientRect().top + window.scrollY + offset,
			behavior: "smooth"
		});
	};
}
/**
* SUBVERSE — política de movimento.
*
* Decisão da marca: as animações de conteúdo (giro e zoom do Ouroboros,
* textos surgindo, cenas do scroll) aparecem para TODOS. Muitos Windows vêm
* com "efeitos de animação" desligados, o que faria o site parecer parado.
*
* Para quem pede menos movimento no sistema, desligamos só o que pode
* incomodar: scroll suave (Lenis), cursor próprio e cortina entre páginas.
* Esses pontos usam `prefersReducedMotion()` / `useComfortReducedMotion()`.
*
* Em desenvolvimento, `localStorage.setItem("sv-force-motion", "1")` força o
* motion completo mesmo com o sistema em movimento reduzido (para testes).
*/
var QUERY = "(prefers-reduced-motion: reduce)";
function prefersReducedMotion() {
	if (typeof window === "undefined") return false;
	return window.matchMedia(QUERY).matches;
}
/**
* Animações de conteúdo: sempre ligadas (ver política acima). Mantido como
* ponto único caso a marca queira voltar a respeitar a preferência do sistema.
*/
function useReducedMotionSafe() {
	return false;
}
/** Preferência real do sistema, segura para SSR (começa em false). */
function useComfortReducedMotion() {
	const [reduce, setReduce] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia(QUERY);
		const update = () => setReduce(prefersReducedMotion());
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, []);
	return reduce;
}
/**
* SUBVERSE — Curvas de easing e hooks de motion compartilhados.
*/
var EASE_EDITORIAL = [
	.16,
	1,
	.3,
	1
];
var EASE_CURTAIN = [
	.76,
	0,
	.24,
	1
];
/**
* `sync: true` lê o valor já no primeiro render — use só em componentes que
* nunca são renderizados no servidor (ex.: painéis abertos por clique).
*/
function useMediaQuery(query, { sync = false } = {}) {
	const [matches, setMatches] = (0, import_react.useState)(() => sync && typeof window !== "undefined" ? window.matchMedia(query).matches : false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia(query);
		const update = () => setMatches(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, [query]);
	return matches;
}
/** true depois que o componente montou no navegador (nunca no servidor). */
function useMounted() {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	return mounted;
}
/**
* Progresso de scroll (0→1) de um elemento, calculado em JS.
* O Motion tenta acelerar opacity/filter/clip-path ligados ao useScroll com a
* ScrollTimeline/ViewTimeline nativa, mas essa aceleração ignora `offset` em
* seções travadas (sticky) e dessincroniza a animação. Passar por um
* transform de função desliga a aceleração e mantém tudo consistente.
*/
function useScrollProgress(options) {
	const { scrollYProgress } = useScroll(options);
	return useTransform(scrollYProgress, (v) => v);
}
/**
* SUBVERSE — Primitivas de motion editorial.
* O movimento de conteúdo é para todos (ver motion/reducedMotion.ts).
*/
var useIsoLayoutEffect = typeof window === "undefined" ? import_react.useEffect : import_react.useLayoutEffect;
/**
* Título revelado palavra por palavra (ou letra por letra) por máscara.
* Leitores de tela recebem o texto inteiro via aria-label.
*/
function SplitReveal({ text, as: Tag = "span", by = "word", className, delay = 0, stagger, trigger = "view" }) {
	const reduce = useReducedMotionSafe();
	const words = text.split(" ");
	const step = stagger ?? (by === "char" ? .028 : .07);
	let index = 0;
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-10% 0px"
	});
	const active = trigger === "mount" || inView;
	const hidden = reduce ? { opacity: 0 } : {
		y: "110%",
		rotate: 4
	};
	const shown = reduce ? { opacity: 1 } : {
		y: "0%",
		rotate: 0
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		ref,
		className,
		"aria-label": text,
		children: words.map((word, wi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			"aria-hidden": "true",
			className: "inline-block whitespace-nowrap",
			children: [(by === "char" ? Array.from(word) : [word]).map((piece, pi) => {
				const i = index++;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block overflow-hidden pb-[0.06em] align-bottom",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						className: "inline-block origin-bottom-left",
						initial: hidden,
						animate: active ? shown : hidden,
						transition: {
							duration: .95,
							delay: delay + i * step,
							ease: EASE_EDITORIAL
						},
						children: piece
					}, reduce ? "reduced" : "full")
				}, pi);
			}), wi < words.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-block",
				children: "\xA0"
			})]
		}, wi))
	});
}
/**
* Foto com revelação por cortina (clip-path) ao entrar na tela e
* parallax interno enquanto rola.
*/
function ParallaxImage({ src, alt, className, imgClassName, speed = .12, reveal = true, priority = false }) {
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotionSafe();
	const scrollYProgress = useScrollProgress({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		className: `relative overflow-hidden ${className ?? ""}`,
		initial: reveal && !reduce ? { clipPath: "inset(100% 0% 0% 0%)" } : false,
		whileInView: reveal && !reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : {},
		viewport: {
			once: true,
			margin: "-5% 0px"
		},
		transition: {
			duration: 1.2,
			ease: EASE_CURTAIN
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
			src,
			alt,
			loading: priority ? "eager" : "lazy",
			decoding: "async",
			style: reduce ? {} : {
				y,
				scale: 1 + speed * 2.2
			},
			className: `absolute inset-0 h-full w-full object-cover ${imgClassName ?? ""}`
		})
	}, reduce ? "reduced" : "full");
}
/**
* Seção "travada": o conteúdo fica fixo na tela enquanto o scroll
* avança por `height`, e o progresso (0→1) controla a animação.
*/
function Pinned({ height = "300vh", mobileHeight, className, stickyClassName, children, id }) {
	const ref = (0, import_react.useRef)(null);
	const scrollYProgress = useScrollProgress({
		target: ref,
		offset: ["start start", "end end"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref,
		id,
		className: `relative h-[var(--pin-h-mobile)] md:h-[var(--pin-h)] ${className ?? ""}`,
		style: {
			"--pin-h": height,
			"--pin-h-mobile": mobileHeight ?? height
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `sticky top-0 h-[100svh] overflow-hidden ${stickyClassName ?? ""}`,
			children: children(scrollYProgress)
		})
	});
}
function ScrubWord({ word, progress, range }) {
	const opacity = useTransform(progress, range, [.1, 1]);
	const y = useTransform(progress, range, ["0.25em", "0em"]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
		style: {
			opacity,
			y
		},
		className: "inline-block will-change-transform",
		children: [word, "\xA0"]
	});
}
/** Frase que "acende" palavra por palavra conforme o progresso do scroll. */
function ScrubWords({ text, progress, range, className }) {
	const reduce = useReducedMotionSafe();
	const words = text.split(" ");
	const [start, end] = range;
	const span = (end - start) / words.length;
	if (reduce) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: text
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		"aria-label": text,
		children: words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWord, {
			word: w,
			progress,
			range: [start + i * span, start + (i + 1) * span]
		}, i))
	});
}
/**
* Galeria horizontal: no desktop a seção trava e o scroll vertical
* move os itens para o lado. No celular vira um carrossel de swipe.
*/
function HorizontalScroll({ children, header, className, id }) {
	const isDesktop = useMediaQuery("(min-width: 1024px)");
	const reduce = useReducedMotionSafe();
	const pinned = isDesktop && !reduce;
	const sectionRef = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const [distance, setDistance] = (0, import_react.useState)(0);
	useIsoLayoutEffect(() => {
		if (!pinned) return;
		const track = trackRef.current;
		if (!track) return;
		const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(track);
		window.addEventListener("resize", measure);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [pinned]);
	const scrollYProgress = useScrollProgress({
		target: sectionRef,
		offset: ["start start", "end end"]
	});
	const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
	if (!pinned) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: sectionRef,
		id,
		className: `relative py-16 ${className ?? ""}`,
		children: [header?.(scrollYProgress), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 scrollbar-none md:scroll-px-8 md:px-8",
			children
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		id,
		className: `relative ${className ?? ""}`,
		style: { height: `calc(100svh + ${distance}px)` },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16",
			children: [header?.(scrollYProgress), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				ref: trackRef,
				style: { x },
				className: "mt-10 flex w-max gap-8 px-8 will-change-transform",
				children
			})]
		})
	});
}
/** Faixa de texto infinita cuja velocidade e direção seguem o scroll. */
function VelocityMarquee({ text, baseVelocity = -2, className }) {
	const reduce = useReducedMotionSafe();
	const baseX = useMotionValue(0);
	const { scrollY } = useScroll();
	const velocity = useVelocity(scrollY);
	const smoothVelocity = useSpring(velocity, {
		damping: 50,
		stiffness: 400
	});
	const factor = useTransform(smoothVelocity, [0, 1e3], [0, 5], { clamp: false });
	const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
	const direction = (0, import_react.useRef)(1);
	const rootRef = (0, import_react.useRef)(null);
	const visible = useInView(rootRef, { margin: "10% 0px" });
	useAnimationFrame((_, delta) => {
		if (reduce || !visible) return;
		let move = direction.current * baseVelocity * (delta / 1e3);
		const f = factor.get();
		if (f < 0) direction.current = -1;
		else if (f > 0) direction.current = 1;
		move += direction.current * move * f;
		baseX.set(baseX.get() + move);
	});
	const items = Array.from({ length: 4 });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: rootRef,
		className: `relative overflow-hidden whitespace-nowrap select-none ${className ?? ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: { x },
			className: "flex w-max flex-nowrap",
			children: items.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex shrink-0 items-center gap-[0.35em] pr-[0.35em]",
				"aria-hidden": i > 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "h-[0.6em] w-[0.6em] shrink-0 opacity-60" })]
			}, i))
		})
	});
}
/** Puxa levemente o elemento na direção do mouse (só desktop). */
function Magnetic({ children, strength = .3, className }) {
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotionSafe();
	const x = useSpring(0, {
		stiffness: 220,
		damping: 18,
		mass: .4
	});
	const y = useSpring(0, {
		stiffness: 220,
		damping: 18,
		mass: .4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		style: {
			x,
			y
		},
		className: `inline-block ${className ?? ""}`,
		onPointerMove: (e) => {
			if (reduce || e.pointerType !== "mouse" || !ref.current) return;
			const r = ref.current.getBoundingClientRect();
			x.set((e.clientX - (r.left + r.width / 2)) * strength);
			y.set((e.clientY - (r.top + r.height / 2)) * strength);
		},
		onPointerLeave: () => {
			x.set(0);
			y.set(0);
		},
		children
	});
}
/** Linha fina no topo indicando quanto da página já foi lido. */
function ScrollProgressBar() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 140,
		damping: 30,
		mass: .3
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": "true",
		style: { scaleX },
		className: "fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-foreground"
	});
}
/**
* Índice lateral de capítulos (desktop): mostra onde a pessoa está
* e permite pular direto para qualquer seção.
*/
function ChapterNav({ chapters }) {
	const [active, setActive] = (0, import_react.useState)(chapters[0]?.id ?? "");
	const scrollTo = useScrollTo();
	(0, import_react.useEffect)(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
		}, { rootMargin: "-45% 0px -45% 0px" });
		for (const c of chapters) {
			const el = document.getElementById(c.id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, [chapters]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Capítulos da página",
		className: "fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex",
		children: chapters.map((c, i) => {
			const isActive = c.id === active;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => scrollTo(`#${c.id}`, 0),
				className: "group flex cursor-pointer items-center gap-3 text-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `tech text-[0.6rem] tracking-[0.2em] transition-all duration-500 ${isActive ? "opacity-100" : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"}`,
						children: c.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tech w-5 text-right text-[0.6rem] opacity-60",
						children: ["0", i + 1]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-px bg-foreground transition-all duration-500 ${isActive ? "w-10" : "w-4 opacity-40"}` })
				]
			}, c.id);
		})
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/drops-C1yDIA2o.js
var hero_editorial_default = "/assets/hero-editorial-J5U0eys9.jpg";
var artifact_front_default = "/assets/artifact-front-ycX99Yyi.jpg";
var artifact_detail_default = "/assets/artifact-detail-wnW-qOQU.jpg";
var drops = [{
	slug: "001",
	number: "001",
	name: "MOLDADOS",
	status: "ACTIVE",
	period: "2026 — CAPÍTULO I",
	concept: "Ninguém chega inteiro. O primeiro capítulo da SubVerse trata do momento em que a forma imposta racha e algo próprio começa a aparecer no lugar.",
	story: "Registrado em concreto, marquise e madrugada. As peças foram fotografadas nos mesmos lugares onde a pixação decide o que a cidade lê. Nada foi limpo, nada foi corrigido: a mancha faz parte do documento.",
	symbol: "A estampa é uma escrita quebrada — letra condensada, traço de spray, tinta escorrendo. Ela não pede leitura imediata. Quem reconhece, reconhece.",
	ouroboros: "Aqui o Ouroboros aparece incompleto: a boca ainda não encontrou a cauda. Ciclo em formação. O símbolo se fecha nos capítulos seguintes.",
	process: [
		"Rabiscos em papel de padaria, digitalizados sem tratamento",
		"Tinta preta sobre cópia xerox, refotografada três vezes",
		"Malha pesada 240g lavada para perder o brilho de fábrica",
		"Serigrafia com rachadura proposital na cura"
	],
	editionConcept: "EDIÇÃO LIMITADA // PRODUÇÃO RESTRITA",
	edition: {
		made: 0,
		remaining: 0
	},
	pieces: [
		{
			id: "moldados-001",
			code: "MOLDADOS // 001",
			name: "MOLDADOS TEE",
			subtitle: "OVERSIZED HEAVYWEIGHT TEE",
			isHero: true,
			isConcept: true,
			fabric: "100% ALGODÃO 240G",
			fit: "OVERSIZED BOXY",
			weight: "240g / m²",
			specs: "100% ALGODÃO 240G · BOXY OVERSIZED",
			edition: "EDIÇÃO LIMITADA",
			editionUnits: "SEM REPOSIÇÃO",
			status: "ACTIVE",
			sizes: [
				"P",
				"M",
				"G",
				"GG"
			],
			image: hero_editorial_default,
			images: [
				{
					src: hero_editorial_default,
					label: "EDITORIAL / 01"
				},
				{
					src: artifact_front_default,
					label: "FRENTE / 02"
				},
				{
					src: artifact_detail_default,
					label: "DETALHE / 03"
				}
			],
			detailsImage: artifact_front_default,
			description: "Modelagem boxy estruturada com estampa em serigrafia de cura aberta sob o símbolo do Ouroboros em formação."
		},
		{
			id: "moldados-002",
			code: "MOLDADOS // 002",
			name: "MOLDADOS HOODIE",
			subtitle: "HEAVY FLEECE HOODIE",
			isHero: false,
			isConcept: true,
			fabric: "FRENCH TERRY 420G",
			fit: "BOXY STRUCTURED",
			weight: "420g / m²",
			specs: "FRENCH TERRY 420G · BOXY STRUCTURED",
			edition: "EDIÇÃO LIMITADA",
			editionUnits: "SEM REPOSIÇÃO",
			status: "ACTIVE",
			sizes: [
				"P",
				"M",
				"G",
				"GG"
			],
			image: artifact_detail_default,
			images: [{
				src: artifact_detail_default,
				label: "DETALHE MACRO"
			}, {
				src: hero_editorial_default,
				label: "LOOKBOOK"
			}],
			description: "Gramatura extrema com acabamento canelado denso e bordado tonal sutil do Ouroboros."
		},
		{
			id: "moldados-003",
			code: "MOLDADOS // 003",
			name: "MOLDADOS PANTS",
			subtitle: "RAW CARPENTER PANTS",
			isHero: false,
			isConcept: true,
			fabric: "SARJA PESADA 320G",
			fit: "WIDE LEG RELAXED",
			weight: "320g / m²",
			specs: "SARJA PESADA 320G · WIDE LEG",
			edition: "EDIÇÃO LIMITADA",
			editionUnits: "SEM REPOSIÇÃO",
			status: "ACTIVE",
			sizes: [
				"38",
				"40",
				"42",
				"44"
			],
			image: artifact_front_default,
			images: [{
				src: artifact_front_default,
				label: "FRENTE / VISTA"
			}, {
				src: artifact_detail_default,
				label: "DETALHE COSTURA"
			}],
			description: "Construção utilitária com costuras reforçadas em linha contrastante e corte amplo."
		}
	],
	artifact: {
		code: "SUBVERSE / DROP 001 / ARTIFACT 007",
		name: "MOLDADOS TEE",
		fabric: "100% ALGODÃO 240G / LAVAGEM ENZIMÁTICA",
		fit: "OVERSIZED / OMBRO CAÍDO / CORPO BOXY",
		price: "PREÇO A DEFINIR",
		sizes: [
			"P",
			"M",
			"G",
			"GG"
		]
	},
	images: [
		{
			src: hero_editorial_default,
			label: "EDITORIAL / 01"
		},
		{
			src: artifact_front_default,
			label: "FRENTE / 02"
		},
		{
			src: artifact_detail_default,
			label: "DETALHE / 03"
		}
	],
	cover: hero_editorial_default
}, {
	slug: "000",
	number: "000",
	name: "PRÓLOGO",
	status: "ARCHIVED",
	period: "2025 — CAPÍTULO ZERO",
	concept: "Antes do nome existir, existiam trinta peças sem etiqueta entregues à mão. O capítulo zero não foi anunciado — foi distribuído.",
	story: "Nenhuma foto oficial. Nenhuma campanha. O registro que sobrou são fotos de quem estava lá.",
	symbol: "Apenas um círculo aberto, riscado à mão em cada peça.",
	ouroboros: "O círculo aberto é o Ouroboros antes de existir.",
	process: [
		"Trinta peças",
		"Nenhuma etiqueta",
		"Entrega em mãos"
	],
	edition: {
		made: 30,
		remaining: 0
	},
	artifact: {
		code: "SUBVERSE / DROP 000 / ARTIFACT 000",
		name: "PRÓLOGO TEE",
		fabric: "100% ALGODÃO 220G",
		fit: "REGULAR",
		price: "ESGOTADO",
		sizes: []
	},
	images: [{
		src: artifact_detail_default,
		label: "ARQUIVO / 01"
	}],
	cover: artifact_detail_default
}];
var activeDrop = drops[0];
function getDrop(slug) {
	return drops.find((d) => d.slug === slug);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-7jT4gl7D.js
var logo_default = "/assets/logo-B2R34cj4.webp";
var styles_default = "/assets/styles-CGu6V1KM.css";
/**
* Logotipo oficial SubVerse: Monograma gótico 'SV' com a serpente entrelaçada (PNG Transparente HD).
*/
function Logo({ className, alt = "SubVerse — Logotipo Oficial SV" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative inline-flex items-center justify-center select-none shrink-0", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: logo_default,
			alt,
			width: 400,
			height: 400,
			className: "h-full w-full object-contain contrast-110 brightness-110 drop-shadow-[0_0_12px_rgba(255,255,255,0.08)]"
		})
	});
}
var secondaryLinks = [
	{
		label: "MONTE A SUA",
		to: "/monte",
		params: {}
	},
	{
		label: "DROPS",
		to: "/drops/$slug",
		params: { slug: "001" }
	},
	{
		label: "UNIVERSE",
		to: "/universe",
		params: {}
	},
	{
		label: "ARCHIVE",
		to: "/archive",
		params: {}
	},
	{
		label: "MANIFESTO",
		to: "/manifesto",
		params: {}
	}
];
function Nav() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	useScrollLock(open);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${scrolled || open ? "border-border/80 bg-background/95 shadow-lg" : "border-border/30 bg-background/90"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					onClick: () => setOpen(false),
					className: "group flex items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "h-8 w-8 transition-transform duration-500 group-hover:scale-105" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-[1.18rem] tracking-[0.24em] uppercase text-foreground max-[389px]:hidden",
						children: "Subverse"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden items-center gap-8 md:flex",
					children: [secondaryLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						params: l.params,
						className: "tech link-underline text-muted-foreground transition-colors hover:text-foreground",
						activeProps: { className: "text-foreground font-bold" },
						children: l.label
					}, l.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
						strength: .25,
						className: "ml-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							className: "tech block border border-foreground bg-foreground px-5 py-2.5 font-bold text-background transition-colors hover:bg-background hover:text-foreground",
							children: "LOJA →"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 md:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products",
						onClick: () => setOpen(false),
						className: "tech flex min-h-[44px] items-center justify-center border border-foreground bg-foreground px-4 py-2.5 font-bold text-background",
						children: "LOJA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpen((v) => !v),
						className: "tech text-foreground border border-border px-3.5 py-2.5 hover:border-foreground transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer",
						"aria-label": open ? "Fechar menu de navegação" : "Abrir menu de navegação",
						"aria-expanded": open,
						children: open ? "CLOSE" : "MENU"
					})]
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-border bg-background/98 px-6 pt-6 pb-8 md:hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/products",
					onClick: () => setOpen(false),
					className: "flex items-center justify-between bg-foreground px-4 py-4 font-display text-xl sm:text-2xl uppercase tracking-wider text-background",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LOJA" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech text-[0.7rem]",
						children: "VER PEÇAS →"
					})]
				}), secondaryLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: l.to,
					params: l.params,
					onClick: () => setOpen(false),
					className: `group flex items-center justify-between font-display text-xl sm:text-2xl uppercase tracking-wider text-muted-foreground hover:text-foreground py-3 transition-colors ${i < secondaryLinks.length - 1 ? "border-b border-border/40" : ""}`,
					activeProps: { className: "!text-foreground font-bold" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tech text-[0.65rem] text-muted-foreground",
						children: [
							"0",
							i + 1,
							" →"
						]
					})]
				}, l.label))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-6 mt-4 border-t border-border flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech text-muted-foreground text-[0.65rem] block",
					children: "SUBVERSE // SÃO PAULO // BR"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech text-foreground/80 text-[0.6rem] block mt-0.5",
					children: "PARA OS QUE NÃO SE ENCAIXAM"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "spin-slower h-6 w-6 text-foreground/70 shrink-0" })]
			})]
		})]
	}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: () => setOpen(false),
		className: "fixed inset-0 top-16 bg-black/75 z-40 md:hidden animate-in fade-in duration-300",
		"aria-hidden": "true"
	})] });
}
/**
* Easing editorial padrão da SubVerse.
* Curva analógica — entrada acelerada, chegada suave.
*/
var EASE = [
	.16,
	1,
	.3,
	1
];
/**
* Reveal: Fade-in + deslizamento vertical sutil.
* Uso: textos de suporte, parágrafos, metadados.
*/
function Reveal({ children, delay = 0, y = 20, className }) {
	const shouldReduceMotion = useReducedMotionSafe();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: shouldReduceMotion ? { opacity: 0 } : {
			opacity: 0,
			y
		},
		whileInView: shouldReduceMotion ? { opacity: 1 } : {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-8% 0px"
		},
		transition: {
			duration: .8,
			delay,
			ease: EASE
		},
		children
	}, shouldReduceMotion ? "reduced" : "full");
}
/**
* ClipReveal: Revelação por corte — sensação de impressão física.
* Uso: títulos de seção, cabeçalhos editoriais.
*/
function ClipReveal({ children, delay = 0, className }) {
	const shouldReduceMotion = useReducedMotionSafe();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: shouldReduceMotion ? { opacity: 0 } : {
			clipPath: "inset(0 0 100% 0)",
			opacity: 0,
			y: 8
		},
		whileInView: shouldReduceMotion ? { opacity: 1 } : {
			clipPath: "inset(0 0 0% 0)",
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-6% 0px"
		},
		transition: {
			duration: .9,
			delay,
			ease: EASE
		},
		children
	}, shouldReduceMotion ? "reduced" : "full");
}
/**
* LineReveal: Linha horizontal sendo desenhada da esquerda para a direita.
* Sensação de traço físico, impresso, analógico.
* Uso: divisores de seção, separadores de hierarquia.
*/
function LineReveal({ delay = 0, className, fromRight = false }) {
	const shouldReduceMotion = useReducedMotionSafe();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "h-px bg-border " + (className ?? ""),
		initial: shouldReduceMotion ? { opacity: 0 } : {
			scaleX: 0,
			opacity: 1
		},
		whileInView: shouldReduceMotion ? { opacity: 1 } : {
			scaleX: 1,
			opacity: 1
		},
		viewport: {
			once: true,
			margin: "-6% 0px"
		},
		style: { transformOrigin: fromRight ? "right" : "left" },
		transition: {
			duration: .8,
			delay,
			ease: EASE
		}
	}, shouldReduceMotion ? "reduced" : "full");
}
function Footer() {
	const shouldReduceMotion = useReducedMotionSafe();
	const footerRef = (0, import_react.useRef)(null);
	const [mouseOffset, setMouseOffset] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const springX = useSpring(mouseOffset.x, {
		stiffness: 30,
		damping: 25
	});
	const springY = useSpring(mouseOffset.y, {
		stiffness: 30,
		damping: 25
	});
	const springRot = useSpring(mouseOffset.x * .15, {
		stiffness: 30,
		damping: 25
	});
	(0, import_react.useEffect)(() => {
		if (shouldReduceMotion) return;
		if (typeof window === "undefined") return;
		if (window.matchMedia("(pointer: coarse)").matches) return;
		const footer = footerRef.current;
		if (!footer) return;
		const handleMouseMove = (e) => {
			const rect = footer.getBoundingClientRect();
			const cx = rect.left + rect.width / 2;
			const cy = rect.top + rect.height / 2;
			const x = (e.clientX - cx) / rect.width * 10;
			const y = (e.clientY - cy) / rect.height * 10;
			setMouseOffset({
				x,
				y
			});
		};
		footer.addEventListener("mousemove", handleMouseMove, { passive: true });
		return () => footer.removeEventListener("mousemove", handleMouseMove);
	}, [shouldReduceMotion]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		ref: footerRef,
		className: "relative border-t border-border px-5 pt-14 pb-10 md:px-8 md:pt-20 md:pb-14 bg-neutral-950",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1600px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					y: 10,
					delay: 0,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "h-12 w-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground text-xs",
							children: "SUBVERSE — SÃO PAULO — BRASIL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-foreground font-bold text-xs mt-0.5",
							children: "IDENTIDADE OFICIAL"
						})] })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipReveal, {
					delay: .1,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-lg drip mt-8 max-w-[14ch]",
						children: "Você reconhece os seus."
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					className: "flex items-center gap-6",
					style: {
						x: shouldReduceMotion ? 0 : springX,
						y: shouldReduceMotion ? 0 : springY,
						rotate: shouldReduceMotion ? 0 : springRot
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "spin-slower h-24 w-24 md:h-28 md:w-28 text-foreground/80" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hairline mt-10 flex flex-col gap-6 pt-8 md:mt-16 md:flex-row md:items-center md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4 sm:gap-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/universe",
							className: "tech text-muted-foreground hover:text-foreground transition-colors text-xs py-1",
							children: "UNIVERSE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/drops/$slug",
							params: { slug: "001" },
							className: "tech text-muted-foreground hover:text-foreground transition-colors text-xs py-1",
							children: "DROPS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							className: "tech text-muted-foreground hover:text-foreground transition-colors text-xs py-1",
							children: "PRODUTOS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/archive",
							className: "tech text-muted-foreground hover:text-foreground transition-colors text-xs py-1",
							children: "ARCHIVE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/manifesto",
							className: "tech text-muted-foreground hover:text-foreground transition-colors text-xs py-1",
							children: "MANIFESTO"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tech text-muted-foreground text-xs",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" SUBVERSE — ALL CYCLES CONTINUE"
					]
				})]
			})]
		})
	});
}
/**
* SUBVERSE — Scroll suave global (Lenis).
* Mantém o scroll nativo (sticky / useScroll do Motion continuam funcionando),
* só suaviza a inércia. Desligado para quem prefere movimento reduzido.
*/
function SmoothScroll({ children }) {
	const [lenis, setLenis] = (0, import_react.useState)(null);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	(0, import_react.useEffect)(() => {
		if (prefersReducedMotion()) return;
		const instance = new Lenis({
			autoRaf: true,
			lerp: .1,
			wheelMultiplier: .95,
			smoothWheel: true,
			anchors: { offset: -72 }
		});
		setLenis(instance);
		return () => {
			instance.destroy();
			setLenis(null);
		};
	}, []);
	const lastPath = (0, import_react.useRef)(pathname);
	(0, import_react.useEffect)(() => {
		if (lastPath.current === pathname) return;
		lastPath.current = pathname;
		if (lenis) lenis.scrollTo(0, {
			immediate: true,
			force: true
		});
		else window.scrollTo(0, 0);
	}, [pathname, lenis]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LenisContext.Provider, {
		value: lenis,
		children
	});
}
/**
* SUBVERSE — Cursor próprio (só desktop com mouse, sem movimento reduzido).
* - Ponto em mix-blend-difference que segue o mouse.
* - Cresce sobre links/botões.
* - Vira uma "bolha" com texto em elementos com data-cursor="VER" etc.
*/
function CustomCursor() {
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(false);
	const [hovering, setHovering] = (0, import_react.useState)(false);
	const [pressed, setPressed] = (0, import_react.useState)(false);
	const [label, setLabel] = (0, import_react.useState)(null);
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, {
		stiffness: 700,
		damping: 45,
		mass: .4
	});
	const sy = useSpring(y, {
		stiffness: 700,
		damping: 45,
		mass: .4
	});
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
		setEnabled(true);
		const root = document.documentElement;
		root.classList.add("has-custom-cursor");
		const onMove = (e) => {
			if (e.pointerType !== "mouse") return;
			x.set(e.clientX);
			y.set(e.clientY);
			setVisible(true);
		};
		const onOver = (e) => {
			const target = e.target;
			if (!target?.closest) return;
			const labelled = target.closest("[data-cursor]");
			if (labelled) {
				setLabel(labelled.dataset["cursor"] ?? null);
				setHovering(true);
				return;
			}
			setLabel(null);
			setHovering(!!target.closest("a, button, [role='button'], label, summary"));
		};
		const onLeave = () => setVisible(false);
		const onDown = () => setPressed(true);
		const onUp = () => setPressed(false);
		window.addEventListener("pointermove", onMove, { passive: true });
		window.addEventListener("pointerover", onOver, { passive: true });
		document.addEventListener("pointerleave", onLeave);
		window.addEventListener("pointerdown", onDown);
		window.addEventListener("pointerup", onUp);
		return () => {
			root.classList.remove("has-custom-cursor");
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerover", onOver);
			document.removeEventListener("pointerleave", onLeave);
			window.removeEventListener("pointerdown", onDown);
			window.removeEventListener("pointerup", onUp);
		};
	}, [x, y]);
	if (!enabled) return null;
	const size = label ? 92 : hovering ? 54 : 12;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": "true",
		style: {
			x: sx,
			y: sy
		},
		className: `pointer-events-none fixed left-0 top-0 z-[9999] ${label ? "" : "mix-blend-difference"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			animate: {
				width: size,
				height: size,
				opacity: visible ? 1 : 0,
				scale: pressed ? .82 : 1
			},
			transition: {
				type: "spring",
				stiffness: 380,
				damping: 30,
				mass: .6
			},
			className: "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white",
			children: label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: {
					opacity: 0,
					scale: .6
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				className: "tech text-[0.62rem] font-bold tracking-[0.18em] text-black",
				children: label
			})
		})
	});
}
/**
* SUBVERSE — Transição entre páginas.
* A troca em si é feita pela View Transitions API (wipe de baixo para cima,
* ver styles.css). Este componente adiciona a "cortina" com o nome da página
* que entra junto com a nova tela e se desfaz em seguida.
* Não roda no primeiro carregamento nem em mudanças só de ?query.
*/
var LABELS = {
	"/": "SUBVERSE",
	"/products": "LOJA",
	"/manifesto": "MANIFESTO",
	"/universe": "UNIVERSE",
	"/archive": "ARCHIVE",
	"/monte": "MONTE SUA PEÇA"
};
function labelFor(pathname) {
	if (pathname.startsWith("/drops/")) return `DROP ${pathname.split("/")[2] ?? ""}`;
	return LABELS[pathname] ?? "SUBVERSE";
}
function PageTransition() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const reduce = useComfortReducedMotion();
	const first = (0, import_react.useRef)(true);
	const [shown, setShown] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (first.current) {
			first.current = false;
			return;
		}
		if (reduce) return;
		setShown({
			key: Date.now(),
			label: labelFor(pathname)
		});
		const t = window.setTimeout(() => setShown(null), 650);
		return () => window.clearTimeout(t);
	}, [pathname, reduce]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: shown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": "true",
		className: "pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-background",
		initial: { clipPath: "inset(0% 0% 0% 0%)" },
		exit: { clipPath: "inset(0% 0% 100% 0%)" },
		transition: {
			duration: .85,
			ease: EASE_CURTAIN
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			className: "flex flex-col items-center gap-5",
			initial: {
				opacity: 0,
				y: 24
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -40
			},
			transition: {
				duration: .5,
				ease: EASE_CURTAIN
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "spin-slow h-14 w-14 text-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "display-xl text-foreground",
				children: shown.label
			})]
		})
	}, shown.key) });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech text-muted-foreground",
					children: "ERRO 404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-lg mt-4 text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: "A coordenada que você procurou não existe ou foi arquivada."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "tech border border-foreground px-6 py-3 text-foreground transition-colors hover:bg-foreground hover:text-background",
						children: "RETORNAR À BASE →"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech text-muted-foreground",
					children: "FALHA NO CICLO"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-lg mt-4 text-foreground",
					children: "500"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: "Ocorreu uma instabilidade no carregamento do conteúdo. Recarregue ou retorne ao início."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "tech border border-foreground bg-foreground px-6 py-3 text-background transition-colors hover:bg-foreground/85",
						children: "TENTAR NOVAMENTE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "tech border border-border px-6 py-3 text-foreground transition-colors hover:border-foreground",
						children: "INÍCIO"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{ title: "SUBVERSE — Para os que não se encaixam" },
			{
				name: "description",
				content: "SubVerse é um universo brasileiro de streetwear underground. Ciclo, ruptura e transformação sob o símbolo do Ouroboros. Não é sobre o que você veste, é sobre o que você se torna."
			},
			{
				name: "author",
				content: "SUBVERSE"
			},
			{
				property: "og:title",
				content: "SUBVERSE — Para os que não se encaixam"
			},
			{
				property: "og:description",
				content: "Marca brasileira de streetwear underground. Ciclo, ruptura e transformação sob o símbolo do Ouroboros."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: "SUBVERSE"
			},
			{
				property: "og:image",
				content: "/ouroboros.png"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "SUBVERSE — Para os que não se encaixam"
			},
			{
				name: "twitter:description",
				content: "Marca brasileira de streetwear underground. Não é sobre o que você veste, é sobre o que você se torna."
			},
			{
				name: "twitter:image",
				content: "/ouroboros.png"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:wght@400;500;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/ouroboros.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/ouroboros.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			suppressHydrationWarning: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grain",
					"aria-hidden": "true"
				}),
				children,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
/** Movimento reduzido: transforms viram instantâneos, opacidade continua suave. */
function MotionPreferences({ children }) {
	const reduce = useReducedMotionSafe();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionConfig, {
		reducedMotion: reduce ? "always" : "never",
		children
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionPreferences, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SmoothScroll, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollProgressBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-screen flex flex-col justify-between bg-background text-foreground selection:bg-foreground selection:text-background",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "flex-1 flex flex-col",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomCursor, {})
		] }) })
	});
}
var $$splitComponentImporter$6 = () => import("./routes-D2ufDnqo.mjs");
var Route$6 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "SUBVERSE — Para os que não se encaixam" },
		{
			name: "description",
			content: "SubVerse é um universo underground brasileiro de streetwear. Não é sobre o que você veste, é sobre o que você se torna."
		},
		{
			property: "og:title",
			content: "SUBVERSE — Para os que não se encaixam"
		},
		{
			property: "og:description",
			content: "Marca brasileira de streetwear underground. Ciclo, ruptura e transformação sob o símbolo do Ouroboros."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./archive-DBGhLVDV.mjs");
var Route$5 = createFileRoute("/archive")({
	head: () => ({ meta: [
		{ title: "Arquivo de Capítulos — SUBVERSE" },
		{
			name: "description",
			content: "O arquivo dos capítulos da SubVerse: drops ativos e arquivados. O registro de quem estava lá."
		},
		{
			property: "og:title",
			content: "Arquivo de Capítulos — SUBVERSE"
		},
		{
			property: "og:description",
			content: "Todos os capítulos da SubVerse — ativos e arquivados."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./manifesto-BPjdJK73.mjs");
var Route$4 = createFileRoute("/manifesto")({
	head: () => ({ meta: [
		{ title: "Manifesto — SUBVERSE" },
		{
			name: "description",
			content: "Questionar, romper, transformar, evoluir. O manifesto da SubVerse para os que não se encaixam."
		},
		{
			property: "og:title",
			content: "Manifesto — SUBVERSE"
		},
		{
			property: "og:description",
			content: "Questionar, romper, transformar, evoluir. O manifesto da SubVerse."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./monte--B-mb9LA.mjs").then((n) => n.t);
var Route$3 = createFileRoute("/monte")({
	head: () => ({ meta: [
		{ title: "Monte sua peça — SUBVERSE" },
		{
			name: "description",
			content: "Escolha a cor da camiseta, os locais e as estampas da SubVerse e veja a peça em 3D antes de pedir."
		},
		{
			property: "og:title",
			content: "Monte sua peça — SUBVERSE"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./products-DzfmnM05.mjs");
var Route$2 = createFileRoute("/products")({
	validateSearch: (search) => {
		const peca = search["peca"];
		return typeof peca === "string" ? { peca } : {};
	},
	head: () => ({ meta: [
		{ title: "Loja — SUBVERSE" },
		{
			name: "description",
			content: "Peças essenciais e catálogo da SubVerse: camisetas pesadas 240g e suedine premium."
		},
		{
			property: "og:title",
			content: "Loja — SUBVERSE"
		},
		{
			property: "og:description",
			content: "Camisetas oversized de linha contínua em suedine e algodão pesado."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./universe-CAzAT9iN.mjs");
var Route$1 = createFileRoute("/universe")({
	head: () => ({ meta: [
		{ title: "The SubVerse — Os 3 Pilares e a Filosofia" },
		{
			name: "description",
			content: "Subverso, Subversão e Ouroboros: a espinha dorsal da SubVerse. O lugar daqueles que não se encaixam."
		},
		{
			property: "og:title",
			content: "The SubVerse — Os 3 Pilares e a Filosofia"
		},
		{
			property: "og:description",
			content: "Subverso, Subversão e Ouroboros: a filosofia e os pilares da SubVerse."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./drops._slug-COZS6ZVI.mjs");
var Route = createFileRoute("/drops/$slug")({
	loader: ({ params }) => {
		const drop = getDrop(params.slug);
		if (!drop) throw notFound();
		return { drop };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Drop indisponível — SUBVERSE" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { drop } = loaderData;
		const title = `Drop ${drop.number} — ${drop.name} | SUBVERSE`;
		return { meta: [
			{ title },
			{
				name: "description",
				content: drop.concept.slice(0, 155)
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: drop.concept.slice(0, 155)
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	ArchiveRoute: Route$5.update({
		id: "/archive",
		path: "/archive",
		getParentRoute: () => Route$7
	}),
	ManifestoRoute: Route$4.update({
		id: "/manifesto",
		path: "/manifesto",
		getParentRoute: () => Route$7
	}),
	MonteRoute: Route$3.update({
		id: "/monte",
		path: "/monte",
		getParentRoute: () => Route$7
	}),
	ProductsRoute: Route$2.update({
		id: "/products",
		path: "/products",
		getParentRoute: () => Route$7
	}),
	UniverseRoute: Route$1.update({
		id: "/universe",
		path: "/universe",
		getParentRoute: () => Route$7
	}),
	DropsSlugRoute: Route.update({
		id: "/drops/$slug",
		path: "/drops/$slug",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultViewTransition: { types: ({ pathChanged }) => pathChanged ? ["page"] : false },
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { useMediaQuery as C, useScrollProgress as D, useScrollLock as E, ouroboros_default as O, cn as S, useReducedMotionSafe as T, ParallaxImage as _, LineReveal as a, SplitReveal as b, activeDrop as c, ChapterNav as d, EASE_CURTAIN as f, Ouroboros as g, Magnetic as h, ClipReveal as i, drops as l, HorizontalScroll as m, Route as n, Reveal as o, EASE_EDITORIAL as p, Route$2 as r, logo_default as s, router_exports as t, hero_editorial_default as u, Pinned as v, useMounted as w, VelocityMarquee as x, ScrubWords as y };
