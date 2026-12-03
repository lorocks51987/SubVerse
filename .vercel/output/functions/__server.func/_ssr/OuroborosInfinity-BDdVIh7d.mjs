import { S as require_jsx_runtime } from "../_libs/@react-three/drei+[...].mjs";
import { S as cn } from "./router-7jT4gl7D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OuroborosInfinity-BDdVIh7d.js
var import_jsx_runtime = require_jsx_runtime();
var ouroboros_infinity_default = "/assets/ouroboros-infinity-DEsok3pa.webp";
/**
* Ouroboros Infinito: A serpente entrelaçada no formato do símbolo do infinito (∞).
* Representa o ciclo eterno sem fim da SubVerse.
* Estático, sem rotação.
*/
function OuroborosInfinity({ className, alt = "Ouroboros Infinito — SubVerse" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative inline-flex items-center justify-center select-none shrink-0", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: ouroboros_infinity_default,
			alt,
			width: 600,
			height: 300,
			className: "h-full w-full object-contain contrast-110 brightness-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.06)]"
		})
	});
}
//#endregion
export { OuroborosInfinity as t };
