import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { a as useSpring, f as AnimatePresence, o as useTransform } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as useMediaQuery, D as useScrollProgress, S as cn, T as useReducedMotionSafe, _ as ParallaxImage, b as SplitReveal, c as activeDrop, d as ChapterNav, g as Ouroboros, h as Magnetic, m as HorizontalScroll, o as Reveal, p as EASE_EDITORIAL, u as hero_editorial_default, v as Pinned, x as VelocityMarquee, y as ScrubWords } from "./router-7jT4gl7D.mjs";
import { i as getWhatsAppNotifyUrl, n as buildWhatsAppUrl, r as getWhatsAppAcquireUrl, t as SizeGuideModal } from "./whatsapp-CK8D_tQW.mjs";
import { a as _69308469_4b79_406f_866a_7ff31ad073a3_default, i as _52f5dccc_8ade_4096_8417_9ee499709154_default, n as _4333ea2d_b2c0_403b_b025_2e6b6b2065dc_default, o as _8f8401c0_9d8e_441e_ac58_cb6258f51395_default, r as _45782495_a474_4e9e_a85a_0535a4da007a_default, s as currentProducts, t as _1d040f67_cabf_46cc_86e2_a4feba5d7d46_default } from "./products-DC7yEvt9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D2ufDnqo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RAW_GLYPHS = [
	"█",
	"▓",
	"▒",
	"░",
	"■",
	"▨",
	"▤",
	"Ø",
	"‡",
	"†",
	"∆",
	"∇",
	"∑",
	"⟠",
	"☿",
	"⍟",
	"⌘",
	"⌥",
	"⎔",
	"⌖",
	"⊘",
	"⊕",
	"⊗",
	"0",
	"1",
	"X",
	"Z",
	"V",
	"R",
	"S",
	"B",
	"9",
	"8",
	"#",
	"$",
	"%",
	"&",
	"!",
	"<",
	">",
	"/"
];
function GlitchDecryptText({ text = "SUBVERSE", className = "", characterClassName = "", glitchClassName = "", autoStart = true, triggerOnHover = false, loop = false, pauseDuration = 8e3, speed = 65, duration = 2200, stagger = 200, onComplete }) {
	const chars = (0, import_react.useMemo)(() => text.split(""), [text]);
	const getRandomGlyph = (0, import_react.useCallback)(() => {
		return RAW_GLYPHS[Math.floor(Math.random() * RAW_GLYPHS.length)] ?? "X";
	}, []);
	const [charStates, setCharStates] = (0, import_react.useState)(() => chars.map((char, i) => ({
		target: char,
		current: char === " " ? " " : RAW_GLYPHS[(i * 7 + 3) % RAW_GLYPHS.length] ?? "X",
		resolved: char === " ",
		flash: false,
		colorGlitch: i % 2 === 0
	})));
	const isAnimatingRef = (0, import_react.useRef)(false);
	const timerRef = (0, import_react.useRef)(null);
	const loopTimerRef = (0, import_react.useRef)(null);
	const flashTimersRef = (0, import_react.useRef)([]);
	const hasMountedRef = (0, import_react.useRef)(false);
	const configRef = (0, import_react.useRef)({
		speed,
		duration,
		stagger,
		loop,
		pauseDuration,
		onComplete
	});
	(0, import_react.useEffect)(() => {
		configRef.current = {
			speed,
			duration,
			stagger,
			loop,
			pauseDuration,
			onComplete
		};
	}, [
		speed,
		duration,
		stagger,
		loop,
		pauseDuration,
		onComplete
	]);
	const startDecryption = (0, import_react.useCallback)(() => {
		if (isAnimatingRef.current) return;
		isAnimatingRef.current = true;
		if (timerRef.current) clearInterval(timerRef.current);
		if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
		flashTimersRef.current.forEach((t) => clearTimeout(t));
		flashTimersRef.current = [];
		const startTime = Date.now();
		const currentConfig = configRef.current;
		setCharStates(chars.map((char) => ({
			target: char,
			current: char === " " ? " " : getRandomGlyph(),
			resolved: char === " ",
			flash: false,
			colorGlitch: Math.random() > .6
		})));
		timerRef.current = window.setInterval(() => {
			const elapsed = Date.now() - startTime;
			const { stagger: stag, loop: lp, pauseDuration: pause, onComplete: completeFn } = configRef.current;
			setCharStates((prev) => {
				let allDone = true;
				const next = prev.map((item, idx) => {
					if (item.target === " ") return item;
					const charResolveTime = 80 + idx * stag;
					if (elapsed >= charResolveTime) {
						if (!item.resolved) {
							const flashTimer = window.setTimeout(() => {
								setCharStates((currentStates) => currentStates.map((s, i) => i === idx ? {
									...s,
									flash: false
								} : s));
							}, 300);
							flashTimersRef.current.push(flashTimer);
							return {
								...item,
								current: item.target,
								resolved: true,
								flash: true,
								colorGlitch: false
							};
						}
						return item;
					}
					allDone = false;
					return {
						...item,
						current: getRandomGlyph(),
						resolved: false,
						flash: false,
						colorGlitch: Math.random() > .45
					};
				});
				if (allDone) {
					if (timerRef.current) {
						clearInterval(timerRef.current);
						timerRef.current = null;
					}
					isAnimatingRef.current = false;
					if (completeFn) completeFn();
					if (lp) loopTimerRef.current = window.setTimeout(() => {
						startDecryption();
					}, pause);
				}
				return next;
			});
		}, currentConfig.speed);
	}, [chars, getRandomGlyph]);
	(0, import_react.useEffect)(() => {
		if (autoStart && !hasMountedRef.current) {
			hasMountedRef.current = true;
			startDecryption();
		}
	}, [autoStart, startDecryption]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
			flashTimersRef.current.forEach((t) => clearTimeout(t));
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center justify-center select-none font-display uppercase tracking-tight transition-transform duration-300", triggerOnHover ? "cursor-pointer" : "cursor-default", className),
		onMouseEnter: triggerOnHover ? startDecryption : void 0,
		children: charStates.map((item, index) => {
			if (item.target === " ") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "inline-block w-[0.28em]",
				children: "\xA0"
			}, index);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: cn("relative inline-block transition-all duration-150 transform-gpu text-center", item.resolved ? "text-foreground font-display" : cn("font-mono text-muted-foreground/80 font-bold", item.colorGlitch && "text-white", glitchClassName), item.flash && "text-white z-10", characterClassName),
				children: item.current
			}, index);
		})
	});
}
var _9f123f78_2b54_48cd_b850_665fa971ec4f_default = "/assets/9f123f78-2b54-48cd-b850-665fa971ec4f-CN5ZyNcf.jpeg";
var d5ec25d3_ea0d_4100_b5aa_5b0a05084405_default = "/assets/d5ec25d3-ea0d-4100-b5aa-5b0a05084405-DN_utX8o.jpeg";
var abe54f20_74bb_412b_ad39_54122bdc60cb_default = "/assets/abe54f20-74bb-412b-ad39-54122bdc60cb-D8MYSrH3.jpeg";
/**
* SUBVERSE — Seções editoriais da Home: lookbook, portais e chamada final.
* Fotos de rua em cor sobre a interface preto e branco: é esse contraste
* que dá energia à página.
*/
var LOOKS = [
	{
		src: _52f5dccc_8ade_4096_8417_9ee499709154_default,
		alt: "Dupla em frente a mural colorido vestindo SubVerse",
		tile: "col-span-2 aspect-[4/5] md:col-span-5 md:row-span-2 md:aspect-[3/4]",
		speed: .1
	},
	{
		src: _45782495_a474_4e9e_a85a_0535a4da007a_default,
		alt: "Costas estampadas sob luz roxa",
		tile: "aspect-[3/4] md:col-span-4 md:mt-28 md:aspect-[4/5]",
		speed: .14
	},
	{
		src: _9f123f78_2b54_48cd_b850_665fa971ec4f_default,
		alt: "Estampa Money sob luz neon",
		tile: "aspect-[3/4] md:col-span-3 md:mt-56",
		speed: .18
	},
	{
		src: d5ec25d3_ea0d_4100_b5aa_5b0a05084405_default,
		alt: "Retrato com luz vermelha",
		tile: "aspect-[3/4] md:col-span-3 md:-mt-6",
		speed: .12
	},
	{
		src: _69308469_4b79_406f_866a_7ff31ad073a3_default,
		alt: "Skatista em frente a grafite",
		tile: "aspect-[3/4] md:col-span-4 md:mt-10 md:aspect-[4/5]",
		speed: .16
	},
	{
		src: _8f8401c0_9d8e_441e_ac58_cb6258f51395_default,
		alt: "Dupla sentada sob céu azul",
		tile: "col-span-2 aspect-[16/11] md:col-span-5 md:mt-24",
		speed: .1
	}
];
function Lookbook() {
	const ref = (0, import_react.useRef)(null);
	const progress = useScrollProgress({
		target: ref,
		offset: ["start end", "end start"]
	});
	const wordX = useTransform(progress, [0, 1], ["8%", "-42%"]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "lookbook",
		ref,
		className: "relative overflow-hidden border-t border-border/40 px-5 py-16 md:px-8 md:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			"aria-hidden": "true",
			style: { x: wordX },
			className: "pointer-events-none absolute left-0 top-[38%] whitespace-nowrap font-display text-[34vw] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] md:text-[24vw]",
			children: "SUBVERSE SUBVERSE"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-[1600px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-6 md:flex-row md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech block font-mono text-xs text-muted-foreground",
					children: "LOOKBOOK — DIRETO DA RUA"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
					as: "h2",
					text: "Vestido pela rua.",
					className: "display-xl mt-3 block text-foreground"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .2,
					className: "max-w-sm space-y-4 md:pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted-foreground",
						children: "Fotografado no concreto, no grafite e na madrugada. Peças pesadas, corte oversized e nenhuma pose de catálogo."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products",
						"data-cursor": "LOJA",
						className: "tech link-underline inline-block text-xs font-bold text-foreground",
						children: "VER TODAS AS PEÇAS →"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid grid-cols-2 items-start gap-3 md:mt-16 md:grid-cols-12 md:gap-6",
				children: LOOKS.map((look, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/products",
					"data-cursor": "VER",
					className: `group relative block overflow-hidden bg-neutral-900 ${look.tile}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxImage, {
							src: look.src,
							alt: look.alt,
							speed: look.speed,
							className: "h-full w-full",
							imgClassName: "transition-[filter] duration-700 group-hover:brightness-110"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech pointer-events-none absolute left-3 top-3 bg-background/85 px-2 py-1 font-mono text-[0.6rem] font-bold text-foreground",
							children: ["LOOK 0", i + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-foreground px-3 py-2.5 font-mono text-[0.65rem] font-bold text-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0",
							children: ["VER PEÇAS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" })]
						})
					]
				}, look.src))
			})]
		})]
	});
}
var PORTALS = [
	{
		to: "/universe",
		index: "01 — PILARES",
		title: "O Universo",
		body: "Subverso, Subversão e Ouroboros.",
		cta: "ENTRAR",
		image: abe54f20_74bb_412b_ad39_54122bdc60cb_default
	},
	{
		to: "/manifesto",
		index: "02 — POSTULADO",
		title: "O Manifesto",
		body: "Não é sobre o que você veste.",
		cta: "LER",
		image: _4333ea2d_b2c0_403b_b025_2e6b6b2065dc_default
	},
	{
		to: "/archive",
		index: "03 — REGISTROS",
		title: "O Arquivo",
		body: "Capítulos encerrados e tiragens extintas.",
		cta: "ABRIR",
		image: hero_editorial_default
	}
];
function Portals() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "universo",
		className: "border-t border-border/40 px-5 py-16 md:px-8 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1600px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech block font-mono text-xs text-muted-foreground",
					children: "ALÉM DA ROUPA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
					as: "h2",
					text: "Entre no universo.",
					className: "display-lg mt-3 block text-4xl text-foreground sm:text-6xl md:text-7xl"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4",
					children: PORTALS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .08,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: p.to,
							"data-cursor": p.cta,
							className: "group relative flex h-[230px] flex-col justify-end overflow-hidden bg-neutral-900 p-5 md:h-[460px] md:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.image,
									alt: "",
									"aria-hidden": "true",
									loading: "lazy",
									decoding: "async",
									className: "absolute inset-0 h-full w-full object-cover brightness-[0.45] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.7]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tech block font-mono text-[0.65rem] text-white/70",
											children: p.index
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-4xl uppercase leading-none text-white md:text-6xl",
											children: p.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-white/75 md:text-sm",
											children: p.body
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tech mt-4 flex items-center gap-3 text-xs font-bold text-white",
											children: [p.cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-6 bg-current transition-all duration-500 group-hover:w-16" })]
										})
									]
								})
							]
						})
					}, p.to))
				})
			]
		})
	});
}
function FinalCta() {
	const whatsapp = buildWhatsAppUrl("Olá, SubVerse! Vim pelo site e quero saber mais das peças.");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative flex min-h-[78svh] items-end overflow-hidden border-t border-border/40 md:min-h-[92svh]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxImage, {
					src: _1d040f67_cabf_46cc_86e2_a4feba5d7d46_default,
					alt: "SubVerse no fim de tarde, de costas para a câmera",
					speed: .14,
					reveal: false,
					className: "h-full w-full"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto w-full max-w-[1600px] px-5 pb-12 md:px-8 md:pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech block font-mono text-xs text-white/70",
						children: "SUBVERSE — SÃO PAULO"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
						as: "h2",
						text: "Vista o que você se torna.",
						className: "display-xl mt-3 block max-w-[12ch] text-white"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
							strength: .25,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/products",
								"data-cursor": "LOJA",
								className: "tech flex min-h-[56px] items-center justify-center gap-3 border border-white bg-white px-8 text-sm font-bold tracking-[0.2em] text-black transition-colors hover:bg-transparent hover:text-white",
								children: "VER LOJA →"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: whatsapp,
							target: "_blank",
							rel: "noopener noreferrer",
							"data-cursor": "FALAR",
							className: "tech flex min-h-[56px] items-center justify-center border border-white/70 px-8 text-sm font-bold tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white hover:text-black",
							children: "FALAR NO WHATSAPP"
						})]
					})
				]
			})
		]
	});
}
function ProductDropShowcase({ pieces, onOpenSizeGuide, dropName = "DROP 001 — MOLDADOS", comingSoon = false }) {
	const [activePieceIndex, setActivePieceIndex] = (0, import_react.useState)(0);
	const [activeImageIndex, setActiveImageIndex] = (0, import_react.useState)(0);
	const [selectedSize, setSelectedSize] = (0, import_react.useState)("M");
	const currentPiece = pieces[activePieceIndex] ?? pieces[0];
	if (!currentPiece) return null;
	const images = currentPiece.images && currentPiece.images.length > 0 ? currentPiece.images : [{
		src: currentPiece.image,
		label: "FRENTE"
	}];
	const currentImgSrc = images[activeImageIndex]?.src ?? currentPiece.image;
	const handleSelectPiece = (index) => {
		setActivePieceIndex(index);
		setActiveImageIndex(0);
		const newPiece = pieces[index];
		if (newPiece && newPiece.sizes.length > 0) setSelectedSize(newPiece.sizes.includes("M") ? "M" : newPiece.sizes[0] ?? "M");
	};
	const handlePrevPiece = () => {
		const nextIdx = (activePieceIndex - 1 + pieces.length) % pieces.length;
		handleSelectPiece(nextIdx);
	};
	const handleNextPiece = () => {
		const nextIdx = (activePieceIndex + 1) % pieces.length;
		handleSelectPiece(nextIdx);
	};
	const formattedPrice = currentPiece.price === void 0 || currentPiece.price === null || currentPiece.price === "" ? "PREÇO A DEFINIR" : typeof currentPiece.price === "number" ? `R$ ${currentPiece.price.toFixed(2).replace(".", ",")}` : currentPiece.price;
	const whatsappUrl = comingSoon ? getWhatsAppNotifyUrl({
		pieceName: currentPiece.name,
		dropName
	}) : getWhatsAppAcquireUrl({
		pieceName: currentPiece.name,
		pieceCode: currentPiece.code,
		size: selectedSize,
		dropName,
		price: currentPiece.price ? formattedPrice : void 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-4 border-b border-border/40 pb-4 sm:pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none",
				children: pieces.map((p, idx) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => handleSelectPiece(idx),
						className: `tech px-3.5 py-2 text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 shrink-0 ${idx === activePieceIndex ? "bg-foreground text-background font-bold ring-1 ring-foreground" : "border border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", idx + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden xs:inline uppercase",
							children: p.name
						})]
					}, p.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden items-center justify-end gap-3 font-mono text-xs sm:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tech text-muted-foreground",
					children: [
						"PEÇA 0",
						activePieceIndex + 1,
						" / 0",
						pieces.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handlePrevPiece,
						"aria-label": "Peça anterior",
						className: "tech border border-border/60 p-2 hover:border-foreground hover:text-foreground transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center",
						children: "←"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleNextPiece,
						"aria-label": "Próxima peça",
						className: "tech border border-border/60 p-2 hover:border-foreground hover:text-foreground transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center",
						children: "→"
					})]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 grid items-start gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12 lg:gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden bg-neutral-950 aspect-[3/4] sm:aspect-[4/5] border border-border/40 group",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							mode: "wait",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
								src: currentImgSrc,
								alt: `${currentPiece.name} — SubVerse`,
								initial: {
									opacity: 0,
									scale: .98
								},
								animate: {
									opacity: 1,
									scale: 1
								},
								exit: {
									opacity: 0,
									scale: 1.02
								},
								transition: {
									duration: .35,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "h-full w-full object-cover grayscale contrast-110"
							}, `${currentPiece.id}-${activeImageIndex}`)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-4 left-4 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech bg-background/90 px-3 py-1.5 text-xs text-foreground font-mono font-bold",
								children: currentPiece.code
							}), currentPiece.isHero && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech bg-foreground text-background px-2.5 py-1.5 text-[0.65rem] font-mono font-bold tracking-wider",
								children: "HERO PIECE"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-y-0 left-0 right-0 flex items-center justify-between px-3 pointer-events-none sm:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									handlePrevPiece();
								},
								className: "pointer-events-auto bg-background/80 text-foreground p-2 text-xs font-mono border border-border/40 active:scale-95",
								children: "←"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									handleNextPiece();
								},
								className: "pointer-events-auto bg-background/80 text-foreground p-2 text-xs font-mono border border-border/40 active:scale-95",
								children: "→"
							})]
						})
					]
				}), images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech text-muted-foreground text-[0.65rem] font-mono mr-1",
						children: "ÂNGULOS / MACRO:"
					}), images.map((img, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveImageIndex(idx),
						className: `relative aspect-square w-14 sm:w-16 overflow-hidden border transition-all cursor-pointer ${activeImageIndex === idx ? "border-foreground opacity-100 ring-2 ring-foreground" : "border-border/40 opacity-50 hover:opacity-100"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: img.src,
							alt: img.label,
							className: "h-full w-full object-cover grayscale"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech absolute bottom-0.5 right-0.5 bg-background/90 px-1 text-[0.55rem] font-mono",
							children: ["0", idx + 1]
						})]
					}, idx))]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between space-y-5 sm:space-y-6 lg:col-span-5 lg:pl-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-muted-foreground text-xs font-mono",
									children: currentPiece.edition
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground/40",
									children: "•"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-foreground font-mono text-xs font-bold",
									children: currentPiece.editionUnits ?? "SEM REPOSIÇÃO"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "display-lg text-foreground text-3xl sm:text-4xl md:text-5xl mt-2 leading-[0.95]",
							children: currentPiece.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground text-xs font-mono mt-1",
							children: currentPiece.subtitle
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border/40 pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech text-muted-foreground text-[0.65rem] font-mono block",
								children: "PREÇO"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-4xl sm:text-5xl text-foreground font-bold mt-1",
								children: comingSoon ? "EM BREVE" : formattedPrice
							}),
							comingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-muted-foreground text-[0.65rem] font-mono mt-1",
								children: "PREÇO E DATA REVELADOS NO LANÇAMENTO"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border/40 pt-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech text-foreground text-xs font-mono font-bold",
								children: comingSoon ? "TAMANHOS PREVISTOS:" : "TAMANHO:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onOpenSizeGuide,
								className: "tech text-foreground hover:underline text-xs font-mono font-bold cursor-pointer",
								children: "TABELA DE MEDIDAS →"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: currentPiece.sizes.map((s) => {
								const isSelected = selectedSize === s;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
									whileTap: { scale: .94 },
									onClick: () => setSelectedSize(s),
									className: `tech border px-4 py-3 sm:px-5 sm:py-3.5 transition-all duration-200 min-h-[44px] min-w-[48px] flex items-center justify-center cursor-pointer font-mono text-sm ${isSelected ? "border-foreground bg-foreground text-background font-bold ring-2 ring-foreground" : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
									children: s
								}, s);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "border-t border-border/40 pt-4 space-y-2.5 text-xs font-mono",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-baseline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "tech text-muted-foreground",
									children: "MATÉRIA:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tech text-foreground font-bold",
									children: currentPiece.fabric
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-baseline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "tech text-muted-foreground",
									children: "MODELAGEM:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tech text-foreground",
									children: currentPiece.fit
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-baseline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "tech text-muted-foreground",
									children: "TIRAGEM:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tech text-foreground font-bold",
									children: currentPiece.remaining !== void 0 && currentPiece.remaining > 0 ? `${currentPiece.remaining} UNIDADES RESTANTES` : currentPiece.editionUnits ?? "EDIÇÃO LIMITADA // SEM REPOSIÇÃO"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 border-t border-border/40 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: whatsappUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "group flex items-center justify-between bg-foreground px-6 py-4 sm:py-5 text-background font-bold transition-all hover:bg-background hover:text-foreground border border-foreground w-full min-h-[54px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-xs sm:text-sm tracking-wider",
									children: comingSoon ? "ME AVISE NO LANÇAMENTO" : `COMPRAR PELO WHATSAPP${selectedSize ? ` — TAM. ${selectedSize}` : ""}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-sm transition-transform duration-300 group-hover:translate-x-1",
									children: "→"
								})]
							}),
							comingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/products",
								className: "tech flex min-h-[48px] w-full items-center justify-center border border-border/60 text-xs font-bold text-foreground transition-colors hover:border-foreground",
								children: "VER PEÇAS JÁ À VENDA →"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[0.65rem] text-muted-foreground font-mono",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: comingSoon ? "AVISO VIA WHATSAPP" : "ENVIO NACIONAL COM RASTREIO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "h-3 w-3 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EDIÇÃO LIMITADA" })]
								})]
							})
						]
					})
				]
			})]
		})]
	});
}
var CHAPTERS = [
	{
		id: "inicio",
		label: "INÍCIO"
	},
	{
		id: "pecas",
		label: "PEÇAS"
	},
	{
		id: "lookbook",
		label: "LOOKBOOK"
	},
	{
		id: "manifesto",
		label: "MANIFESTO"
	},
	{
		id: "drop",
		label: "DROP 001"
	},
	{
		id: "universo",
		label: "UNIVERSO"
	}
];
function Home() {
	const [isSizeGuideOpen, setIsSizeGuideOpen] = (0, import_react.useState)(false);
	const pieces = activeDrop.pieces ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterNav, { chapters: CHAPTERS }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductsGallery, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lookbook, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pinned, {
				id: "manifesto",
				height: "340vh",
				mobileHeight: "250vh",
				className: "border-t border-border/40",
				children: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManifestoScene, { progress })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pinned, {
				id: "drop",
				height: "260vh",
				mobileHeight: "190vh",
				children: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropScene, { progress })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border/40 px-5 py-14 md:px-8 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 border-b border-border/40 pb-6 sm:flex-row sm:pb-8 sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech inline-flex items-center gap-2 font-mono text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-nowrap bg-foreground px-2 py-0.5 font-bold text-background",
								children: "EM BREVE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "PRÓXIMO DROP — CAPÍTULO I"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
							as: "h2",
							text: "Peças do capítulo I",
							className: "display-lg mt-3 block text-4xl text-foreground sm:text-6xl"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/drops/$slug",
							params: { slug: "001" },
							"data-cursor": "LER",
							className: "tech link-underline font-mono text-xs font-bold text-foreground",
							children: "VER NARRATIVA DO DROP →"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 md:mt-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductDropShowcase, {
							pieces,
							onOpenSizeGuide: () => setIsSizeGuideOpen(true),
							dropName: "DROP 001 — MOLDADOS",
							comingSoon: true
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-foreground py-5 text-background md:py-8 [&_img]:invert",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VelocityMarquee, {
					text: "PARA OS QUE NÃO SE ENCAIXAM",
					className: "font-display text-6xl uppercase leading-none md:text-[9rem]"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portals, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeGuideModal, {
				isOpen: isSizeGuideOpen,
				onClose: () => setIsSizeGuideOpen(false)
			})
		]
	});
}
function Hero() {
	const reduce = useReducedMotionSafe();
	const ref = (0, import_react.useRef)(null);
	const scrollYProgress = useScrollProgress({
		target: ref,
		offset: ["start start", "end end"]
	});
	const ringScale = useTransform(scrollYProgress, [
		0,
		.45,
		1
	], reduce ? [
		1,
		1,
		1
	] : [
		1,
		1.25,
		3.2
	]);
	const ringRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
	const ringOpacity = useTransform(scrollYProgress, [
		0,
		.55,
		.95
	], [
		.95,
		.85,
		0
	]);
	const glowOpacity = useTransform(scrollYProgress, [0, .6], [1, 0]);
	const titleY = useTransform(scrollYProgress, [
		0,
		.45,
		.75
	], reduce ? [
		0,
		0,
		0
	] : [
		0,
		0,
		-40
	]);
	const titleOpacity = useTransform(scrollYProgress, [
		0,
		.45,
		.7
	], [
		1,
		1,
		0
	]);
	const mx = useSpring(0, {
		stiffness: 35,
		damping: 28
	});
	const my = useSpring(0, {
		stiffness: 35,
		damping: 28
	});
	(0, import_react.useEffect)(() => {
		if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
		const onMove = (e) => {
			mx.set((e.clientX / window.innerWidth - .5) * 14);
			my.set((e.clientY / window.innerHeight - .5) * 14);
		};
		window.addEventListener("mousemove", onMove, { passive: true });
		return () => window.removeEventListener("mousemove", onMove);
	}, [
		reduce,
		mx,
		my
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "inicio",
		ref,
		className: "relative h-[220vh]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-background px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					"aria-hidden": "true",
					style: { opacity: glowOpacity },
					className: "pointer-events-none absolute left-1/2 top-1/2 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.03)_38%,transparent_65%)]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					style: {
						scale: ringScale,
						rotate: ringRotate,
						opacity: ringOpacity,
						x: mx,
						y: my
					},
					className: "pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 will-change-transform",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
						variant: "intact",
						className: "h-full w-full text-foreground",
						strokeWidth: .75
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					style: {
						y: titleY,
						opacity: titleOpacity
					},
					className: "relative z-10 flex flex-col items-center text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h1, {
							"aria-label": "SUBVERSE",
							initial: {
								opacity: 0,
								y: 16
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .1,
								duration: .9,
								ease: EASE_EDITORIAL
							},
							className: "select-none font-display text-[clamp(3.5rem,17vw,15rem)] font-bold uppercase leading-[0.82] tracking-tight text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlitchDecryptText, {
								text: "SUBVERSE",
								className: "font-display text-[clamp(3.5rem,17vw,15rem)] font-bold uppercase leading-[0.82] tracking-tight text-foreground",
								speed: 65,
								duration: 2200,
								stagger: 200,
								autoStart: true,
								triggerOnHover: false,
								loop: false
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .45,
								duration: .85,
								ease: EASE_EDITORIAL
							},
							className: "mt-6 inline-flex items-center border border-border/60 bg-neutral-950/90 px-4 py-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech font-mono text-xs font-bold uppercase tracking-[0.22em] text-foreground sm:text-sm md:text-base",
								children: "Para os que não se encaixam."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .75,
								duration: .85,
								ease: EASE_EDITORIAL
							},
							className: "mt-10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
								strength: .35,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/products",
									"data-cursor": "LOJA",
									className: "tech group flex min-h-[54px] items-center gap-3 border border-foreground bg-foreground px-8 py-4 text-sm font-bold tracking-[0.2em] text-background transition-colors hover:bg-background hover:text-foreground",
									children: ["VER PEÇAS", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "transition-transform duration-300 group-hover:translate-x-1",
										children: "→"
									})]
								})
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { opacity: 0 },
					animate: { opacity: 1 },
					transition: {
						delay: 1.2,
						duration: .9
					},
					className: "pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 pb-[env(safe-area-inset-bottom)] sm:bottom-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-px animate-pulse bg-gradient-to-b from-foreground/60 to-transparent" })
				})
			]
		})
	});
}
function ProductsGallery() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(HorizontalScroll, {
		id: "pecas",
		className: "border-t border-border/40 bg-background",
		header: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-6 px-5 md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tech block font-mono text-xs text-muted-foreground",
				children: "DISPONÍVEL AGORA — ENVIO PARA TODO O BRASIL"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
				as: "h2",
				text: "Peças à venda",
				className: "display-lg mt-2 block text-4xl text-foreground sm:text-6xl lg:text-7xl"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryProgress, {
					progress,
					total: currentProducts.length
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/products",
					"data-cursor": "LOJA",
					className: "tech link-underline text-xs font-bold text-foreground",
					children: "VER LOJA COMPLETA →"
				})]
			})]
		}),
		children: [currentProducts.map((product, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryCard, {
			product,
			index: i
		}, product.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/products",
			"data-cursor": "LOJA",
			className: "group relative flex w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden border border-border/60 p-6 sm:w-[44vw] lg:w-[calc(46svh*0.75)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech relative font-mono text-xs text-muted-foreground transition-colors duration-500 group-hover:text-background",
					children: "CATÁLOGO COMPLETO"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "spin-slow relative mx-auto my-10 h-24 w-24 text-foreground transition-colors duration-500 group-hover:text-background" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "display-lg relative text-4xl text-foreground transition-colors duration-500 group-hover:text-background",
					children: "Ver a loja →"
				})
			]
		})]
	});
}
function GalleryProgress({ progress, total }) {
	const current = useTransform(progress, (v) => `0${Math.min(total, Math.floor(v * total) + 1)}`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "tech hidden items-center gap-3 font-mono text-xs text-muted-foreground lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "text-foreground",
				children: current
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "relative block h-px w-32 bg-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					style: { scaleX: progress },
					className: "absolute inset-0 origin-left bg-foreground"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", total] })
		]
	});
}
function GalleryCard({ product, index }) {
	const front = product.images[0]?.src;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/products",
		search: { peca: product.id },
		"data-cursor": "COMPRAR",
		className: "group block w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[calc(46svh*0.75)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[3/4] w-full overflow-hidden bg-neutral-950",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: front,
						alt: `${product.name} — ${product.subtitle}`,
						loading: "lazy",
						decoding: "async",
						className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tech absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] font-bold text-foreground",
						children: ["0", index + 1]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech absolute bottom-3 right-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-muted-foreground",
						children: product.weight
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl uppercase leading-tight tracking-wide text-foreground sm:text-2xl",
					children: product.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-lg font-bold text-foreground",
					children: product.price
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "tech mt-1 font-mono text-[0.65rem] text-muted-foreground",
				children: product.subtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "tech relative mt-4 flex min-h-[44px] items-center justify-center overflow-hidden border border-foreground text-[0.7rem] font-bold text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative transition-colors duration-500 group-hover:text-background",
					children: "COMPRAR"
				})]
			})
		]
	});
}
function ManifestoScene({ progress }) {
	const lineAOpacity = useTransform(progress, [
		0,
		.3,
		.38
	], [
		1,
		1,
		0
	]);
	const lineAY = useTransform(progress, [.3, .38], ["-50%", "-75%"]);
	const lineARule = useTransform(progress, [0, .08], [0, 1]);
	const lineBOpacity = useTransform(progress, [
		.34,
		.4,
		.64,
		.72
	], [
		0,
		1,
		1,
		0
	]);
	const lineBY = useTransform(progress, [
		.34,
		.4,
		.64,
		.72
	], [
		"-35%",
		"-50%",
		"-50%",
		"-75%"
	]);
	const lineBRule = useTransform(progress, [.36, .44], [0, 1]);
	const axiomOpacity = useTransform(progress, [.7, .8], [0, 1]);
	const axiomY = useTransform(progress, [.7, .82], ["-40%", "-50%"]);
	const ringRotate = useTransform(progress, [.7, 1], [-90, 90]);
	const ringScale = useTransform(progress, [.7, .85], [.7, 1]);
	const step = useTransform(progress, (v) => v < .36 ? "01" : v < .7 ? "02" : "03");
	const lineClass = "font-display text-5xl leading-[0.9] text-foreground sm:text-7xl md:text-8xl lg:text-[8rem]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full px-5 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tech absolute inset-x-5 top-24 flex items-center justify-between font-mono text-xs text-muted-foreground md:inset-x-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-3",
					children: [
						"MANIFESTO",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-10 bg-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							className: "text-foreground",
							children: step
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/ 03" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden sm:inline",
					children: "SUBVERSE — POSTULADO"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto h-full w-full max-w-[1600px] xl:pr-44",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: {
							opacity: lineAOpacity,
							y: lineAY
						},
						className: "absolute inset-x-0 top-1/2 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							style: { scaleX: lineARule },
							className: "mb-6 block h-px w-16 origin-left bg-foreground/60"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: lineClass,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWords, {
								text: "Você foi ensinado a caber.",
								progress,
								range: [.02, .24]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "animate-pulse font-light text-foreground/70",
								children: "_"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: {
							opacity: lineBOpacity,
							y: lineBY
						},
						className: "absolute inset-x-0 top-1/2 ml-auto max-w-5xl text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							style: { scaleX: lineBRule },
							className: "mb-6 ml-auto block h-px w-16 origin-right bg-foreground/60"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: lineClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWords, {
								text: "Mas nem todo mundo foi feito para caber.",
								progress,
								range: [.4, .62]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						style: {
							opacity: axiomOpacity,
							y: axiomY
						},
						className: "absolute inset-x-0 top-1/2 flex flex-col items-start gap-8 border-t border-border/40 pt-10 md:flex-row md:items-center md:gap-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							style: {
								rotate: ringRotate,
								scale: ringScale
							},
							className: "h-20 w-20 shrink-0 md:h-32 md:w-32",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
								variant: "intact",
								className: "h-full w-full text-foreground/85"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "display-lg text-4xl leading-[0.98] sm:text-5xl md:text-7xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWords, {
									text: "Não é sobre o que você veste.",
									progress,
									range: [.74, .84],
									className: "block text-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWords, {
									text: "É sobre o que você se torna.",
									progress,
									range: [.82, .92],
									className: "mt-2 block text-muted-foreground"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/manifesto",
								"data-cursor": "LER",
								className: "tech link-underline inline-block text-xs font-bold text-foreground transition-transform duration-300 hover:translate-x-1",
								children: "LER O MANIFESTO COMPLETO →"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-x-5 bottom-8 h-px bg-border md:inset-x-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					style: { scaleX: progress },
					className: "h-full origin-left bg-foreground/80"
				})
			})
		]
	});
}
function DropScene({ progress }) {
	const isDesktop = useMediaQuery("(min-width: 768px)");
	const clipPath = useTransform(progress, [0, .6], isDesktop ? ["inset(24% 34% 24% 34%)", "inset(0% 0% 0% 0%)"] : ["inset(28% 12% 28% 12%)", "inset(0% 0% 0% 0%)"]);
	const imgScale = useTransform(progress, [0, .6], [1.3, 1]);
	const leftX = useTransform(progress, [0, .55], ["0vw", "-55vw"]);
	const rightX = useTransform(progress, [0, .55], ["0vw", "55vw"]);
	const titleOpacity = useTransform(progress, [.4, .58], [1, 0]);
	const captionOpacity = useTransform(progress, [.62, .78], [0, 1]);
	const captionY = useTransform(progress, [.62, .78], [30, 0]);
	const shade = useTransform(progress, [.5, .9], [0, .55]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { clipPath },
				className: "absolute inset-0 overflow-hidden will-change-[clip-path]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
					src: hero_editorial_default,
					alt: "Editorial do Drop 001 — Moldados",
					loading: "lazy",
					style: { scale: imgScale },
					className: "h-full w-full object-cover grayscale contrast-110"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					style: { opacity: shade },
					className: "absolute inset-0 bg-black"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: { opacity: titleOpacity },
				className: "pointer-events-none absolute inset-0 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "display-xl flex text-white",
					"aria-label": "Moldados",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						style: { x: leftX },
						"aria-hidden": "true",
						children: "MOL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						style: { x: rightX },
						"aria-hidden": "true",
						children: "DADOS"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tech absolute left-5 top-24 flex items-center gap-2 font-mono text-xs md:left-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "whitespace-nowrap bg-foreground px-2 py-0.5 font-bold text-background",
					children: "EM BREVE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-white",
					children: "DROP 001 — CAPÍTULO I"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: {
					opacity: captionOpacity,
					y: captionY
				},
				className: "absolute inset-x-5 bottom-10 flex flex-col gap-6 md:inset-x-8 md:bottom-14 md:flex-row md:items-end md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "display-lg max-w-[16ch] text-4xl leading-[0.95] text-white sm:text-6xl",
					children: "Subversivos não nascem prontos. São moldados."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/drops/$slug",
					params: { slug: "001" },
					"data-cursor": "ENTRAR",
					className: "tech flex min-h-[48px] items-center self-start border border-white px-6 text-xs font-bold tracking-wider text-white transition-colors hover:bg-white hover:text-black md:self-auto",
					children: "ENTRAR NO CAPÍTULO I →"
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
