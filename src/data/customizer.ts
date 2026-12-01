// MONTE SUA PEÇA — dados do configurador 3D (protótipo).
// Preços, locais e estampas são PROVISÓRIOS até a produção confirmar
// técnica (DTF/silk), áreas máximas e valores reais.

import ouroborosArt from "@/assets/ouroboros.webp";
import logoArt from "@/assets/logo.webp";

export type TeeColor = {
  id: string;
  name: string;
  hex: string;
  /** Cor de estampa sugerida sobre essa malha. */
  ink: "white" | "black";
};

export const TEE_COLORS: TeeColor[] = [
  { id: "preto", name: "Preto", hex: "#141414", ink: "white" },
  { id: "branco", name: "Branco", hex: "#ecebe7", ink: "black" },
  { id: "bege", name: "Bege", hex: "#cdbb9b", ink: "black" },
  { id: "cinza", name: "Cinza", hex: "#7d7d7b", ink: "white" },
];

export type PlacementId = "peito" | "frente" | "costas" | "nuca" | "manga";

export type Placement = {
  id: PlacementId;
  name: string;
  /** Lado da peça (define para onde a câmera gira). */
  side: "front" | "back" | "sleeve";
  /** Centro da estampa no modelo (unidades da cena). */
  position: [number, number];
  /** Tamanho base (largura) da estampa. */
  size: number;
  /** Rotação no plano (graus) — ex.: manga inclinada. */
  angle?: number;
  price: number;
};

// Posições no espaço do modelo normalizado (altura 2.05, centro na origem).
export const PLACEMENTS: Placement[] = [
  { id: "peito", name: "Peito", side: "front", position: [0.33, 0.6], size: 0.19, price: 15 },
  {
    id: "frente",
    name: "Frente centro",
    side: "front",
    position: [0, 0.04],
    size: 0.66,
    price: 30,
  },
  { id: "costas", name: "Costas", side: "back", position: [0, 0.1], size: 0.85, price: 35 },
  { id: "nuca", name: "Nuca", side: "back", position: [0, 0.78], size: 0.15, price: 10 },
  {
    id: "manga",
    name: "Manga",
    side: "sleeve",
    position: [0.77, 0.73],
    size: 0.14,
    angle: -20,
    price: 12,
  },
];

export type PrintArt = {
  id: string;
  name: string;
  /** URL da imagem, ou "wordmark" para o letreiro gerado em canvas. */
  src: string | "wordmark";
  /** Proporção altura/largura da arte. */
  aspect: number;
};

// Estampas provisórias — serão trocadas pelas estampas autorais da marca.
export const PRINTS: PrintArt[] = [
  { id: "ouroboros", name: "Ouroboros", src: ouroborosArt, aspect: 1131 / 1200 },
  { id: "logo", name: "Logo SV", src: logoArt, aspect: 292 / 320 },
  { id: "wordmark", name: "SUBVERSE", src: "wordmark", aspect: 0.28 },
];

export const BASE_PRICE = 129.9;
export const SIZES = ["P", "M", "G", "GG"] as const;

export type PrintConfig = { printId: string; scale: number };
export type TeeConfig = {
  colorId: string;
  ink: "white" | "black";
  size: (typeof SIZES)[number];
  prints: Partial<Record<PlacementId, PrintConfig>>;
};

export function priceOf(config: TeeConfig) {
  return BASE_PRICE + PLACEMENTS.reduce((sum, p) => sum + (config.prints[p.id] ? p.price : 0), 0);
}

export function formatBRL(value: number) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}
