import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { d as LayoutGroup, f as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as ouroboros_default, T as useReducedMotionSafe, g as Ouroboros, h as Magnetic, p as EASE_EDITORIAL, s as logo_default, w as useMounted } from "./router-7jT4gl7D.mjs";
import { n as buildWhatsAppUrl, t as SizeGuideModal } from "./whatsapp-CK8D_tQW.mjs";
import { i as __exportAll } from "./server-c5UWfK5C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/monte--B-mb9LA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TEE_COLORS = [
	{
		id: "preto",
		name: "Preto",
		hex: "#141414",
		ink: "white"
	},
	{
		id: "branco",
		name: "Branco",
		hex: "#ecebe7",
		ink: "black"
	},
	{
		id: "bege",
		name: "Bege",
		hex: "#cdbb9b",
		ink: "black"
	},
	{
		id: "cinza",
		name: "Cinza",
		hex: "#7d7d7b",
		ink: "white"
	}
];
var PLACEMENTS = [
	{
		id: "peito",
		name: "Peito",
		side: "front",
		position: [.33, .6],
		size: .19,
		price: 15
	},
	{
		id: "frente",
		name: "Frente centro",
		side: "front",
		position: [0, .04],
		size: .66,
		price: 30
	},
	{
		id: "costas",
		name: "Costas",
		side: "back",
		position: [0, .1],
		size: .85,
		price: 35
	},
	{
		id: "nuca",
		name: "Nuca",
		side: "back",
		position: [0, .78],
		size: .15,
		price: 10
	},
	{
		id: "manga",
		name: "Manga",
		side: "sleeve",
		position: [.77, .73],
		size: .14,
		angle: -20,
		price: 12
	}
];
var PRINTS = [
	{
		id: "ouroboros",
		name: "Ouroboros",
		src: ouroboros_default,
		aspect: 1131 / 1200
	},
	{
		id: "logo",
		name: "Logo SV",
		src: logo_default,
		aspect: 292 / 320
	},
	{
		id: "wordmark",
		name: "SUBVERSE",
		src: "wordmark",
		aspect: .28
	}
];
var BASE_PRICE = 129.9;
var SIZES = [
	"P",
	"M",
	"G",
	"GG"
];
function priceOf(config) {
	return BASE_PRICE + PLACEMENTS.reduce((sum, p) => sum + (config.prints[p.id] ? p.price : 0), 0);
}
function formatBRL(value) {
	return `R$ ${value.toFixed(2).replace(".", ",")}`;
}
var monte_exports = /* @__PURE__ */ __exportAll({ component: () => MontePage });
var TeeScene = (0, import_react.lazy)(() => import("./TeeScene-dNDFi5ci.mjs"));
var INITIAL = {
	colorId: "preto",
	ink: "white",
	size: "M",
	prints: { frente: {
		printId: "ouroboros",
		scale: 1
	} }
};
function hasWebGL() {
	try {
		const c = document.createElement("canvas");
		return !!(c.getContext("webgl2") || c.getContext("webgl"));
	} catch {
		return false;
	}
}
function MontePage() {
	const mounted = useMounted();
	const reduce = useReducedMotionSafe();
	const [config, setConfig] = (0, import_react.useState)(INITIAL);
	const [focus, setFocus] = (0, import_react.useState)(null);
	const [openPlacement, setOpenPlacement] = (0, import_react.useState)("frente");
	const [sizeGuide, setSizeGuide] = (0, import_react.useState)(false);
	const canvasRef = (0, import_react.useRef)(null);
	const total = priceOf(config);
	const color = TEE_COLORS.find((c) => c.id === config.colorId);
	const activePlacements = PLACEMENTS.filter((p) => config.prints[p.id]);
	const look = (side) => setFocus({
		side,
		nonce: Date.now()
	});
	const togglePlacement = (p) => {
		const enabled = !!config.prints[p.id];
		setConfig((c) => {
			const prints = { ...c.prints };
			if (prints[p.id]) delete prints[p.id];
			else prints[p.id] = {
				printId: p.id === "nuca" || p.id === "manga" ? "logo" : "ouroboros",
				scale: 1
			};
			return {
				...c,
				prints
			};
		});
		if (enabled) {
			if (openPlacement === p.id) setOpenPlacement(null);
		} else setOpenPlacement(p.id);
		look(p.side);
	};
	const setPrint = (id, printId) => setConfig((c) => ({
		...c,
		prints: {
			...c.prints,
			[id]: {
				...c.prints[id],
				printId
			}
		}
	}));
	const setScale = (id, scale) => setConfig((c) => ({
		...c,
		prints: {
			...c.prints,
			[id]: {
				...c.prints[id],
				scale
			}
		}
	}));
	const downloadImage = (0, import_react.useCallback)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const a = document.createElement("a");
		a.href = canvas.toDataURL("image/png");
		a.download = `subverse-minha-peca-${config.colorId}.png`;
		a.click();
	}, [config.colorId]);
	const whatsappUrl = buildWhatsAppUrl([
		"Olá, SubVerse! Montei minha peça no site:",
		`• Cor da camiseta: ${color.name}`,
		`• Tamanho: ${config.size}`,
		`• Cor da estampa: ${config.ink === "white" ? "Branca" : "Preta"}`,
		...activePlacements.map((p) => {
			const pr = config.prints[p.id];
			const art = PRINTS.find((a) => a.id === pr.printId);
			return `• ${p.name}: ${art.name} (${Math.round(pr.scale * 100)}%)`;
		}),
		`• Valor estimado: ${formatBRL(total)}`,
		"",
		"Vou mandar a imagem da peça aqui na conversa."
	].join("\n"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:grid lg:h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_440px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky top-16 z-10 h-[46svh] border-b border-border/40 bg-[radial-gradient(ellipse_at_center,#262626_0%,#0b0b0b_70%)] lg:relative lg:top-0 lg:h-full lg:border-b-0",
					children: [
						mounted && hasWebGL() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
							fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneLoading, {}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeeScene, {
								config,
								focus,
								autoRotate: !reduce,
								onCanvas: (c) => canvasRef.current = c
							})
						}) : mounted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-full items-center justify-center px-8 text-center font-mono text-xs text-muted-foreground",
							children: "SEU NAVEGADOR NÃO SUPORTA 3D. ESCOLHA AS OPÇÕES AO LADO E PEÇA PELO WHATSAPP."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneLoading, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between md:inset-x-6 md:top-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech font-mono text-[0.6rem] text-muted-foreground",
								children: "PROTÓTIPO"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "display-lg mt-1 text-2xl text-foreground md:text-4xl",
								children: "Monte sua peça"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech hidden font-mono text-[0.6rem] text-muted-foreground sm:block",
								children: "ARRASTE PARA GIRAR"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 md:bottom-6",
							children: [
								["front", "FRENTE"],
								["back", "COSTAS"],
								["sleeve", "MANGA"]
							].map(([side, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => look(side),
								className: "tech flex min-h-[36px] cursor-pointer items-center border border-border/60 bg-background/80 px-3 font-mono text-[0.65rem] text-foreground transition-colors hover:border-foreground",
								children: label
							}, side))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					"data-lenis-prevent": true,
					className: "flex flex-col border-border/40 lg:overflow-y-auto lg:border-l",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-8 px-5 py-6 md:px-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
								index: "01",
								title: "Cor da camiseta",
								value: color.name,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex gap-3",
									children: TEE_COLORS.map((c) => {
										const active = c.id === config.colorId;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": c.name,
											onClick: () => setConfig((cfg) => ({
												...cfg,
												colorId: c.id,
												ink: c.ink
											})),
											className: `h-11 w-11 cursor-pointer border transition-all ${active ? "scale-110 border-foreground ring-2 ring-foreground ring-offset-2 ring-offset-background" : "border-border hover:border-foreground"}`,
											style: { backgroundColor: c.hex }
										}, c.id);
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
								index: "02",
								title: "Cor da estampa",
								value: config.ink === "white" ? "Branca" : "Preta",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, {
									id: "ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-2",
										children: [["white", "BRANCA"], ["black", "PRETA"]].map(([ink, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											active: config.ink === ink,
											layoutId: "ink-pill",
											onClick: () => setConfig((c) => ({
												...c,
												ink
											})),
											children: label
										}, ink))
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
								index: "03",
								title: "Onde estampar",
								value: `${activePlacements.length} local(is)`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-border/40 border-y border-border/40",
									children: PLACEMENTS.map((p) => {
										const print = config.prints[p.id];
										const open = openPlacement === p.id && !!print;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => togglePlacement(p),
												"aria-pressed": !!print,
												className: `flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center border text-xs transition-colors ${print ? "border-foreground bg-foreground text-background" : "border-border text-transparent hover:border-foreground"}`,
												children: "✓"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													if (!print) togglePlacement(p);
													else {
														setOpenPlacement(open ? null : p.id);
														look(p.side);
													}
												},
												className: "flex flex-1 cursor-pointer items-center justify-between text-left",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-lg uppercase tracking-wide text-foreground",
													children: p.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tech font-mono text-[0.65rem] text-muted-foreground",
													children: ["+ ", formatBRL(p.price)]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
											initial: false,
											children: open && print && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
												initial: {
													height: 0,
													opacity: 0
												},
												animate: {
													height: "auto",
													opacity: 1
												},
												exit: {
													height: 0,
													opacity: 0
												},
												transition: {
													duration: .35,
													ease: EASE_EDITORIAL
												},
												className: "overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4 pb-4 pl-9",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "grid grid-cols-3 gap-2",
														children: PRINTS.map((art) => {
															const active = art.id === print.printId;
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setPrint(p.id, art.id),
																className: `flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 border p-2 transition-colors ${active ? "border-foreground bg-neutral-900" : "border-border/60 hover:border-foreground"}`,
																children: [art.src === "wordmark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-display text-base leading-none text-foreground",
																	children: "SUBVERSE"
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: art.src,
																	alt: "",
																	className: "h-3/5 w-3/5 object-contain"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "tech font-mono text-[0.55rem] text-muted-foreground",
																	children: art.name
																})]
															}, art.id);
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "block",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "tech flex justify-between font-mono text-[0.65rem] text-muted-foreground",
															children: ["TAMANHO DA ESTAMPA", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-foreground",
																children: [Math.round(print.scale * 100), "%"]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "range",
															min: .6,
															max: 1.3,
															step: .05,
															value: print.scale,
															onChange: (e) => setScale(p.id, Number(e.target.value)),
															className: "mt-2 w-full accent-foreground"
														})]
													})]
												})
											})
										})] }, p.id);
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
								index: "04",
								title: "Tamanho",
								value: config.size,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSizeGuide(true),
									className: "tech cursor-pointer font-mono text-[0.65rem] font-bold text-foreground hover:underline",
									children: "TABELA DE MEDIDAS →"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, {
									id: "size",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-2",
										children: SIZES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											active: config.size === s,
											layoutId: "monte-size-pill",
											onClick: () => setConfig((c) => ({
												...c,
												size: s
											})),
											children: s
										}, s))
									})
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky bottom-0 border-t border-border/60 bg-background px-5 py-4 md:px-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "tech space-y-0.5 font-mono text-[0.6rem] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["PEÇA BASE ", formatBRL(BASE_PRICE)] }), activePlacements.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"+ ",
										p.name.toUpperCase(),
										" ",
										formatBRL(p.price)
									] }, p.id))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech block font-mono text-[0.6rem] text-muted-foreground",
										children: "TOTAL ESTIMADO"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
										initial: {
											opacity: .4,
											y: 6
										},
										animate: {
											opacity: 1,
											y: 0
										},
										className: "font-display text-3xl font-bold text-foreground",
										children: formatBRL(total)
									}, total)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid grid-cols-[1fr_auto] gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
									strength: .1,
									className: "w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: whatsappUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										onClick: downloadImage,
										"data-cursor": "PEDIR",
										className: "tech flex min-h-[52px] w-full items-center justify-center border border-foreground bg-foreground px-4 text-xs font-bold tracking-wider text-background transition-colors hover:bg-background hover:text-foreground",
										children: "PEDIR PELO WHATSAPP →"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: downloadImage,
									className: "tech min-h-[52px] cursor-pointer border border-border/60 px-4 text-[0.65rem] font-bold text-foreground transition-colors hover:border-foreground",
									children: [
										"BAIXAR",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"IMAGEM"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech mt-2 font-mono text-[0.55rem] text-muted-foreground",
								children: "A IMAGEM DA PEÇA É BAIXADA AO PEDIR — ENVIE NA CONVERSA. VALORES E ESTAMPAS PROVISÓRIOS."
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border/40 px-5 py-6 text-center md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/products",
					className: "tech link-underline text-xs font-bold text-foreground",
					children: "PREFERE UMA PEÇA PRONTA? VER A LOJA →"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mx-auto mt-4 max-w-[60ch] text-[0.65rem] leading-relaxed text-muted-foreground",
					children: [
						"Modelo 3D base:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://sketchfab.com/3d-models/tshirt-5a21282b2e454d1696547148f617d3d0",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "underline hover:text-foreground",
							children: "“Tshirt”"
						}),
						" ",
						"por",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://sketchfab.com/Tabbuso",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "underline hover:text-foreground",
							children: "Tabbuso"
						}),
						", licença",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://creativecommons.org/licenses/by/4.0/",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "underline hover:text-foreground",
							children: "CC-BY 4.0"
						}),
						" ",
						"(adaptado)."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeGuideModal, {
				isOpen: sizeGuide,
				onClose: () => setSizeGuide(false)
			})
		]
	});
}
function SceneLoading() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col items-center justify-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "spin-slow h-12 w-12 text-foreground/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tech font-mono text-[0.6rem] text-muted-foreground",
			children: "CARREGANDO 3D"
		})]
	});
}
function Step({ index, title, value, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
		initial: {
			opacity: 0,
			y: 12
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			duration: .6,
			delay: Number(index) * .06,
			ease: EASE_EDITORIAL
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "tech flex items-baseline gap-2 font-mono text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground",
						children: index
					}),
					title.toUpperCase(),
					value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-foreground",
						children: ["— ", value]
					})
				]
			}), action]
		}), children]
	});
}
function Pill({ active, layoutId, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: `tech relative flex min-h-[44px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono text-xs transition-colors duration-300 ${active ? "border-foreground font-bold text-background" : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
		children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			layoutId,
			className: "absolute inset-0 bg-foreground",
			transition: {
				type: "spring",
				stiffness: 420,
				damping: 34
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "relative",
			children
		})]
	});
}
//#endregion
export { TEE_COLORS as i, PLACEMENTS as n, PRINTS as r, monte_exports as t };
