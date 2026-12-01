import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Ouroboros } from "@/components/Ouroboros";
import { Magnetic, SplitReveal } from "@/components/motion/primitives";
import { EASE_CURTAIN, EASE_EDITORIAL, useMediaQuery, useMounted } from "@/components/motion/hooks";
import { useScrollLock } from "@/components/motion/lenis";
import { SizeGuideModal } from "@/components/site/SizeGuideModal";
import { currentProducts, getProduct, type Product } from "@/data/products";
import { getWhatsAppAcquireUrl } from "@/lib/whatsapp";

type ProductsSearch = {
  /** id da peça aberta no painel — link direto/compartilhável para cada produto */
  peca?: string;
};

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => {
    const peca = search["peca"];
    return typeof peca === "string" ? { peca } : {};
  },
  head: () => ({
    meta: [
      { title: "Loja — SUBVERSE" },
      {
        name: "description",
        content:
          "Peças essenciais e catálogo da SubVerse: camisetas pesadas 240g e suedine premium.",
      },
      { property: "og:title", content: "Loja — SUBVERSE" },
      {
        property: "og:description",
        content: "Camisetas oversized de linha contínua em suedine e algodão pesado.",
      },
    ],
  }),
  component: ProductsPage,
});

const FABRICS = ["TODOS", "ALGODÃO", "SUEDINE"] as const;
type Fabric = (typeof FABRICS)[number];

function matchesFabric(p: Product, f: Fabric) {
  if (f === "TODOS") return true;
  return p.fabric.toLowerCase().includes(f === "ALGODÃO" ? "algodão" : "suedine");
}

