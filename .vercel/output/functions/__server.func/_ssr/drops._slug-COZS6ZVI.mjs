import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { d as LayoutGroup, f as AnimatePresence, n as animate, t as useInView } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useReducedMotionSafe, _ as ParallaxImage, b as SplitReveal, d as ChapterNav, f as EASE_CURTAIN, g as Ouroboros, h as Magnetic, n as Route, o as Reveal, p as EASE_EDITORIAL, x as VelocityMarquee } from "./router-7jT4gl7D.mjs";
import { i as getWhatsAppNotifyUrl, r as getWhatsAppAcquireUrl, t as SizeGuideModal } from "./whatsapp-CK8D_tQW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/drops._slug-COZS6ZVI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHAPTERS = [
	{
		id: "d-capa",
		label: "CAPA"
	},
	{
		id: "d-peca",
		label: "PEÇA"
	},
	{
		id: "d-tiragem",
		label: "TIRAGEM"
	},
	{
		id: "d-conceito",
		label: "CONCEITO"
	},
	{
		id: "d-processo",
		label: "PROCESSO"
	}
];
function Chapter({ id, index, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: "border-t border-border/40 px-5 py-14 md:px-8 md:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1600px] gap-8 md:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "self-start md:sticky md:top-28 md:col-span-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech font-mono text-xs text-muted-foreground",
					children: index
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
					as: "h2",
					text: title,
					className: "mt-3 block font-display text-4xl uppercase leading-[0.95] text-foreground md:text-6xl"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:col-span-7 md:col-start-6",
				children
			})]
		})
	});
}
function CountUp({ to, className }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-10% 0px"
	});
	const reduce = useReducedMotionSafe();
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (reduce) {
			setValue(to);
			return;
		}
		if (!inView) return;
		const controls = animate(0, to, {
			duration: 1.6,
			ease: EASE_EDITORIAL,
			onUpdate: (v) => setValue(Math.round(v))
		});
		return () => controls.stop();
	}, [
		inView,
		to,
		reduce
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref,
		className,
		children: String(value).padStart(3, "0")
	});
}
function AsciiBar({ ratio }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-10% 0px"
	});
	const total = 24;
	const target = Math.round(ratio * total);
	const [filled, setFilled] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		const controls = animate(0, target, {
			duration: 1.4,
			ease: "linear",
			onUpdate: (v) => setFilled(Math.round(v))
		});
		return () => controls.stop();
	}, [inView, target]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "select-none overflow-hidden font-mono text-base tracking-normal text-foreground sm:text-xl sm:tracking-widest md:text-2xl",
		children: "█".repeat(filled) + "░".repeat(total - filled)
	});
}
function DropPage() {
	const { drop } = Route.useLoaderData();
	const [size, setSize] = (0, import_react.useState)("M");
	const [activeImageIndex, setActiveImageIndex] = (0, import_react.useState)(0);
	const [isSizeGuideOpen, setIsSizeGuideOpen] = (0, import_react.useState)(false);
	const sold = drop.status === "ARCHIVED";
	const priced = !!drop.artifact.price && drop.artifact.price !== "PREÇO A DEFINIR" && !sold;
	const comingSoon = !sold && !priced;
	const made = drop.edition.made;
	const remaining = drop.edition.remaining;
	const claimed = made - remaining;
	const progressRatio = made > 0 ? claimed / made : 1;
	const images = drop.images.length > 0 ? drop.images : [{
		src: drop.cover,
		label: "EDITORIAL"
	}];
	const currentImg = images[activeImageIndex] ?? images[0];
	const ctaUrl = comingSoon ? getWhatsAppNotifyUrl({
		pieceName: drop.artifact.name,
		dropName: `DROP ${drop.number} — ${drop.name}`
	}) : getWhatsAppAcquireUrl({
		pieceName: drop.artifact.name,
		pieceCode: drop.artifact.code,
		dropName: `DROP ${drop.number} — ${drop.name}`,
		size: size ?? void 0,
		price: drop.artifact.price
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-24 md:pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterNav, { chapters: CHAPTERS }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "d-capa",
				className: "px-5 md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 pb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tech font-mono text-xs text-muted-foreground",
								children: ["DROP ", drop.number]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `tech whitespace-nowrap px-2 py-0.5 font-mono text-xs font-bold ${sold ? "border border-border text-muted-foreground" : "bg-foreground text-background"}`,
								children: sold ? "ARQUIVADO" : comingSoon ? "EM BREVE" : "DISPONÍVEL"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
							as: "h1",
							text: drop.name,
							by: "char",
							trigger: "mount",
							delay: .1,
							stagger: .05,
							className: "display-xl mt-3 block text-foreground"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 10
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .6,
								duration: .8,
								ease: EASE_EDITORIAL
							},
							className: "text-right font-mono text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-muted-foreground",
								children: drop.period
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech mt-0.5 font-bold text-foreground",
								children: "ARTEFATO DE COLEÇÃO LIMITADA"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxImage, {
						src: drop.cover,
						alt: `Editorial do Drop ${drop.number} — ${drop.name}`,
						priority: true,
						speed: .16,
						className: "mx-auto h-[62svh] max-w-[1600px] bg-neutral-950 md:h-[78svh]",
						imgClassName: `grayscale contrast-110 ${sold ? "brightness-75" : ""}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-[1600px] items-start justify-between gap-6 border-b border-border/40 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-[60ch] font-display text-lg text-foreground md:text-2xl",
							children: drop.concept
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
							variant: sold ? "deteriorated" : "forming",
							className: "spin-slow hidden h-12 w-12 shrink-0 text-foreground/70 md:block"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "d-peca",
				className: "mt-10 px-5 md:mt-16 md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-[1600px] items-start gap-10 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 lg:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group relative aspect-[4/5] overflow-hidden border border-border/40 bg-neutral-950",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								initial: false,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
									src: currentImg.src,
									alt: `${drop.artifact.name} — ${currentImg.label}`,
									initial: {
										clipPath: "inset(0% 0% 0% 100%)",
										scale: 1.08
									},
									animate: {
										clipPath: "inset(0% 0% 0% 0%)",
										scale: 1
									},
									exit: { opacity: 0 },
									transition: {
										duration: .9,
										ease: EASE_CURTAIN
									},
									className: "absolute inset-0 h-full w-full object-cover grayscale contrast-110"
								}, activeImageIndex)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech absolute bottom-4 left-4 bg-background/90 px-3 py-1 font-mono text-xs text-foreground",
								children: currentImg.label
							})]
						}), images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tech mr-1 font-mono text-[0.65rem] text-muted-foreground",
								children: "ÂNGULOS:"
							}), images.map((img, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveImageIndex(idx),
								className: `relative aspect-square w-16 shrink-0 cursor-pointer overflow-hidden border transition-all ${activeImageIndex === idx ? "border-foreground opacity-100" : "border-border/40 opacity-50 hover:opacity-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: img.src,
									alt: img.label,
									className: "h-full w-full object-cover grayscale"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tech absolute bottom-0.5 right-0.5 bg-background/90 px-1 font-mono text-[0.55rem]",
									children: ["0", idx + 1]
								})]
							}, idx))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:pl-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech bg-background/90 px-2.5 py-1 font-mono text-xs font-bold text-foreground",
										children: drop.artifact.code
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech font-mono text-xs text-muted-foreground",
										children: made > 0 ? `${made} UNIDADES TOTAIS` : "EDIÇÃO LIMITADA"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "display-lg mt-3 text-3xl text-foreground sm:text-5xl",
									children: drop.artifact.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 font-display text-4xl font-bold text-foreground sm:text-5xl",
									children: sold ? "ESGOTADO" : comingSoon ? "EM BREVE" : drop.artifact.price
								}),
								comingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "tech mt-1 font-mono text-[0.65rem] text-muted-foreground",
									children: "PREÇO E DATA REVELADOS NO LANÇAMENTO"
								})
							] }),
							!sold && drop.artifact.sizes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								delay: .1,
								className: "space-y-3 border-t border-border/40 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech font-mono text-xs font-bold text-foreground",
										children: comingSoon ? "TAMANHOS PREVISTOS:" : "TAMANHO:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setIsSizeGuideOpen(true),
										className: "tech cursor-pointer font-mono text-xs font-bold text-foreground hover:underline",
										children: "TABELA DE MEDIDAS →"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: drop.artifact.sizes.map((s) => {
										const active = size === s;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
											whileTap: { scale: .94 },
											onClick: () => setSize(s),
											className: `tech relative flex min-h-[48px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono text-sm transition-colors duration-300 ${active ? "border-foreground font-bold text-background" : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
											children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
												layoutId: "drop-size-pill",
												className: "absolute inset-0 bg-foreground",
												transition: {
													type: "spring",
													stiffness: 420,
													damping: 34
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "relative",
												children: s
											})]
										}, s);
									})
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: .15,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "space-y-2.5 border-t border-border/40 pt-4 font-mono text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "tech text-muted-foreground",
												children: "MATÉRIA:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "tech text-right font-bold text-foreground",
												children: drop.artifact.fabric
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "tech text-muted-foreground",
												children: "MODELAGEM:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "tech text-right text-foreground",
												children: drop.artifact.fit
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "tech text-muted-foreground",
												children: "DISPONIBILIDADE:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "tech text-right font-bold text-foreground",
												children: sold ? "ESGOTADO" : made > 0 && remaining > 0 ? `${remaining} UNIDADES RESTANTES` : "SEM REPOSIÇÃO"
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								delay: .2,
								className: "space-y-3 border-t border-border/40 pt-4",
								children: [
									sold ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-border/60 bg-card/20 p-5 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "tech font-mono text-xs font-bold text-foreground",
											children: "ARQUIVADO — CAPÍTULO ESGOTADO"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: "Tiragem encerrada. Consulte registros no Arquivo."
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
										strength: .12,
										className: "w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: ctaUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											"data-cursor": comingSoon ? "AVISAR" : "COMPRAR",
											className: "tech group relative flex min-h-[56px] w-full items-center justify-between overflow-hidden border border-foreground bg-foreground px-6 font-bold text-background",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 origin-right scale-x-0 bg-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "relative text-xs tracking-wider transition-colors duration-500 group-hover:text-foreground sm:text-sm",
													children: comingSoon ? "ME AVISE NO LANÇAMENTO" : `COMPRAR PELO WHATSAPP${size ? ` — TAM. ${size}` : ""}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-foreground",
													children: "→"
												})
											]
										})
									}),
									comingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/products",
										"data-cursor": "LOJA",
										className: "tech flex min-h-[48px] w-full items-center justify-center border border-border/60 text-xs font-bold text-foreground transition-colors hover:border-foreground",
										children: "VER PEÇAS JÁ À VENDA →"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between font-mono text-[0.65rem] text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: comingSoon ? "AVISO VIA WHATSAPP" : "ENVIO NACIONAL COM RASTREIO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "h-3 w-3 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRODUÇÃO LIMITADA" })]
										})]
									})
								]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 border-y border-border/40 py-6 md:mt-24 md:py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VelocityMarquee, {
					text: `DROP ${drop.number} — ${drop.name}`,
					baseVelocity: -1.6,
					className: "font-display text-5xl uppercase leading-none text-foreground md:text-8xl"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "d-tiragem",
				className: "bg-neutral-950 px-5 py-14 md:px-8 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech font-mono text-xs text-muted-foreground",
						children: "TIRAGEM & ESCASSEZ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid items-center gap-8 md:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3 md:col-span-6",
							children: made > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-4xl font-bold tracking-widest text-foreground md:text-6xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, { to: claimed }),
										" / ",
										String(made).padStart(3, "0")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AsciiBar, { ratio: progressRatio }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "tech font-mono text-xs font-bold tracking-wider text-foreground",
									children: [String(sold ? 0 : remaining).padStart(2, "0"), " ARTEFATOS RESTANTES"]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
									as: "p",
									text: "Tiragem Estrita // Sem Reposição",
									className: "block font-display text-3xl uppercase text-foreground sm:text-5xl"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "tech font-mono text-xs font-bold text-foreground",
									children: "PRODUÇÃO RESTRITA — CAPÍTULO EM FORMAÇÃO"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: .15,
							className: "space-y-2 border-l border-border/40 pl-6 md:col-span-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech font-mono text-xs text-muted-foreground",
								children: "REGRA DO CICLO"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground md:text-base",
								children: sold ? "Este capítulo foi definitivamente encerrado e arquivado. Nenhuma unidade adicional será produzida." : "Quando a tiragem chega ao fim, o capítulo é permanentemente arquivado. Peças SubVerse não possuem reposição."
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chapter, {
				id: "d-conceito",
				index: "I — CONCEITO",
				title: "O conceito",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl leading-snug text-foreground md:text-4xl",
					children: drop.concept
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chapter, {
				index: "II — NARRATIVA",
				title: "A história",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "leading-relaxed text-muted-foreground md:text-xl",
					children: drop.story
				}) }), images[1] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxImage, {
					src: images[1].src,
					alt: images[1].label,
					className: "mt-10 aspect-[16/10] w-full bg-neutral-950",
					imgClassName: "grayscale contrast-110"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chapter, {
				index: "III — SÍMBOLO",
				title: "O símbolo",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "leading-relaxed text-muted-foreground md:text-xl",
					children: drop.symbol
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chapter, {
				index: "IV — OUROBOROS",
				title: "O ciclo em formação",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-8 md:flex-row md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "relative h-32 w-32 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
							variant: drop.status === "ACTIVE" ? "forming" : "deteriorated",
							className: "spin-slow h-full w-full text-foreground/90"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-muted-foreground md:text-xl",
							children: drop.ouroboros
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chapter, {
				id: "d-processo",
				index: "V — PROCESSO",
				title: "O processo",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-0",
					children: drop.process.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "relative flex gap-6 py-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								"aria-hidden": "true",
								initial: { scaleX: 0 },
								whileInView: { scaleX: 1 },
								viewport: {
									once: true,
									margin: "-10% 0px"
								},
								transition: {
									duration: .9,
									delay: i * .08,
									ease: EASE_CURTAIN
								},
								className: "absolute inset-x-0 top-0 h-px origin-left bg-border"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
								initial: {
									opacity: 0,
									x: -12
								},
								whileInView: {
									opacity: 1,
									x: 0
								},
								viewport: {
									once: true,
									margin: "-10% 0px"
								},
								transition: {
									duration: .7,
									delay: .2 + i * .08,
									ease: EASE_EDITORIAL
								},
								className: "tech font-mono text-foreground",
								children: ["0", i + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								initial: {
									opacity: 0,
									y: 12
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: {
									once: true,
									margin: "-10% 0px"
								},
								transition: {
									duration: .8,
									delay: .25 + i * .08,
									ease: EASE_EDITORIAL
								},
								className: "leading-relaxed text-muted-foreground md:text-lg",
								children: step
							})
						]
					}, step))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-border/40 px-5 py-12 md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/archive",
						"data-cursor": "ABRIR",
						className: "tech link-underline font-mono text-xs font-bold",
						children: "CONSULTAR TODOS OS CAPÍTULOS ARQUIVADOS →"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products",
						"data-cursor": "LOJA",
						className: "tech flex min-h-[48px] items-center border border-foreground bg-foreground px-6 text-xs font-bold text-background transition-colors hover:bg-background hover:text-foreground",
						children: "VER PEÇAS À VENDA →"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeGuideModal, {
				isOpen: isSizeGuideOpen,
				onClose: () => setIsSizeGuideOpen(false)
			})
		]
	});
}
//#endregion
export { DropPage as component };
