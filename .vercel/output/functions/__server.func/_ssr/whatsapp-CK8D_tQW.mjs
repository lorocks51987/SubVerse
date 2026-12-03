import { i as __toESM } from "../_runtime.mjs";
import { C as require_react, S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { f as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { E as useScrollLock, g as Ouroboros } from "./router-7jT4gl7D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/whatsapp-CK8D_tQW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SizeGuideModal({ isOpen, onClose }) {
	useScrollLock(isOpen);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				e.stopImmediatePropagation();
				onClose();
			}
		};
		window.addEventListener("keydown", onKeyDown, { capture: true });
		return () => window.removeEventListener("keydown", onKeyDown, { capture: true });
	}, [isOpen, onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				scale: .96,
				opacity: 0,
				y: 8
			},
			animate: {
				scale: 1,
				opacity: 1,
				y: 0
			},
			exit: {
				scale: .96,
				opacity: 0,
				y: 8
			},
			transition: {
				duration: .25,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			"data-lenis-prevent": true,
			className: "relative w-full max-w-2xl max-h-[92vh] overflow-y-auto border border-border/80 bg-neutral-950 p-6 sm:p-8 md:p-10 shadow-2xl text-foreground",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between border-b border-border/60 pb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tech text-muted-foreground text-xs font-mono block",
							children: "ESPECIFICAÇÃO DE CORTE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl sm:text-3xl uppercase mt-1 text-foreground",
							children: "Tabela de Medidas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tech text-muted-foreground text-xs font-mono mt-1",
							children: "CAMISETAS OVERSIZED — MEDIDAS EM CENTÍMETROS"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "tech text-muted-foreground hover:text-foreground text-xs font-bold border border-border/60 hover:border-foreground px-3 py-1.5 transition-colors cursor-pointer",
						children: "FECHAR ✕"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-center font-mono text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 text-muted-foreground text-[0.65rem]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3 pr-3 text-left font-bold",
										children: "TAMANHO"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3 px-3 font-bold",
										children: "COMPRIMENTO"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3 px-3 font-bold",
										children: "LARGURA"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3 pl-3 font-bold",
										children: "MANGA"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-border/30",
								children: [
									{
										size: "P",
										length: 70,
										width: 50,
										sleeve: 21
									},
									{
										size: "M",
										length: 72,
										width: 55,
										sleeve: 22
									},
									{
										size: "G",
										length: 75,
										width: 57,
										sleeve: 23
									},
									{
										size: "GG",
										length: 79,
										width: 61,
										sleeve: 24
									}
								].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-neutral-900/60 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 pr-3 text-left font-bold text-foreground text-base",
											children: row.size
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-3 text-neutral-300",
											children: row.length
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-3 text-neutral-300",
											children: row.width
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 pl-3 text-neutral-300",
											children: row.sleeve
										})
									]
								}, row.size))
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeeMeasureDiagram, { className: "mx-auto h-36 w-36 sm:h-40 sm:w-40 text-foreground" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 pt-5 border-t border-border/40 flex items-center justify-between gap-4 text-muted-foreground text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-mono space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "As medidas podem variar até 1–2 cm." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Medidas feitas com a peça em superfície plana." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground/80",
								children: "Na dúvida, escolha seu tamanho usual — o caimento já é oversized."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ouroboros, {
						variant: "forming",
						className: "h-6 w-6 shrink-0 text-foreground/40 hidden sm:block"
					})]
				})
			]
		})
	}) });
}
/** Diagrama simples da camiseta indicando onde cada medida é tirada. */
function TeeMeasureDiagram({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 120 120",
		className,
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M42 12 Q60 22 78 12 L104 24 L114 46 L96 52 L94 108 L26 108 L24 52 L6 46 L16 24 Z",
				stroke: "currentColor",
				strokeOpacity: "0.5",
				strokeWidth: "1.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "36",
				y1: "17",
				x2: "36",
				y2: "106",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M33 21 L36 16 L39 21 M33 102 L36 107 L39 102",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "40",
				y: "84",
				fill: "currentColor",
				fontSize: "6",
				fontFamily: "monospace",
				children: "COMPR."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "25",
				y1: "58",
				x2: "95",
				y2: "58",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M29 55 L24 58 L29 61 M91 55 L96 58 L91 61",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "62",
				y: "54",
				fill: "currentColor",
				fontSize: "6",
				fontFamily: "monospace",
				children: "LARG."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "80",
				y1: "9",
				x2: "114",
				y2: "24",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "88",
				y: "8",
				fill: "currentColor",
				fontSize: "6",
				fontFamily: "monospace",
				children: "MANGA"
			})
		]
	});
}
/**
* SUBVERSE — Configuração e utilitários de contato & canais oficiais
* Centraliza WhatsApp, Instagram e futura Loja para permitir trocas de canal sem reestruturar a UI.
*/
var SUBVERSE_WHATSAPP_NUMBER = "5514997507665";
var SUBVERSE_INSTAGRAM_URL = "https://instagram.com/subverse.cc";
/**
* Gera a URL oficial de aquisição/contato baseada no canal desejado (padrão: WhatsApp)
*/
function getWhatsAppAcquireUrl({ pieceName, pieceCode, size, dropName = "DROP 001 — MOLDADOS", price, channel = "whatsapp" }) {
	if (channel === "instagram") return SUBVERSE_INSTAGRAM_URL;
	const formattedPrice = typeof price === "number" ? `R$ ${price.toFixed(2).replace(".", ",")}` : price;
	const lines = [
		`Olá, SubVerse! Quero comprar esta peça:`,
		`• Coleção: ${dropName}`,
		`• Peça: ${pieceName}${pieceCode ? ` (${pieceCode})` : ""}`,
		formattedPrice ? `• Valor: ${formattedPrice}` : "",
		size ? `• Tamanho: ${size}` : ""
	].filter(Boolean);
	return `https://wa.me/${SUBVERSE_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
/** Monta o link do WhatsApp (com ou sem número oficial configurado). */
function buildWhatsAppUrl(text) {
	return `https://wa.me/${SUBVERSE_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
/** Link para pedir aviso de lançamento de uma peça ainda não disponível. */
function getWhatsAppNotifyUrl({ pieceName, dropName = "DROP 001 — MOLDADOS" }) {
	return buildWhatsAppUrl([
		`Olá, SubVerse! Quero ser avisado(a) no lançamento:`,
		`• Coleção: ${dropName}`,
		`• Peça: ${pieceName}`
	].join("\n"));
}
//#endregion
export { getWhatsAppNotifyUrl as i, buildWhatsAppUrl as n, getWhatsAppAcquireUrl as r, SizeGuideModal as t };
