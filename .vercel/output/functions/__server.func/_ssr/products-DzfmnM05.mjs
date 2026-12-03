import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { d as LayoutGroup, f as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as useMediaQuery, E as useScrollLock, b as SplitReveal, f as EASE_CURTAIN, g as Ouroboros, h as Magnetic, p as EASE_EDITORIAL, r as Route$2, w as useMounted } from "./router-7jT4gl7D.mjs";
import { r as getWhatsAppAcquireUrl, t as SizeGuideModal } from "./whatsapp-CK8D_tQW.mjs";
import { c as getProduct, s as currentProducts } from "./products-DC7yEvt9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-DzfmnM05.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FABRICS = [
	"TODOS",
	"ALGODÃO",
	"SUEDINE"
];
function matchesFabric(p, f) {
	if (f === "TODOS") return true;
	return p.fabric.toLowerCase().includes(f === "ALGODÃO" ? "algodão" : "suedine");
}
function ProductsPage() {
	const { peca } = Route$2.useSearch();
	const navigate = useNavigate({ from: "/products" });
	const selectedProduct = peca && getProduct(peca) || null;
	const setSelectedProduct = (product) => {
		navigate({
			search: product ? { peca: product.id } : {},
			replace: !product,
			resetScroll: false
		});
	};
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("TODOS");
	const mounted = useMounted();
	const [isSizeGuideOpen, setIsSizeGuideOpen] = (0, import_react.useState)(false);
	const filteredProducts = currentProducts.filter((p) => matchesFabric(p, activeFilter));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "concrete-surface pt-24 md:pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-5 md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							initial: { opacity: 0 },
							animate: { opacity: 1 },
							transition: {
								duration: .6,
								delay: .1
							},
							className: "tech font-mono text-xs text-muted-foreground",
							children: "LOJA SUBVERSE — PEÇAS DISPONÍVEIS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitReveal, {
							as: "h1",
							text: "Loja",
							by: "char",
							trigger: "mount",
							delay: .1,
							stagger: .06,
							className: "mt-3 block font-display text-7xl uppercase leading-[0.85] text-foreground sm:text-8xl md:text-[11rem]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .8,
								delay: .45,
								ease: EASE_EDITORIAL
							},
							className: "tech mt-4 max-w-[54ch] font-mono text-xs text-muted-foreground",
							children: "CAMISETAS OVERSIZED EM ALGODÃO 240G E SUEDINE PREMIUM. TOQUE NA PEÇA PARA ESCOLHER O TAMANHO E COMPRAR."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right font-mono text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground",
							children: "SÃO PAULO — BRASIL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech mt-0.5 font-bold text-foreground",
							children: "ENTREGA NACIONAL"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 pt-6 sm:gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech mr-2 font-mono text-xs text-muted-foreground",
							children: "TECIDO:"
						}),
						FABRICS.map((f) => {
							const active = activeFilter === f;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveFilter(f),
								className: `tech relative flex min-h-[44px] cursor-pointer items-center justify-center border px-4 font-mono text-xs transition-colors duration-300 ${active ? "border-foreground font-bold text-background" : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
								children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "fabric-pill",
									className: "absolute inset-0 bg-foreground",
									transition: {
										type: "spring",
										stiffness: 420,
										damping: 36
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative",
									children: f
								})]
							}, f);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tech ml-auto font-mono text-xs text-muted-foreground",
							children: [String(filteredProducts.length).padStart(2, "0"), " PEÇAS"]
						})
					]
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-8 px-5 pb-20 md:mt-12 md:px-8 md:pb-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					layout: true,
					className: "mx-auto grid max-w-[1600px] grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "popLayout",
						children: filteredProducts.map((product, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, {
							product,
							index: currentProducts.indexOf(product),
							order: idx,
							onOpen: () => setSelectedProduct(product)
						}, product.id))
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: mounted && selectedProduct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductPanel, {
				product: selectedProduct,
				onClose: () => setSelectedProduct(null),
				onOpenSizeGuide: () => setIsSizeGuideOpen(true),
				sizeGuideOpen: isSizeGuideOpen
			}, "panel") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeGuideModal, {
				isOpen: isSizeGuideOpen,
				onClose: () => setIsSizeGuideOpen(false)
			})
		]
	});
}
function ProductCard({ product, index, order, onOpen }) {
	const front = product.images[0]?.src;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
		layout: true,
		type: "button",
		onClick: onOpen,
		"data-cursor": "VER",
		initial: {
			opacity: 0,
			y: 40
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			scale: .94,
			transition: { duration: .25 }
		},
		viewport: {
			once: true,
			margin: "-5% 0px"
		},
		transition: {
			duration: .9,
			delay: order * .08,
			ease: EASE_EDITORIAL
		},
		className: "group flex h-full cursor-pointer flex-col text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: { clipPath: "inset(100% 0% 0% 0%)" },
			whileInView: { clipPath: "inset(0% 0% 0% 0%)" },
			viewport: {
				once: true,
				margin: "-5% 0px"
			},
			transition: {
				duration: 1.1,
				delay: order * .08,
				ease: EASE_CURTAIN
			},
			className: "relative aspect-[3/4] w-full overflow-hidden bg-neutral-950",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: front,
					alt: `${product.name} — ${product.subtitle}`,
					width: 800,
					height: 1066,
					loading: "lazy",
					decoding: "async",
					className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tech absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] font-bold text-foreground",
					children: ["PEÇA 0", index + 1]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech absolute bottom-3 right-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-muted-foreground",
					children: product.weight
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col justify-between pt-3 sm:pt-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg uppercase leading-tight tracking-wide text-foreground sm:text-2xl transition-transform duration-500 group-hover:translate-x-1",
						children: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-base font-bold text-foreground sm:text-lg",
						children: product.price
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "tech mt-1 font-mono text-[0.65rem] text-muted-foreground",
					children: product.subtitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tech mt-2 hidden font-mono text-[0.65rem] text-muted-foreground sm:block",
					children: ["MATÉRIA: ", product.fabric]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between border-t border-border/40 pt-3 sm:mt-6 sm:pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tech flex items-center gap-2 font-mono text-xs font-bold text-foreground",
					children: ["COMPRAR", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-4 bg-current transition-all duration-500 group-hover:w-10" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, { className: "h-4 w-4 text-muted-foreground transition-transform duration-700 group-hover:rotate-180 group-hover:text-foreground" })]
			})]
		})]
	});
}
function ProductPanel({ product, onClose, onOpenSizeGuide, sizeGuideOpen }) {
	const isDesktop = useMediaQuery("(min-width: 768px)", { sync: true });
	const [imageIndex, setImageIndex] = (0, import_react.useState)(0);
	const [size, setSize] = (0, import_react.useState)(product.sizes.includes("M") ? "M" : product.sizes[0] ?? null);
	useScrollLock(true);
	(0, import_react.useEffect)(() => {
		setImageIndex(0);
		setSize(product.sizes.includes("M") ? "M" : product.sizes[0] ?? null);
	}, [product]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.key === "Escape" && !sizeGuideOpen) onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [onClose, sizeGuideOpen]);
	const whatsappUrl = getWhatsAppAcquireUrl({
		pieceName: product.name,
		pieceCode: product.sku,
		dropName: "LOJA SUBVERSE",
		size: size ?? void 0,
		price: product.price
	});
	const panelMotion = {
		initial: isDesktop ? {
			x: "100%",
			y: "0%"
		} : {
			x: "0%",
			y: "100%"
		},
		animate: {
			x: "0%",
			y: "0%"
		},
		exit: isDesktop ? {
			x: "100%",
			y: "0%"
		} : {
			x: "0%",
			y: "100%"
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		className: "fixed inset-0 z-50",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": product.name,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: .5 },
			onClick: onClose,
			"data-cursor": "FECHAR",
			className: "absolute inset-0 bg-black/80"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			...panelMotion,
			transition: {
				duration: .8,
				ease: EASE_CURTAIN
			},
			"data-lenis-prevent": true,
			className: "absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto border-t border-border/80 bg-neutral-950 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(1040px,92vw)] md:border-l md:border-t-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-10 flex items-center justify-between border-b border-border/40 bg-neutral-950/95 px-5 py-3 md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tech font-mono text-[0.65rem] text-muted-foreground",
					children: product.sku
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "tech flex min-h-[40px] cursor-pointer items-center border border-border/60 px-3 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground",
					children: "FECHAR ✕"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 p-5 md:grid-cols-2 md:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .9,
						delay: .25,
						ease: EASE_EDITORIAL
					},
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/5] overflow-hidden bg-neutral-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							initial: false,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
								src: product.images[imageIndex]?.src,
								alt: `${product.name} — ${product.images[imageIndex]?.label ?? ""}`,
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
									duration: .8,
									ease: EASE_CURTAIN
								},
								className: "absolute inset-0 h-full w-full object-cover"
							}, imageIndex)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech absolute bottom-3 left-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-foreground",
							children: product.images[imageIndex]?.label
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: product.images.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setImageIndex(i),
							className: `aspect-square cursor-pointer overflow-hidden border p-0.5 transition-all ${imageIndex === i ? "border-foreground opacity-100" : "border-border/40 opacity-50 hover:opacity-100"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: img.src,
								alt: img.label,
								className: "h-full w-full object-cover"
							})
						}, i))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: "hidden",
					animate: "shown",
					variants: { shown: { transition: {
						staggerChildren: .07,
						delayChildren: .35
					} } },
					className: "flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
							variants: item,
							className: "tech font-mono text-[0.65rem] text-muted-foreground",
							children: ["COR: ", product.color]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h2, {
							variants: item,
							className: "display-lg mt-2 text-foreground",
							children: product.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							variants: item,
							className: "mt-3 font-display text-4xl font-bold text-foreground",
							children: product.price
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							variants: item,
							className: "mt-4 text-sm leading-relaxed text-muted-foreground",
							children: product.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.dl, {
							variants: item,
							className: "mt-6 space-y-2 border-t border-border/40 pt-4 font-mono text-xs",
							children: [
								["COMPOSIÇÃO", product.fabric],
								["GRAMATURA", product.weight],
								["CORTE", product.fit]
							].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
									className: "tech text-muted-foreground",
									children: [k, ":"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tech text-right text-foreground",
									children: v
								})]
							}, k))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							variants: item,
							className: "mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tech font-mono text-xs text-muted-foreground",
									children: "ESCOLHA O TAMANHO:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onOpenSizeGuide,
									className: "tech cursor-pointer font-mono text-xs font-bold text-foreground hover:underline",
									children: "TABELA DE MEDIDAS →"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: product.sizes.map((s) => {
									const active = size === s;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
										whileTap: { scale: .94 },
										onClick: () => setSize(s),
										className: `tech relative flex min-h-[48px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono transition-colors duration-300 ${active ? "border-foreground font-bold text-background" : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"}`,
										children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
											layoutId: "size-pill",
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
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						variants: item,
						className: "mt-8 border-t border-border/40 pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
							strength: .12,
							className: "w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: whatsappUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								"data-cursor": "COMPRAR",
								className: "tech group relative flex min-h-[56px] w-full items-center justify-between overflow-hidden border border-foreground bg-foreground px-6 font-bold text-background",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 origin-right scale-x-0 bg-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative text-xs tracking-wider transition-colors duration-500 group-hover:text-foreground sm:text-sm",
										children: ["COMPRAR PELO WHATSAPP ", size ? `— TAM. ${size}` : ""]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-foreground",
										children: "→"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech mt-3 text-center font-mono text-[0.6rem] text-muted-foreground",
							children: "VOCÊ FINALIZA A COMPRA NO WHATSAPP — ENVIO PARA TODO O BRASIL"
						})]
					})]
				})]
			})]
		})]
	});
}
var item = {
	hidden: {
		opacity: 0,
		y: 18
	},
	shown: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .7,
			ease: EASE_EDITORIAL
		}
	}
};
//#endregion
export { ProductsPage as component };
