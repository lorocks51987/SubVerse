import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { Reveal, LineReveal } from "@/components/site/Reveal";
import { Ouroboros } from "@/components/Ouroboros";
import { SplitReveal } from "@/components/motion/primitives";
import { EASE_CURTAIN, EASE_EDITORIAL, useMediaQuery } from "@/components/motion/hooks";
import { drops, type Drop } from "@/data/drops";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "Arquivo de Capítulos — SUBVERSE" },
      {
        name: "description",
        content:
          "O arquivo dos capítulos da SubVerse: drops ativos e arquivados. O registro de quem estava lá.",
      },
      { property: "og:title", content: "Arquivo de Capítulos — SUBVERSE" },
      {
        property: "og:description",
        content: "Todos os capítulos da SubVerse — ativos e arquivados.",
      },
    ],
  }),
  component: Archive,
});

function Archive() {
  const reduce = useReducedMotionSafe();
  const canFloat = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const floating = canFloat && !reduce;

  const [hovered, setHovered] = useState<Drop | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 160, damping: 22, mass: 0.5 });
  const y = useSpring(mouseY, { stiffness: 160, damping: 22, mass: 0.5 });

  return (
    <div className="concrete-surface pt-24 md:pt-28">
      {/* HEADER */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <Reveal y={8}>
              <span className="tech text-muted-foreground text-xs">REGISTRO HISTÓRICO</span>
            </Reveal>
            <SplitReveal
              as="h1"
              text="Archive"
              by="char"
              trigger="mount"
              delay={0.1}
              className="display-xl mt-4 text-foreground block"
            />
            <Reveal y={10} delay={0.35}>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">
                O arquivo não é catálogo. É registro. Quem estava naquele capítulo, estava. Quando o
                número fecha, não há reposição.
              </p>
            </Reveal>
          </div>

          <Reveal y={8} delay={0.4}>
            <div className="text-right font-mono text-xs">
              <p className="tech text-muted-foreground">MEMÓRIA PERMANENTE</p>
              <p className="tech text-foreground font-bold mt-0.5">SÃO PAULO — BRASIL</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LISTA DE DROPS */}
      <section className="mt-10 px-5 pb-20 md:mt-14 md:px-8 md:pb-32">
        <div
          className="mx-auto max-w-[1600px]"
          onPointerMove={(e) => {
            if (!floating) return;
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
          }}
          onPointerLeave={() => setHovered(null)}
        >
          {drops.map((drop, i) => (
            <DropRow
              key={drop.slug}
              drop={drop}
              index={i}
              floating={floating}
              onHover={setHovered}
            />
          ))}

          {/* FOOTER INTERNO DA LISTA */}
          <LineReveal delay={0} className="mt-0" />
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 py-12">
            <Reveal y={10} delay={0.05}>
              <div className="flex items-center gap-5 sm:gap-6">
                <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0">
                  <Ouroboros variant="deteriorated" className="spin-slower text-foreground/40" />
                </div>
                <div>
                  <p className="tech text-foreground text-xs sm:text-sm">
                    PRÓXIMO CAPÍTULO EM FORMAÇÃO
                  </p>
                  <p className="tech text-muted-foreground text-[0.65rem] mt-1">
                    O CICLO NUNCA PARA DE GIRAR.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal y={8} delay={0.12}>
              <Link
                to="/products"
                data-cursor="LOJA"
                className="tech flex min-h-[48px] items-center justify-center border border-border px-5 py-3 text-muted-foreground hover:border-foreground hover:text-foreground w-full sm:w-auto text-center transition-colors"
              >
                VER PRODUTOS DISPONÍVEIS →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRÉVIA FLUTUANTE QUE SEGUE O MOUSE (desktop) */}
      {floating && (
        <motion.div
          aria-hidden="true"
          style={{ x, y }}
          className="pointer-events-none fixed left-0 top-0 z-30"
        >
          <AnimatePresence mode="popLayout">
            {hovered && (
              <motion.div
                key={hovered.slug}
                initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.08, opacity: 0.6 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)", scale: 0.96, opacity: 0.6 }}
                transition={{ duration: 0.55, ease: EASE_CURTAIN }}
                className="relative -translate-x-1/2 -translate-y-1/2 h-[400px] w-[320px] overflow-hidden border border-border/60 bg-neutral-950"
              >
                <img
                  src={hovered.cover}
                  alt=""
                  className={`h-full w-full object-cover contrast-110 grayscale ${
                    hovered.status === "ARCHIVED" ? "brightness-75" : ""
                  }`}
                />
                <span className="tech absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-[0.65rem] font-mono text-foreground">
                  DROP {hovered.number} — {hovered.name}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

/* ───────────────────────────────── Linha ───────────────────────────────── */

function DropRow({
  drop,
  index,
  floating,
  onHover,
}: {
  drop: Drop;
  index: number;
  floating: boolean;
  onHover: (d: Drop | null) => void;
}) {
  const reduce = useReducedMotionSafe();
  const isArchived = drop.status === "ARCHIVED";
  const delay = index * 0.08;

  return (
    <div className="relative">
      {/* linha superior desenhada */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-border"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1.1, delay, ease: EASE_CURTAIN }}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.9, delay: delay + 0.15, ease: EASE_EDITORIAL }}
      >
        <Link
          to="/drops/$slug"
          params={{ slug: drop.slug }}
          data-cursor="ABRIR"
          onPointerEnter={() => onHover(drop)}
          onPointerLeave={() => onHover(null)}
          onFocus={() => onHover(drop)}
          onBlur={() => onHover(null)}
          className={`group grid grid-cols-1 items-center gap-6 py-10 transition-colors duration-500 md:grid-cols-12 md:gap-8 ${
            isArchived ? "hover:bg-secondary/20" : "hover:bg-secondary/40"
          }`}
        >
          <div className="md:col-span-1 flex items-center gap-2">
            <span className="tech text-muted-foreground font-mono text-base font-bold">
              {drop.number}
            </span>
          </div>

          <div className={floating ? "md:col-span-5" : "md:col-span-4"}>
            <div className="flex items-center gap-3">
              <h2
                className={`font-display text-4xl uppercase md:text-6xl lg:text-7xl transition-transform duration-500 ease-out group-hover:translate-x-3 ${
                  isArchived
                    ? "text-muted-foreground group-hover:text-foreground/80"
                    : "text-foreground"
                }`}
              >
                {drop.name}
              </h2>
              {isArchived && (
                <span className="tech border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground/70">
                  ENCERRADO
                </span>
              )}
            </div>
            <p className="tech text-muted-foreground text-[0.65rem] mt-2 transition-transform duration-500 group-hover:translate-x-3">
              {drop.period}
            </p>
          </div>

          {!floating && (
            <div className="overflow-hidden md:col-span-3 border border-border">
              <img
                src={drop.cover}
                alt={`Capa do Drop ${drop.number} — ${drop.name}`}
                width={800}
                height={500}
                loading="lazy"
                className={`aspect-[16/10] w-full object-cover contrast-110 transition-transform duration-[1200ms] group-hover:scale-[1.04] ${
                  isArchived ? "grayscale brightness-75" : "grayscale"
                }`}
              />
            </div>
          )}

          <p
            className={`max-w-[38ch] text-sm leading-relaxed transition-colors duration-300 ${
              floating ? "md:col-span-4" : "md:col-span-3"
            } ${isArchived ? "text-muted-foreground/60" : "text-muted-foreground"}`}
          >
            {drop.concept}
          </p>

          <div className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end">
            <span
              className={`tech px-2 py-1 text-[0.65rem] ${
                drop.status === "ACTIVE"
                  ? "border border-foreground bg-foreground text-background font-bold"
                  : "border border-border/50 text-muted-foreground/60"
              }`}
            >
              {drop.status}
            </span>
            <span className="flex items-center gap-3">
              <span
                className={`tech text-[0.65rem] ${
                  isArchived ? "text-muted-foreground/50" : "text-muted-foreground"
                }`}
              >
                {drop.edition.made} PEÇAS
              </span>
              <span className="tech text-foreground text-sm opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                →
              </span>
            </span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
