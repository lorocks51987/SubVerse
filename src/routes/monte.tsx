import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { Ouroboros } from "@/components/Ouroboros";
import { EASE_EDITORIAL, useMounted } from "@/components/motion/hooks";
import { Magnetic } from "@/components/motion/primitives";
import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { SizeGuideModal } from "@/components/site/SizeGuideModal";
import {
  BASE_PRICE,
  PLACEMENTS,
  PRINTS,
  SIZES,
  TEE_COLORS,
  formatBRL,
  priceOf,
  type Placement,
  type PlacementId,
  type TeeConfig,
} from "@/data/customizer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// three.js só é baixado quando alguém abre esta página
const TeeScene = lazy(() => import("@/components/customizer/TeeScene"));

export const Route = createFileRoute("/monte")({
  head: () => ({
    meta: [
      { title: "Monte sua peça — SUBVERSE" },
      {
        name: "description",
        content:
          "Escolha a cor da camiseta, os locais e as estampas da SubVerse e veja a peça em 3D antes de pedir.",
      },
      { property: "og:title", content: "Monte sua peça — SUBVERSE" },
    ],
  }),
  component: MontePage,
});

const INITIAL: TeeConfig = {
  colorId: "preto",
  ink: "white",
  size: "M",
  prints: { frente: { printId: "ouroboros", scale: 1 } },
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
  const [config, setConfig] = useState<TeeConfig>(INITIAL);
  const [focus, setFocus] = useState<{ side: Placement["side"]; nonce: number } | null>(null);
  const [openPlacement, setOpenPlacement] = useState<PlacementId | null>("frente");
  const [sizeGuide, setSizeGuide] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const total = priceOf(config);
  const color = TEE_COLORS.find((c) => c.id === config.colorId)!;
  const activePlacements = PLACEMENTS.filter((p) => config.prints[p.id]);

  const look = (side: Placement["side"]) => setFocus({ side, nonce: Date.now() });

  const togglePlacement = (p: Placement) => {
    const enabled = !!config.prints[p.id];
    setConfig((c) => {
      const prints = { ...c.prints };
      if (prints[p.id]) delete prints[p.id];
      else
        prints[p.id] = {
          printId: p.id === "nuca" || p.id === "manga" ? "logo" : "ouroboros",
          scale: 1,
        };
      return { ...c, prints };
    });
    if (enabled) {
      if (openPlacement === p.id) setOpenPlacement(null);
    } else {
      setOpenPlacement(p.id);
    }
    look(p.side);
  };

  const setPrint = (id: PlacementId, printId: string) =>
    setConfig((c) => ({ ...c, prints: { ...c.prints, [id]: { ...c.prints[id]!, printId } } }));
  const setScale = (id: PlacementId, scale: number) =>
    setConfig((c) => ({ ...c, prints: { ...c.prints, [id]: { ...c.prints[id]!, scale } } }));

  const downloadImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `subverse-minha-peca-${config.colorId}.png`;
    a.click();
  }, [config.colorId]);

  const whatsappUrl = buildWhatsAppUrl(
    [
      "Olá, SubVerse! Montei minha peça no site:",
      `• Cor da camiseta: ${color.name}`,
      `• Tamanho: ${config.size}`,
      `• Cor da estampa: ${config.ink === "white" ? "Branca" : "Preta"}`,
      ...activePlacements.map((p) => {
        const pr = config.prints[p.id]!;
        const art = PRINTS.find((a) => a.id === pr.printId)!;
        return `• ${p.name}: ${art.name} (${Math.round(pr.scale * 100)}%)`;
      }),
      `• Valor estimado: ${formatBRL(total)}`,
      "",
      "Vou mandar a imagem da peça aqui na conversa.",
    ].join("\n"),
  );

  return (
    <div className="concrete-surface pt-16">
      <div className="lg:grid lg:h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_440px]">
        {/* ── PALCO 3D ─────────────────────────────────────────────────── */}
        <div className="sticky top-16 z-10 h-[46svh] border-b border-border/40 bg-[radial-gradient(ellipse_at_center,#262626_0%,#0b0b0b_70%)] lg:relative lg:top-0 lg:h-full lg:border-b-0">
          {mounted && hasWebGL() ? (
            <Suspense fallback={<SceneLoading />}>
              <TeeScene
                config={config}
                focus={focus}
                autoRotate={!reduce}
                onCanvas={(c) => (canvasRef.current = c)}
              />
            </Suspense>
          ) : mounted ? (
            <div className="flex h-full items-center justify-center px-8 text-center font-mono text-xs text-muted-foreground">
              SEU NAVEGADOR NÃO SUPORTA 3D. ESCOLHA AS OPÇÕES AO LADO E PEÇA PELO WHATSAPP.
            </div>
          ) : (
            <SceneLoading />
          )}

          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between md:inset-x-6 md:top-6">
            <div>
              <span className="tech font-mono text-[0.65rem] text-muted-foreground">PROTÓTIPO</span>
              <h1 className="display-lg mt-1 text-2xl text-foreground md:text-4xl">
                Monte sua peça
              </h1>
            </div>
            <span className="tech hidden font-mono text-[0.65rem] text-muted-foreground sm:block">
              ARRASTE PARA GIRAR
            </span>
          </div>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 md:bottom-6">
            {(
              [
                ["front", "FRENTE"],
                ["back", "COSTAS"],
                ["sleeve", "MANGA"],
              ] as const
            ).map(([side, label]) => (
              <button
                key={side}
                type="button"
                onClick={() => look(side)}
                className="tech flex min-h-[36px] cursor-pointer items-center border border-border/60 bg-background/80 px-3 font-mono text-[0.65rem] text-foreground transition-colors hover:border-foreground"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── PAINEL DE ESCOLHAS ───────────────────────────────────────── */}
        <aside
          data-lenis-prevent
          className="flex flex-col border-border/40 lg:overflow-y-auto lg:border-l"
        >
          <div className="flex-1 space-y-8 px-5 py-6 md:px-6">
            {/* 01 — cor da peça */}
            <Step index="01" title="Cor da camiseta" value={color.name}>
              <div className="flex gap-3">
                {TEE_COLORS.map((c) => {
                  const active = c.id === config.colorId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={c.name}
                      onClick={() => setConfig((cfg) => ({ ...cfg, colorId: c.id, ink: c.ink }))}
                      className={`h-11 w-11 cursor-pointer border transition-all ${
                        active
                          ? "scale-110 border-foreground ring-2 ring-foreground ring-offset-2 ring-offset-background"
                          : "border-border hover:border-foreground"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </Step>

            {/* 02 — cor da estampa */}
            <Step
              index="02"
              title="Cor da estampa"
              value={config.ink === "white" ? "Branca" : "Preta"}
            >
              <LayoutGroup id="ink">
                <div className="flex gap-2">
                  {(
                    [
                      ["white", "BRANCA"],
                      ["black", "PRETA"],
                    ] as const
                  ).map(([ink, label]) => (
                    <Pill
                      key={ink}
                      active={config.ink === ink}
                      layoutId="ink-pill"
                      onClick={() => setConfig((c) => ({ ...c, ink }))}
                    >
                      {label}
                    </Pill>
                  ))}
                </div>
              </LayoutGroup>
            </Step>

            {/* 03 — locais e estampas */}
            <Step index="03" title="Onde estampar" value={`${activePlacements.length} local(is)`}>
              <div className="divide-y divide-border/40 border-y border-border/40">
                {PLACEMENTS.map((p) => {
                  const print = config.prints[p.id];
                  const open = openPlacement === p.id && !!print;
                  return (
                    <div key={p.id}>
                      <div className="flex items-center gap-3 py-3">
                        <button
                          type="button"
                          onClick={() => togglePlacement(p)}
                          aria-pressed={!!print}
                          className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center border text-xs transition-colors ${
                            print
                              ? "border-foreground bg-foreground text-background"
                              : "border-border text-transparent hover:border-foreground"
                          }`}
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!print) togglePlacement(p);
                            else {
                              setOpenPlacement(open ? null : p.id);
                              look(p.side);
                            }
                          }}
                          className="flex flex-1 cursor-pointer items-center justify-between text-left"
                        >
                          <span className="font-display text-lg uppercase tracking-wide text-foreground">
                            {p.name}
                          </span>
                          <span className="tech font-mono text-[0.65rem] text-muted-foreground">
                            + {formatBRL(p.price)}
                          </span>
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {open && print && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-4 pb-4 pl-9">
                              <div className="grid grid-cols-3 gap-2">
                                {PRINTS.map((art) => {
                                  const active = art.id === print.printId;
                                  return (
                                    <button
                                      key={art.id}
                                      type="button"
                                      onClick={() => setPrint(p.id, art.id)}
                                      className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 border p-2 transition-colors ${
                                        active
                                          ? "border-foreground bg-neutral-900"
                                          : "border-border/60 hover:border-foreground"
                                      }`}
                                    >
                                      {art.src === "wordmark" ? (
                                        <span className="font-display text-base leading-none text-foreground">
                                          SUBVERSE
                                        </span>
                                      ) : (
                                        <img
                                          src={art.src}
                                          alt=""
                                          loading="lazy"
                                          decoding="async"
                                          className="h-3/5 w-3/5 object-contain"
                                        />
                                      )}
                                      <span className="tech font-mono text-[0.65rem] text-muted-foreground">
                                        {art.name}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                              <label className="block">
                                <span className="tech flex justify-between font-mono text-[0.65rem] text-muted-foreground">
                                  TAMANHO DA ESTAMPA
                                  <span className="text-foreground">
                                    {Math.round(print.scale * 100)}%
                                  </span>
                                </span>
                                <input
                                  type="range"
                                  min={0.6}
                                  max={1.3}
                                  step={0.05}
                                  value={print.scale}
                                  onChange={(e) => setScale(p.id, Number(e.target.value))}
                                  className="mt-2 w-full accent-foreground"
                                />
                              </label>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Step>

            {/* 04 — tamanho */}
            <Step
              index="04"
              title="Tamanho"
              value={config.size}
              action={
                <button
                  type="button"
                  onClick={() => setSizeGuide(true)}
                  className="tech cursor-pointer font-mono text-[0.65rem] font-bold text-foreground hover:underline"
                >
                  TABELA DE MEDIDAS →
                </button>
              }
            >
              <LayoutGroup id="size">
                <div className="flex gap-2">
                  {SIZES.map((s) => (
                    <Pill
                      key={s}
                      active={config.size === s}
                      layoutId="monte-size-pill"
                      onClick={() => setConfig((c) => ({ ...c, size: s }))}
                    >
                      {s}
                    </Pill>
                  ))}
                </div>
              </LayoutGroup>
            </Step>
          </div>

          {/* ── RESUMO E PEDIDO ─────────────────────────────────────────── */}
          <div className="sticky bottom-0 border-t border-border/60 bg-background px-5 py-4 md:px-6">
            <div className="flex items-end justify-between">
              <div className="tech space-y-0.5 font-mono text-[0.65rem] text-muted-foreground">
                <p>PEÇA BASE {formatBRL(BASE_PRICE)}</p>
                {activePlacements.map((p) => (
                  <p key={p.id}>
                    + {p.name.toUpperCase()} {formatBRL(p.price)}
                  </p>
                ))}
              </div>
              <div className="text-right">
                <span className="tech block font-mono text-[0.65rem] text-muted-foreground">
                  TOTAL ESTIMADO
                </span>
                <motion.span
                  key={total}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-3xl font-bold text-foreground"
                >
                  {formatBRL(total)}
                </motion.span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
              <Magnetic strength={0.1} className="w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={downloadImage}
                  data-cursor="PEDIR"
                  className="tech flex min-h-[52px] w-full items-center justify-center border border-foreground bg-foreground px-4 text-xs font-bold tracking-wider text-background transition-colors hover:bg-background hover:text-foreground"
                >
                  PEDIR PELO WHATSAPP →
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={downloadImage}
                className="tech min-h-[52px] cursor-pointer border border-border/60 px-4 text-[0.65rem] font-bold text-foreground transition-colors hover:border-foreground"
              >
                BAIXAR
                <br />
                IMAGEM
              </button>
            </div>
            <p className="tech mt-2 font-mono text-[0.65rem] text-muted-foreground">
              A IMAGEM DA PEÇA É BAIXADA AO PEDIR — ENVIE NA CONVERSA. VALORES E ESTAMPAS
              PROVISÓRIOS.
            </p>
          </div>
        </aside>
      </div>

      <div className="border-t border-border/40 px-5 py-6 text-center md:px-8">
        <Link to="/products" className="tech link-underline text-xs font-bold text-foreground">
          PREFERE UMA PEÇA PRONTA? VER A LOJA →
        </Link>
        {/* Crédito obrigatório da licença CC-BY 4.0 do modelo 3D */}
        <p className="mx-auto mt-4 max-w-[60ch] text-[0.65rem] leading-relaxed text-muted-foreground">
          Modelo 3D base:{" "}
          <a
            href="https://sketchfab.com/3d-models/tshirt-5a21282b2e454d1696547148f617d3d0"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            &ldquo;Tshirt&rdquo;
          </a>{" "}
          por{" "}
          <a
            href="https://sketchfab.com/Tabbuso"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            Tabbuso
          </a>
          , licença{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            CC-BY 4.0
          </a>{" "}
          (adaptado).
        </p>
      </div>

      <SizeGuideModal isOpen={sizeGuide} onClose={() => setSizeGuide(false)} />
    </div>
  );
}

/* ─────────────────────────────── auxiliares ─────────────────────────────── */

function SceneLoading() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Ouroboros className="spin-slow h-12 w-12 text-foreground/70" />
      <span className="tech font-mono text-[0.65rem] text-muted-foreground">CARREGANDO 3D</span>
    </div>
  );
}

function Step({
  index,
  title,
  value,
  action,
  children,
}: {
  index: string;
  title: string;
  value?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: Number(index) * 0.06, ease: EASE_EDITORIAL }}
    >
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="tech flex items-baseline gap-2 font-mono text-xs text-muted-foreground">
          <span className="text-foreground">{index}</span>
          {title.toUpperCase()}
          {value && <span className="text-foreground">— {value}</span>}
        </h2>
        {action}
      </div>
      {children}
    </motion.section>
  );
}

function Pill({
  active,
  layoutId,
  onClick,
  children,
}: {
  active: boolean;
  layoutId: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tech relative flex min-h-[44px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono text-xs transition-colors duration-300 ${
        active
          ? "border-foreground font-bold text-background"
          : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"
      }`}
    >
      {active && (
        <motion.span
          layoutId={layoutId}
          className="absolute inset-0 bg-foreground"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}
