import { S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { o as useTransform } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useReducedMotionSafe, b as SplitReveal, d as ChapterNav, g as Ouroboros, h as Magnetic, i as ClipReveal, m as HorizontalScroll, o as Reveal, v as Pinned, y as ScrubWords } from "./router-7jT4gl7D.mjs";
import { t as OuroborosInfinity } from "./OuroborosInfinity-BDdVIh7d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/manifesto-BPjdJK73.js
var import_jsx_runtime = require_jsx_runtime();
var CHAPTERS = [
	{
		id: "m-imposicao",
		label: "IMPOSIÇÃO"
	},
	{
		id: "m-pilares",
		label: "PILARES"
	},
	{
		id: "m-axioma",
		label: "AXIOMA"
	},
	{
		id: "m-proximo",
		label: "PRÓXIMO PASSO"
	}
];
var STATEMENTS = [
	{
		text: "Você foi ensinado a caber.",
		align: "left",
		muted: false
	},
	{
		text: "Ensinado a repetir a forma que já existia.",
		align: "left",
		muted: true
	},
	{
		text: "Mas nem todo mundo foi feito para caber.",
		align: "right",
		muted: false
	}
];
var PILLARS = [
	[
		"01",
		"QUESTIONAR",
		"Nada do que te entregaram pronto foi feito pensando em você. A forma começa a mudar no momento em que você recusa a primeira certeza."
	],
	[
		"02",
		"ROMPER",
		"A forma imposta precisa rachar antes de virar outra coisa. Ruptura não é destruição gratuita: é espaço aberto para existir."
	],
	[
		"03",
		"TRANSFORMAR",
		"O que sobra da ruptura vira matéria-prima. Não existe versão final acabada. Existe transformação contínua."
	],
	[
		"04",
		"EVOLUIR",
		"E então recomeça. O ciclo não tem última volta. Quem para no molde aceita ser definido pelos outros."
	]
];
var STATEMENT_TEXT_CLASS = "font-display text-4xl sm:text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.9]";
function Manifesto() {
	const reduce = useReducedMotionSafe();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-24 md:pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterNav, { chapters: CHAPTERS }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "px-5 md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						y: 8,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs font-mono",
							children: "DOCUMENTO 001"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
						as: "h1",
						text: "Manifesto",
						by: "char",
						trigger: "mount",
						delay: .1,
						className: "display-xl text-foreground mt-3 block"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						y: 10,
						delay: .3,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right font-mono text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-muted-foreground",
								children: "SUBVERSE — POSTULADO"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tech text-foreground font-bold mt-0.5",
								children: "SÃO PAULO — RUA"
							})]
						})
					})]
				})
			}),
			reduce ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "m-imposicao",
				className: "px-5 py-16 md:px-8 md:py-36",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1600px] space-y-14 md:space-y-24",
					children: STATEMENTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `${STATEMENT_TEXT_CLASS} max-w-5xl ${s.align === "right" ? "ml-auto text-right" : ""} ${s.muted ? "text-muted-foreground" : "text-foreground"}`,
						children: s.text
					}, s.text))
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pinned, {
				id: "m-imposicao",
				height: "350vh",
				mobileHeight: "260vh",
				children: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatementsScene, { progress })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(HorizontalScroll, {
				id: "m-pilares",
				className: "border-t border-border/40",
				header: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillarsHeader, { progress }),
				children: [PILLARS.map(([num, title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group relative flex min-h-[60svh] w-[85vw] shrink-0 snap-start flex-col justify-between border border-border/50 bg-neutral-950/80 p-6 sm:w-[60vw] sm:p-10 lg:h-[62svh] lg:min-h-0 lg:w-[70vw] lg:p-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-[5.5rem] leading-none text-foreground/15 sm:text-[9rem] lg:text-[13rem]",
							children: num
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech text-muted-foreground text-[0.65rem] font-mono pt-3",
							children: [num, " — ETAPA"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-5xl uppercase text-foreground sm:text-7xl lg:text-8xl",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg",
								children: body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex items-center justify-between border-t border-border/40 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-[0.6rem] text-muted-foreground font-mono",
									children: "CICLO PERMANENTE"
								}), title === "EVOLUIR" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OuroborosInfinity, { className: "h-5 w-12 opacity-80" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-[0.6rem] text-foreground/60 font-mono",
									children: "→"
								})]
							})
						]
					})]
				}, title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden w-[10vw] shrink-0 lg:block",
					"aria-hidden": "true"
				})]
			}),
			reduce ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "m-axioma",
				className: "border-t border-border/40 px-5 py-24 text-center md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-2xl flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
							variant: "intact",
							className: "h-36 w-36 text-foreground/85"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "display-lg mt-8 max-w-[20ch] text-foreground",
							children: ["Não é sobre o que você veste.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground block mt-2",
								children: "É sobre o que você se torna."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AxiomFootnote, {})
					]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pinned, {
				id: "m-axioma",
				height: "260vh",
				mobileHeight: "190vh",
				className: "border-t border-border/40",
				children: (progress) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AxiomScene, { progress })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "m-proximo",
				className: "border-t border-border/40 px-5 py-16 md:px-8 md:py-36",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1600px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 md:grid-cols-12 md:gap-12 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipReveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech text-muted-foreground text-xs font-mono",
									children: "PRÓXIMO PASSO"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
									as: "h3",
									text: "Você quer saber o que é esse universo?",
									className: "display-lg text-foreground mt-2 block"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
									y: 10,
									delay: .2,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground leading-relaxed text-sm md:text-base mt-4",
										children: "O manifesto é a espinha dorsal de tudo o que produzimos. Conheça as manifestações físicas dessa filosofia."
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-5 md:col-start-8 flex flex-col gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								y: 10,
								delay: .1,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
									strength: .12,
									className: "block w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/drops/$slug",
										params: { slug: "001" },
										"data-cursor": "ENTRAR",
										className: "group flex items-center justify-between bg-foreground p-6 text-background transition-all hover:bg-background hover:text-foreground font-bold border border-foreground duration-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tech block text-[0.65rem] opacity-75 font-mono",
											children: "PRIMEIRO CAPÍTULO"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-2xl uppercase tracking-wider",
											children: "ENTRAR NO CAPÍTULO I →"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
											variant: "forming",
											className: "h-6 w-6 transition-transform duration-700 group-hover:rotate-180 shrink-0"
										})]
									})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								y: 8,
								delay: .2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/universe",
									"data-cursor": "EXPLORAR",
									className: "group flex min-h-[64px] items-center justify-between border border-border/60 p-5 text-foreground transition-colors hover:border-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech block text-[0.65rem] text-muted-foreground font-mono",
										children: "FILOSOFIA DA MARCA"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech text-sm tracking-widest uppercase font-bold font-mono",
										children: "EXPLORAR O UNIVERSO →"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tech text-muted-foreground font-mono text-xs transition-transform duration-500 group-hover:-translate-x-1",
										children: "002"
									})]
								})
							})]
						})]
					})
				})
			})
		]
	});
}
var STATEMENT_WINDOWS = [
	{
		show: [
			0,
			.27,
			.33
		],
		opacity: [
			1,
			1,
			0
		],
		y: [
			0,
			0,
			-80
		],
		lit: [.02, .22]
	},
	{
		show: [
			.29,
			.35,
			.6,
			.66
		],
		opacity: [
			0,
			1,
			1,
			0
		],
		y: [
			80,
			0,
			0,
			-80
		],
		lit: [.36, .56]
	},
	{
		show: [
			.62,
			.68,
			1
		],
		opacity: [
			0,
			1,
			1
		],
		y: [
			80,
			0,
			0
		],
		lit: [.69, .9]
	}
];
function StatementsScene({ progress }) {
	const ringRotate = useTransform(progress, [0, 1], [0, 200]);
	const ringScale = useTransform(progress, [
		0,
		.66,
		1
	], [
		.75,
		1.1,
		1.45
	]);
	const ringOpacity = useTransform(progress, [
		0,
		.6,
		1
	], [
		.1,
		.16,
		.08
	]);
	const counter = useTransform(progress, (v) => v < .31 ? "01" : v < .64 ? "02" : "03");
	const line = useTransform(progress, [0, 1], [0, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full items-center px-5 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": "true",
				style: {
					rotate: ringRotate,
					scale: ringScale,
					opacity: ringOpacity
				},
				className: "pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
					variant: "intact",
					className: "h-full w-full text-foreground",
					strokeWidth: .6
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto h-full w-full max-w-[1600px]",
				children: STATEMENTS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {
					index: i,
					progress
				}, s.text))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute bottom-8 left-5 right-5 flex items-center gap-4 md:left-8 md:right-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tech text-[0.65rem] text-muted-foreground font-mono",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, { children: counter }), " / 03"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-px flex-1 bg-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							style: { scaleX: line },
							className: "absolute inset-0 origin-left bg-foreground"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech text-[0.65rem] text-muted-foreground font-mono",
						children: "ROLE ↓"
					})
				]
			})
		]
	});
}
function Statement({ index, progress }) {
	const s = STATEMENTS[index];
	const w = STATEMENT_WINDOWS[index];
	const opacity = useTransform(progress, w.show, w.opacity);
	const y = useTransform(progress, w.show, w.y);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		style: {
			opacity,
			y
		},
		className: `absolute inset-0 flex flex-col justify-center ${s.align === "right" ? "items-end text-right" : "items-start"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tech mb-6 text-xs text-muted-foreground font-mono",
			children: [
				"0",
				index + 1,
				" — ",
				index === 0 ? "IMPOSIÇÃO" : index === 1 ? "ESTRUTURA" : "RUPTURA"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `${STATEMENT_TEXT_CLASS} max-w-5xl ${s.muted ? "text-muted-foreground" : "text-foreground"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrubWords, {
				text: s.text,
				progress,
				range: w.lit
			})
		})]
	});
}
function PillarsHeader({ progress }) {
	const reduce = useReducedMotionSafe();
	const rotate = useTransform(progress, [0, 1], [0, 360]);
	const counter = useTransform(progress, (v) => `0${Math.min(4, Math.floor(v * 4) + 1)}`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-[1600px] items-end justify-between gap-6 px-5 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tech text-muted-foreground text-xs font-mono",
			children: "OS QUATRO PILARES"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "display-lg mt-2 text-foreground text-4xl sm:text-6xl",
			children: "O ciclo"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden w-48 items-center gap-3 lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech text-[0.65rem] font-mono text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, { children: counter })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-px flex-1 bg-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							style: { scaleX: progress },
							className: "absolute inset-0 origin-left bg-foreground"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech text-[0.65rem] font-mono text-muted-foreground",
						children: "04"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: reduce ? {} : { rotate },
				className: "h-12 w-12 sm:h-16 sm:w-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
					variant: "intact",
					className: "h-full w-full text-foreground/80"
				})
			})]
		})]
	});
}
function AxiomScene({ progress }) {
	const ringScale = useTransform(progress, [
		0,
		.55,
		1
	], [
		.22,
		1,
		1.12
	]);
	const ringRotate = useTransform(progress, [0, 1], [-30, 60]);
	const ringOpacity = useTransform(progress, [
		0,
		.3,
		.6,
		1
	], [
		.9,
		.7,
		.28,
		.2
	]);
	const l1Opacity = useTransform(progress, [.3, .45], [0, 1]);
	const l1Y = useTransform(progress, [.3, .45], [40, 0]);
	const l2Opacity = useTransform(progress, [.5, .65], [0, 1]);
	const l2Y = useTransform(progress, [.5, .65], [40, 0]);
	const noteOpacity = useTransform(progress, [.72, .85], [0, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full items-center justify-center px-5 text-center md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			"aria-hidden": "true",
			style: {
				scale: ringScale,
				rotate: ringRotate,
				opacity: ringOpacity
			},
			className: "pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
				variant: "intact",
				className: "h-full w-full text-foreground",
				strokeWidth: .7
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto flex max-w-3xl flex-col items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "display-lg max-w-[20ch] text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					style: {
						opacity: l1Opacity,
						y: l1Y
					},
					className: "block",
					children: "Não é sobre o que você veste."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					style: {
						opacity: l2Opacity,
						y: l2Y
					},
					className: "text-muted-foreground block mt-2",
					children: "É sobre o que você se torna."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: { opacity: noteOpacity },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AxiomFootnote, {})
			})]
		})]
	});
}
function AxiomFootnote() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "tech mx-auto mt-8 max-w-[48ch] text-muted-foreground text-[0.7rem] leading-relaxed font-mono",
		children: "CADA PEÇA É UMA MANIFESTAÇÃO FÍSICA DE UMA IDEIA. CADA DROP É UM CAPÍTULO. QUANDO O CICLO SE FECHA, O QUE RESTA É TRANSFORMAÇÃO."
	});
}
//#endregion
export { Manifesto as component };