function ProductsPage() {
  const { peca } = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });
  const selectedProduct: Product | null = (peca && getProduct(peca)) || null;
  const setSelectedProduct = (product: Product | null) => {
    void navigate({
      search: product ? { peca: product.id } : {},
      replace: !product,
      resetScroll: false,
    });
  };
  const [activeFilter, setActiveFilter] = useState<Fabric>("TODOS");
  // O painel só existe no navegador (posição inicial depende da largura da tela)
  const mounted = useMounted();
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const filteredProducts = currentProducts.filter((p) => matchesFabric(p, activeFilter));

  return (
    <div className="concrete-surface pt-24 md:pt-28">
      {/* HEADER */}
      <section className="px-5 md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-8">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="tech font-mono text-xs text-muted-foreground"
            >
              LOJA SUBVERSE — PEÇAS DISPONÍVEIS
            </motion.span>
            <SplitReveal
              as="h1"
              text="Loja"
              by="char"
              trigger="mount"
              delay={0.1}
              stagger={0.06}
              className="mt-3 block font-display text-7xl uppercase leading-[0.85] text-foreground sm:text-8xl md:text-[11rem]"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE_EDITORIAL }}
              className="tech mt-4 max-w-[54ch] font-mono text-xs text-muted-foreground"
            >
              CAMISETAS OVERSIZED EM ALGODÃO 240G E SUEDINE PREMIUM. TOQUE NA PEÇA PARA ESCOLHER O
              TAMANHO E COMPRAR.
            </motion.p>
          </div>

          <div className="text-right font-mono text-xs">
            <p className="tech text-muted-foreground">SÃO PAULO — BRASIL</p>
            <p className="tech mt-0.5 font-bold text-foreground">ENTREGA NACIONAL</p>
          </div>
        </div>

        {/* FILTROS — pílula ativa desliza entre as opções */}
        <LayoutGroup>
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 pt-6 sm:gap-3">
            <span className="tech mr-2 font-mono text-xs text-muted-foreground">TECIDO:</span>
            {FABRICS.map((f) => {
              const active = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`tech relative flex min-h-[44px] cursor-pointer items-center justify-center border px-4 font-mono text-xs transition-colors duration-300 ${
                    active
                      ? "border-foreground font-bold text-background"
                      : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fabric-pill"
                      className="absolute inset-0 bg-foreground"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              );
            })}
            <span className="tech ml-auto font-mono text-xs text-muted-foreground">
              {String(filteredProducts.length).padStart(2, "0")} PEÇAS
            </span>
          </div>
        </LayoutGroup>
      </section>

      {/* GRADE */}
      <section className="mt-8 px-5 pb-20 md:mt-12 md:px-8 md:pb-28">
        <motion.div
          layout
          className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={currentProducts.indexOf(product)}
                order={idx}
                onOpen={() => setSelectedProduct(product)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* PAINEL DA PEÇA */}
      <AnimatePresence>
        {mounted && selectedProduct && (
          <ProductPanel
            key="panel"
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
            sizeGuideOpen={isSizeGuideOpen}
          />
        )}
      </AnimatePresence>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}

/* ─────────────────────────────── CARD ─────────────────────────────── */

function ProductCard({
  product,
  index,
  order,
  onOpen,
}: {
  product: Product;
  index: number;
  order: number;
  onOpen: () => void;
}) {
  const front = product.images[0]?.src;

  return (
    <motion.button
      layout
      type="button"
      onClick={onOpen}
      data-cursor="VER"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, delay: order * 0.08, ease: EASE_EDITORIAL }}
      className="group flex h-full cursor-pointer flex-col text-left"
    >
      <motion.div
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-5% 0px" }}
        transition={{ duration: 1.1, delay: order * 0.08, ease: EASE_CURTAIN }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-950"
      >
        <img
          src={front}
          alt={`${product.name} — ${product.subtitle}`}
          width={800}
          height={1066}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-110 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <span className="tech absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] font-bold text-foreground">
          PEÇA 0{index + 1}
        </span>
        <span className="tech absolute bottom-3 right-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-muted-foreground">
          {product.weight}
        </span>
      </motion.div>

      <div className="flex flex-1 flex-col justify-between pt-3 sm:pt-5">
        <div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
            <h3 className="font-display text-lg uppercase leading-tight tracking-wide text-foreground sm:text-2xl transition-transform duration-500 group-hover:translate-x-1">
              {product.name}
            </h3>
            <span className="font-display text-base font-bold text-foreground sm:text-lg">
              {product.price}
            </span>
          </div>
          <p className="tech mt-1 font-mono text-[0.65rem] text-muted-foreground">
            {product.subtitle}
          </p>
          <p className="tech mt-2 hidden font-mono text-[0.65rem] text-muted-foreground sm:block">
            MATÉRIA: {product.fabric}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3 sm:mt-6 sm:pt-4">
          <span className="tech flex items-center gap-2 font-mono text-xs font-bold text-foreground">
            COMPRAR
            <span className="block h-px w-4 bg-current transition-all duration-500 group-hover:w-10" />
          </span>
          <Ouroboros className="h-4 w-4 text-muted-foreground transition-transform duration-700 group-hover:rotate-180 group-hover:text-foreground" />
        </div>
      </div>
    </motion.button>
  );
}

/* ─────────────────────── PAINEL LATERAL / BOTTOM SHEET ─────────────────────── */

function ProductPanel({
  product,
  onClose,
  onOpenSizeGuide,
  sizeGuideOpen,
}: {
  product: Product;
  onClose: () => void;
  onOpenSizeGuide: () => void;
  sizeGuideOpen: boolean;
}) {
  const isDesktop = useMediaQuery("(min-width: 768px)", { sync: true });
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState<string | null>(
    product.sizes.includes("M") ? "M" : (product.sizes[0] ?? null),
  );

  useScrollLock(true);

  // Trocar de peça (link direto) volta para a 1ª foto e o tamanho padrão
  useEffect(() => {
    setImageIndex(0);
    setSize(product.sizes.includes("M") ? "M" : (product.sizes[0] ?? null));
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !sizeGuideOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, sizeGuideOpen]);

  const whatsappUrl = getWhatsAppAcquireUrl({
    pieceName: product.name,
    pieceCode: product.sku,
    dropName: "LOJA SUBVERSE",
    size: size ?? undefined,
    price: product.price,
  });

  // Sempre anima os dois eixos: o media query só resolve depois de montar,
  // então o painel precisa conseguir voltar de qualquer posição inicial.
  const panelMotion = {
    initial: isDesktop ? { x: "100%", y: "0%" } : { x: "0%", y: "100%" },
    animate: { x: "0%", y: "0%" },
    exit: isDesktop ? { x: "100%", y: "0%" } : { x: "0%", y: "100%" },
  };

  return (
    <motion.div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      {/* Fundo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        onClick={onClose}
        data-cursor="FECHAR"
        className="absolute inset-0 bg-black/80"
      />

      {/* Painel */}
      <motion.div
        {...panelMotion}
        transition={{ duration: 0.8, ease: EASE_CURTAIN }}
        data-lenis-prevent
        className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto border-t border-border/80 bg-neutral-950 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(1040px,92vw)] md:border-l md:border-t-0"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/40 bg-neutral-950/95 px-5 py-3 md:px-8">
          <span className="tech font-mono text-[0.65rem] text-muted-foreground">{product.sku}</span>
          <button
            onClick={onClose}
            className="tech flex min-h-[40px] cursor-pointer items-center border border-border/60 px-3 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          >
            FECHAR ✕
          </button>
        </div>

        <div className="grid gap-8 p-5 md:grid-cols-2 md:p-8">
          {/* Galeria */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_EDITORIAL }}
            className="space-y-3"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-neutral-950">
              <AnimatePresence initial={false}>
                <motion.img
                  key={imageIndex}
                  src={product.images[imageIndex]?.src}
                  alt={`${product.name} — ${product.images[imageIndex]?.label ?? ""}`}
                  initial={{ clipPath: "inset(0% 0% 0% 100%)", scale: 1.08 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE_CURTAIN }}
                  className="absolute inset-0 h-full w-full object-cover grayscale contrast-110"
                />
              </AnimatePresence>
              <span className="tech absolute bottom-3 left-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-foreground">
                {product.images[imageIndex]?.label}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImageIndex(i)}
                  className={`aspect-square cursor-pointer overflow-hidden border p-0.5 transition-all ${
                    imageIndex === i
                      ? "border-foreground opacity-100"
                      : "border-border/40 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-cover grayscale"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Ficha + compra */}
          <motion.div
            initial="hidden"
            animate="shown"
            variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } }}
            className="flex flex-col justify-between"
          >
            <div>
              <motion.p
                variants={item}
                className="tech font-mono text-[0.65rem] text-muted-foreground"
              >
                COR: {product.color}
              </motion.p>
              <motion.h2 variants={item} className="display-lg mt-2 text-foreground">
                {product.name}
              </motion.h2>
              <motion.p
                variants={item}
                className="mt-3 font-display text-4xl font-bold text-foreground"
              >
                {product.price}
              </motion.p>
              <motion.p
                variants={item}
                className="mt-4 text-sm leading-relaxed text-muted-foreground"
              >
                {product.description}
              </motion.p>

              <motion.dl
                variants={item}
                className="mt-6 space-y-2 border-t border-border/40 pt-4 font-mono text-xs"
              >
                {[
                  ["COMPOSIÇÃO", product.fabric],
                  ["GRAMATURA", product.weight],
                  ["CORTE", product.fit],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="tech text-muted-foreground">{k}:</dt>
                    <dd className="tech text-right text-foreground">{v}</dd>
                  </div>
                ))}
              </motion.dl>

              <motion.div variants={item} className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="tech font-mono text-xs text-muted-foreground">
                    ESCOLHA O TAMANHO:
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="tech cursor-pointer font-mono text-xs font-bold text-foreground hover:underline"
                  >
                    TABELA DE MEDIDAS →
                  </button>
                </div>
                <LayoutGroup>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((s) => {
                      const active = size === s;
                      return (
                        <motion.button
                          key={s}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setSize(s)}
                          className={`tech relative flex min-h-[48px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono transition-colors duration-300 ${
                            active
                              ? "border-foreground font-bold text-background"
                              : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="size-pill"
                              className="absolute inset-0 bg-foreground"
                              transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            />
                          )}
                          <span className="relative">{s}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </LayoutGroup>
              </motion.div>
            </div>

            <motion.div variants={item} className="mt-8 border-t border-border/40 pt-6">
              <Magnetic strength={0.12} className="w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="COMPRAR"
                  className="tech group relative flex min-h-[56px] w-full items-center justify-between overflow-hidden border border-foreground bg-foreground px-6 font-bold text-background"
                >
                  <span className="absolute inset-0 origin-right scale-x-0 bg-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100" />
                  <span className="relative text-xs tracking-wider transition-colors duration-500 group-hover:text-foreground sm:text-sm">
                    COMPRAR PELO WHATSAPP {size ? `— TAM. ${size}` : ""}
                  </span>
                  <span className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-foreground">
                    →
                  </span>
                </a>
              </Magnetic>
              <p className="tech mt-3 text-center font-mono text-[0.6rem] text-muted-foreground">
                VOCÊ FINALIZA A COMPRA NO WHATSAPP — ENVIO PARA TODO O BRASIL
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const item = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_EDITORIAL } },
};
