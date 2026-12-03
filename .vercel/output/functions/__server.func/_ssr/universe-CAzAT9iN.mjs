import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { o as useTransform } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as useScrollProgress, T as useReducedMotionSafe, b as SplitReveal, g as Ouroboros, h as Magnetic, i as ClipReveal, o as Reveal, x as VelocityMarquee } from "./router-7jT4gl7D.mjs";
import { t as OuroborosInfinity } from "./OuroborosInfinity-BDdVIh7d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/universe-CAzAT9iN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PILLARS = [
	{
		num: "01",
		title: "Subverso",
		tagline: "O LUGAR DOS QUE NÃO SE ENCAIXAM.",
		body: "A SubVerse não nasceu para agradar o consenso. Ela existe como um território para quem se recusa a ser empurrado para formas prontas. Não é sobre ser diferente por vaidade: é sobre encontrar pertencimento genuíno na recusa do padrão imposto.",
		footLabel: "TERRITÓRIO",
		footValue: "SÃO PAULO — BR"
	},
	{
		num: "02",
		title: "Subversão",
		tagline: "QUESTIONAR, ROMPER, TRANSFORMAR.",
		body: "A atitude central. Nada no mundo é imutável. Toda estrutura, regra e estética pré-moldada pode — e deve — ser questionada. A subversão é o ato de rachar o molde para que algo autêntico possa finalmente emergir.",
		footLabel: "MÉTODO",
		footValue: "AÇÃO CONTÍNUA"
	},
	{
		num: "03",
		title: "Ouroboros",
		tagline: "O CICLO ETERNO DE EVOLUÇÃO.",
		body: "A serpente devorando a própria cauda em ciclo infinito. Destruição, reconstrução e evolução permanente. Você nunca atinge um estado estático: você rompe, se transforma e recomeça o ciclo em um nível superior.",
		footLabel: "SÍMBOLO",
		footValue: "CICLO INFINITO",
		infinity: true
	}
];
function Universe() {
	const stackRef = (0, import_react.useRef)(null);
	const stackProgress = useScrollProgress({
		target: stackRef,
		offset: ["start start", "end end"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-24 md:pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "px-5 md:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						y: 8,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs font-mono",
							children: "ARQUIVO EDITORIAL 002"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
						as: "h1",
						text: "The Subverse",
						by: "char",
						trigger: "mount",
						delay: .1,
						className: "display-xl mt-3 text-foreground block"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						y: 8,
						delay: .35,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground max-w-[34ch] text-xs font-mono",
							children: "A ESPINHA DORSAL DA MARCA: SUBVERSO, SUBVERSÃO E OUROBOROS."
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-5 pt-20 md:px-8 md:pt-24 md:pt-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1600px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4 pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs font-mono",
							children: "OS TRÊS PILARES"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs font-mono",
							children: "ROLE ↓"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: stackRef,
					className: "relative mx-auto max-w-[1600px]",
					children: PILLARS.map((pillar, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillarCard, {
						pillar,
						index: i,
						total: PILLARS.length,
						progress: stackProgress
					}, pillar.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 border-y border-border/40 py-6 md:mt-32 md:py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VelocityMarquee, {
					text: "SUBVERSO — SUBVERSÃO — OUROBOROS —",
					baseVelocity: -1.6,
					className: "font-display uppercase text-6xl md:text-9xl text-foreground leading-none"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OuroborosSection, {})
		]
	});
}
function PillarCard({ pillar, index, total, progress }) {
	const reduce = useReducedMotionSafe();
	const isLast = index === total - 1;
	const start = index / total;
	const targetScale = 1 - (total - 1 - index) * .05;
	const scale = useTransform(progress, [start, 1], [1, targetScale]);
	const shade = useTransform(progress, [start, 1], [0, isLast ? 0 : .55 - index * .15]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sticky top-0 flex min-h-[100svh] items-center justify-center py-16 md:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
			style: reduce ? { top: `${index * 22}px` } : {
				scale,
				top: `${index * 22}px`
			},
			className: "group relative w-full origin-top overflow-hidden border border-border/60 bg-neutral-950",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid gap-8 p-6 sm:p-10 md:grid-cols-12 md:p-14 lg:p-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-5 flex md:flex-col justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tech text-muted-foreground text-xs font-mono",
						children: ["PILAR ", pillar.num]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-[6rem] leading-[0.8] text-foreground/10 sm:text-[9rem] md:text-[14rem] lg:text-[18rem]",
						children: pillar.num
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-7 flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-5xl uppercase text-foreground sm:text-7xl lg:text-8xl transition-transform duration-500 group-hover:translate-x-1",
								children: pillar.title
							}), pillar.infinity && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OuroborosInfinity, { className: "mt-3 h-6 w-14 shrink-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech mt-3 text-foreground/90 text-[0.7rem] font-bold font-mono",
							children: pillar.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-[58ch] text-muted-foreground text-sm leading-relaxed sm:text-base lg:text-lg",
							children: pillar.body
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 pt-4 border-t border-border/40 flex justify-between items-center text-xs font-mono",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground",
							children: pillar.footLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-foreground font-bold",
							children: pillar.footValue
						})]
					})]
				})]
			}), !reduce && !isLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": "true",
				style: { opacity: shade },
				className: "pointer-events-none absolute inset-0 bg-black"
			})]
		})
	});
}
function OuroborosSection() {
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotionSafe();
	const scrollYProgress = useScrollProgress({
		target: ref,
		offset: ["start end", "end start"]
	});
	const rotate = useTransform(scrollYProgress, [0, 1], [-120, 120]);
	const scale = useTransform(scrollYProgress, [
		0,
		.5,
		1
	], [
		.7,
		1.05,
		.85
	]);
	const labelY = useTransform(scrollYProgress, [0, 1], [40, -40]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref,
		className: "px-5 py-16 md:px-8 md:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1600px] items-center gap-10 md:grid-cols-2 md:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex aspect-square items-center justify-center overflow-hidden bg-neutral-950 p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: reduce ? {} : {
							rotate,
							scale
						},
						className: "h-64 w-64 md:h-[26rem] md:w-[26rem]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "h-full w-full text-foreground/90" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						style: reduce ? {} : { y: labelY },
						className: "absolute top-4 left-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech bg-background/90 px-2.5 py-1 text-[0.65rem] text-foreground font-mono font-bold",
							children: "SÍMBOLO CENTRAL"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tech absolute bottom-4 right-4 text-muted-foreground text-xs font-mono",
						children: "CICLO ETERNO"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipReveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs tracking-widest uppercase block font-mono",
							children: "CÓDIGO VISUAL"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
							as: "h2",
							text: "Você reconhece os seus.",
							className: "display-lg text-foreground block"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							y: 14,
							delay: .15,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "leading-relaxed text-muted-foreground",
								children: "O Ouroboros da SubVerse é desenhado como uma marcação de rua: anel imperfeito, traço de tinta pesada e a mandíbula que encontra a cauda no topo. Ele aparece na etiqueta, na serigrafia, no arquivo digital e na rua."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							y: 14,
							delay: .25,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "leading-relaxed text-muted-foreground",
								children: "Quando alguém encontra o símbolo sem nenhum logotipo por perto, a mensagem já foi transmitida."
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					y: 10,
					delay: .3,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-6 border-t border-border/40 flex flex-wrap gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
							strength: .15,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/drops/$slug",
								params: { slug: "001" },
								"data-cursor": "ENTRAR",
								className: "tech flex min-h-[48px] items-center border border-foreground bg-foreground px-6 py-4 text-background transition-all hover:bg-background hover:text-foreground font-bold duration-300 text-xs font-mono",
								children: "VER COMO O SÍMBOLO GANHA FORMA NO DROP 001 →"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							"data-cursor": "LOJA",
							className: "tech flex min-h-[48px] items-center border border-border/60 px-6 py-4 text-muted-foreground hover:border-foreground hover:text-foreground transition-colors text-xs font-mono",
							children: "CONHECER OS PRODUTOS →"
						})]
					})
				})]
			})]
		})
	});
}
//#endregion
export { Universe as component };
