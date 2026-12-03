import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { a as useSpring, f as AnimatePresence, s as useMotionValue } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as useMediaQuery, T as useReducedMotionSafe, a as LineReveal, b as SplitReveal, f as EASE_CURTAIN, g as Ouroboros, l as drops, o as Reveal, p as EASE_EDITORIAL } from "./router-7jT4gl7D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/archive-DBGhLVDV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Archive() {
	const reduce = useReducedMotionSafe();
	const floating = useMediaQuery("(min-width: 1024px) and (pointer: fine)") && !reduce;
	const [hovered, setHovered] = (0, import_react.useState)(null);
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const x = useSpring(mouseX, {
		stiffness: 160,
		damping: 22,
		mass: .5
	});
	const y = useSpring(mouseY, {
		stiffness: 160,
		damping: 22,
		mass: .5
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-24 md:pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "px-5 md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							y: 8,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech text-muted-foreground text-xs",
								children: "REGISTRO HISTÓRICO"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
							as: "h1",
							text: "Archive",
							by: "char",
							trigger: "mount",
							delay: .1,
							className: "display-xl mt-4 text-foreground block"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							y: 10,
							delay: .35,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-[48ch] leading-relaxed text-muted-foreground",
								children: "O arquivo não é catálogo. É registro. Quem estava naquele capítulo, estava. Quando o número fecha, não há reposição."
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						y: 8,
						delay: .4,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right font-mono text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-muted-foreground",
								children: "MEMÓRIA PERMANENTE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-foreground font-bold mt-0.5",
								children: "SÃO PAULO — BRASIL"
							})]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-10 px-5 pb-20 md:mt-14 md:px-8 md:pb-32",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px]",
					onPointerMove: (e) => {
						if (!floating) return;
						mouseX.set(e.clientX);
						mouseY.set(e.clientY);
					},
					onPointerLeave: () => setHovered(null),
					children: [
						drops.map((drop, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropRow, {
							drop,
							index: i,
							floating,
							onHover: setHovered
						}, drop.slug)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
							delay: 0,
							className: "mt-0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 py-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								y: 10,
								delay: .05,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-5 sm:gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-12 w-12 sm:h-14 sm:w-14 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
											variant: "deteriorated",
											className: "spin-slower text-foreground/40"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "tech text-foreground text-xs sm:text-sm",
										children: "PRÓXIMO CAPÍTULO EM FORMAÇÃO"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "tech text-muted-foreground text-[0.65rem] mt-1",
										children: "O CICLO NUNCA PARA DE GIRAR."
									})] })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								y: 8,
								delay: .12,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/products",
									"data-cursor": "LOJA",
									className: "tech flex min-h-[48px] items-center justify-center border border-border px-5 py-3 text-muted-foreground hover:border-foreground hover:text-foreground w-full sm:w-auto text-center transition-colors",
									children: "VER PRODUTOS DISPONÍVEIS →"
								})
							})]
						})
					]
				})
			}),
			floating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": "true",
				style: {
					x,
					y
				},
				className: "pointer-events-none fixed left-0 top-0 z-30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "popLayout",
					children: hovered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							clipPath: "inset(100% 0% 0% 0%)",
							scale: 1.08,
							opacity: .6
						},
						animate: {
							clipPath: "inset(0% 0% 0% 0%)",
							scale: 1,
							opacity: 1
						},
						exit: {
							clipPath: "inset(0% 0% 100% 0%)",
							scale: .96,
							opacity: .6
						},
						transition: {
							duration: .55,
							ease: EASE_CURTAIN
						},
						className: "relative -translate-x-1/2 -translate-y-1/2 h-[400px] w-[320px] overflow-hidden border border-border/60 bg-neutral-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: hovered.cover,
							alt: "",
							className: `h-full w-full object-cover contrast-110 grayscale ${hovered.status === "ARCHIVED" ? "brightness-75" : ""}`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-[0.6rem] font-mono text-foreground",
							children: [
								"DROP ",
								hovered.number,
								" — ",
								hovered.name
							]
						})]
					}, hovered.slug)
				})
			})
		]
	});
}
function DropRow({ drop, index, floating, onHover }) {
	const reduce = useReducedMotionSafe();
	const isArchived = drop.status === "ARCHIVED";
	const delay = index * .08;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			"aria-hidden": "true",
			className: "absolute inset-x-0 top-0 h-px origin-left bg-border",
			initial: reduce ? false : { scaleX: 0 },
			whileInView: { scaleX: 1 },
			viewport: {
				once: true,
				margin: "-8% 0px"
			},
			transition: {
				duration: 1.1,
				delay,
				ease: EASE_CURTAIN
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: reduce ? false : {
				opacity: 0,
				y: 28
			},
			whileInView: {
				opacity: 1,
				y: 0
			},
			viewport: {
				once: true,
				margin: "-8% 0px"
			},
			transition: {
				duration: .9,
				delay: delay + .15,
				ease: EASE_EDITORIAL
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/drops/$slug",
				params: { slug: drop.slug },
				"data-cursor": "ABRIR",
				onPointerEnter: () => onHover(drop),
				onPointerLeave: () => onHover(null),
				onFocus: () => onHover(drop),
				onBlur: () => onHover(null),
				className: `group grid grid-cols-1 items-center gap-6 py-10 transition-colors duration-500 md:grid-cols-12 md:gap-8 ${isArchived ? "hover:bg-secondary/20" : "hover:bg-secondary/40"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-1 flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground font-mono text-base font-bold",
							children: drop.number
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: floating ? "md:col-span-5" : "md:col-span-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: `font-display text-4xl uppercase md:text-6xl lg:text-7xl transition-transform duration-500 ease-out group-hover:translate-x-3 ${isArchived ? "text-muted-foreground group-hover:text-foreground/80" : "text-foreground"}`,
								children: drop.name
							}), isArchived && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech border border-border px-2 py-0.5 text-[0.6rem] text-muted-foreground/70",
								children: "ENCERRADO"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground text-[0.65rem] mt-2 transition-transform duration-500 group-hover:translate-x-3",
							children: drop.period
						})]
					}),
					!floating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden md:col-span-3 border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: drop.cover,
							alt: `Capa do Drop ${drop.number} — ${drop.name}`,
							width: 800,
							height: 500,
							loading: "lazy",
							className: `aspect-[16/10] w-full object-cover contrast-110 transition-transform duration-[1200ms] group-hover:scale-[1.04] ${isArchived ? "grayscale brightness-75" : "grayscale"}`
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `max-w-[38ch] text-sm leading-relaxed transition-colors duration-300 ${floating ? "md:col-span-4" : "md:col-span-3"} ${isArchived ? "text-muted-foreground/60" : "text-muted-foreground"}`,
						children: drop.concept
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `tech px-2 py-1 text-[0.65rem] ${drop.status === "ACTIVE" ? "border border-foreground bg-foreground text-background font-bold" : "border border-border/50 text-muted-foreground/60"}`,
							children: drop.status
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `tech text-[0.6rem] ${isArchived ? "text-muted-foreground/50" : "text-muted-foreground"}`,
								children: [drop.edition.made, " PEÇAS"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech text-foreground text-sm opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0",
								children: "→"
							})]
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { Archive as component };
