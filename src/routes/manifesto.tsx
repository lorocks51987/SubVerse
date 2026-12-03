import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useTransform, type MotionValue } from "motion/react";
import { Ouroboros } from "@/components/Ouroboros";
import { OuroborosInfinity } from "@/components/OuroborosInfinity";
import { Reveal, ClipReveal } from "@/components/site/Reveal";
import {
  ChapterNav,
  HorizontalScroll,
  Magnetic,
  Pinned,
  ScrubWords,
  SplitReveal,
} from "@/components/motion/primitives";

export const Route = createFileRoute("/manifesto")({
  head: () => ({
    meta: [
      { title: "Manifesto — SUBVERSE" },
      {
        name: "description",
        content:
          "Questionar, romper, transformar, evoluir. O manifesto da SubVerse para os que não se encaixam.",
      },
      { property: "og:title", content: "Manifesto — SUBVERSE" },
      {
        property: "og:description",
        content: "Questionar, romper, transformar, evoluir. O manifesto da SubVerse.",
      },
    ],
  }),
  component: Manifesto,
});

const CHAPTERS = [
  { id: "m-imposicao", label: "IMPOSIÇÃO" },
  { id: "m-pilares", label: "PILARES" },
  { id: "m-axioma", label: "AXIOMA" },
  { id: "m-proximo", label: "PRÓXIMO PASSO" },
];

const STATEMENTS = [
  { text: "Você foi ensinado a caber.", align: "left", muted: false },
  { text: "Ensinado a repetir a forma que já existia.", align: "left", muted: true },
  { text: "Mas nem todo mundo foi feito para caber.", align: "right", muted: false },
] as const;

const PILLARS = [
  [
    "01",
    "QUESTIONAR",
    "Nada do que te entregaram pronto foi feito pensando em você. A forma começa a mudar no momento em que você recusa a primeira certeza.",
  ],
  [
    "02",
    "ROMPER",
    "A forma imposta precisa rachar antes de virar outra coisa. Ruptura não é destruição gratuita: é espaço aberto para existir.",
  ],
  [
    "03",
    "TRANSFORMAR",
    "O que sobra da ruptura vira matéria-prima. Não existe versão final acabada. Existe transformação contínua.",
  ],
  [
    "04",
    "EVOLUIR",
    "E então recomeça. O ciclo não tem última volta. Quem para no molde aceita ser definido pelos outros.",
  ],
] as const;

const STATEMENT_TEXT_CLASS =
  "font-display text-4xl sm:text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.9]";

function Manifesto() {
  const reduce = useReducedMotionSafe();

  return (
    <div className="concrete-surface pt-24 md:pt-28">
      <ChapterNav chapters={CHAPTERS} />

      {/* HEADER */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-10">
          <div>
            <Reveal y={8}>
              <span className="tech text-muted-foreground text-xs font-mono">DOCUMENTO 001</span>
            </Reveal>
            <SplitReveal
              as="h1"
              text="Manifesto"
              by="char"
              trigger="mount"
              delay={0.1}
              className="display-xl text-foreground mt-3 block"
            />
          </div>
          <Reveal y={10} delay={0.3}>
            <div className="text-right font-mono text-xs">
              <p className="tech text-muted-foreground">SUBVERSE — POSTULADO</p>
              <p className="tech text-foreground font-bold mt-0.5">SÃO PAULO — RUA</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 01 — IMPOSIÇÃO → RUPTURA (cena travada, frase por frase) */}
      {reduce ? (
        <section id="m-imposicao" className="px-5 py-16 md:px-8 md:py-36">
          <div className="mx-auto max-w-[1600px] space-y-14 md:space-y-24">
            {STATEMENTS.map((s) => (
              <p
                key={s.text}
                className={`${STATEMENT_TEXT_CLASS} max-w-5xl ${
                  s.align === "right" ? "ml-auto text-right" : ""
                } ${s.muted ? "text-muted-foreground" : "text-foreground"}`}
              >
                {s.text}
              </p>
            ))}
          </div>
        </section>
      ) : (
        <Pinned id="m-imposicao" height="350vh" mobileHeight="260vh">
          {(progress) => <StatementsScene progress={progress} />}
        </Pinned>
      )}

      {/* 02 — OS QUATRO PILARES (galeria horizontal = o ciclo) */}
      <HorizontalScroll
        id="m-pilares"
        className="border-t border-border/40"
        header={(progress) => <PillarsHeader progress={progress} />}
      >
        {PILLARS.map(([num, title, body]) => (
          <article
            key={title}
            className="group relative flex min-h-[60svh] w-[85vw] shrink-0 snap-start flex-col justify-between border border-border/50 bg-neutral-950/80 p-6 sm:w-[60vw] sm:p-10 lg:h-[62svh] lg:min-h-0 lg:w-[70vw] lg:p-14"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-display text-[5.5rem] leading-none text-foreground/15 sm:text-[9rem] lg:text-[13rem]">
                {num}
              </span>
              <span className="tech text-muted-foreground text-[0.65rem] font-mono pt-3">
                {num} — ETAPA
              </span>
            </div>
            <div className="max-w-3xl">
              <h2 className="font-display text-5xl uppercase text-foreground sm:text-7xl lg:text-8xl">
                {title}
              </h2>
              <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
                {body}
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-border/40 pt-4">
                <span className="tech text-[0.65rem] text-muted-foreground font-mono">
                  CICLO PERMANENTE
                </span>
                {title === "EVOLUIR" ? (
                  <OuroborosInfinity className="h-5 w-12 opacity-80" />
                ) : (
                  <span className="tech text-[0.65rem] text-foreground/60 font-mono">→</span>
                )}
              </div>
            </div>
          </article>
        ))}
        <div className="hidden w-[10vw] shrink-0 lg:block" aria-hidden="true" />
      </HorizontalScroll>

      {/* 03 — AXIOMA (Ouroboros cresce, as duas linhas aparecem) */}
      {reduce ? (
        <section id="m-axioma" className="border-t border-border/40 px-5 py-24 text-center md:px-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <Ouroboros variant="intact" className="h-36 w-36 text-foreground/85" />
            <p className="display-lg mt-8 max-w-[20ch] text-foreground">
              Não é sobre o que você veste.
              <span className="text-muted-foreground block mt-2">É sobre o que você se torna.</span>
            </p>
            <AxiomFootnote />
          </div>
        </section>
      ) : (
        <Pinned
          id="m-axioma"
          height="260vh"
          mobileHeight="190vh"
          className="border-t border-border/40"
        >
          {(progress) => <AxiomScene progress={progress} />}
        </Pinned>
      )}

      {/* 04 — CONVITES NARRATIVOS */}
      <section id="m-proximo" className="border-t border-border/40 px-5 py-16 md:px-8 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-12 md:gap-12 items-center">
            <div className="md:col-span-6 space-y-4">
              <ClipReveal>
                <span className="tech text-muted-foreground text-xs font-mono">PRÓXIMO PASSO</span>
              </ClipReveal>
              <SplitReveal
                as="h3"
                text="Você quer saber o que é esse universo?"
                className="display-lg text-foreground mt-2 block"
              />
              <Reveal y={10} delay={0.2}>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base mt-4">
                  O manifesto é a espinha dorsal de tudo o que produzimos. Conheça as manifestações
                  físicas dessa filosofia.
                </p>
              </Reveal>
            </div>

            <div className="md:col-span-5 md:col-start-8 flex flex-col gap-4">
              <Reveal y={10} delay={0.1}>
                <Magnetic strength={0.12} className="block w-full">
                  <Link
                    to="/drops/$slug"
                    params={{ slug: "001" }}
                    data-cursor="ENTRAR"
                    className="group flex items-center justify-between bg-foreground p-6 text-background transition-all hover:bg-background hover:text-foreground font-bold border border-foreground duration-300"
                  >
                    <div>
                      <span className="tech block text-[0.65rem] opacity-75 font-mono">
                        PRIMEIRO CAPÍTULO
                      </span>
                      <span className="font-display text-2xl uppercase tracking-wider">
                        ENTRAR NO CAPÍTULO I →
                      </span>
                    </div>
                    <Ouroboros
                      variant="forming"
                      className="h-6 w-6 transition-transform duration-700 group-hover:rotate-180 shrink-0"
                    />
                  </Link>
                </Magnetic>
              </Reveal>

              <Reveal y={8} delay={0.2}>
                <Link
                  to="/universe"
                  data-cursor="EXPLORAR"
                  className="group flex min-h-[64px] items-center justify-between border border-border/60 p-5 text-foreground transition-colors hover:border-foreground"
                >
                  <div>
                    <span className="tech block text-[0.65rem] text-muted-foreground font-mono">
                      FILOSOFIA DA MARCA
                    </span>
                    <span className="tech text-sm tracking-widest uppercase font-bold font-mono">
                      EXPLORAR O UNIVERSO →
                    </span>
                  </div>
                  <span className="tech text-muted-foreground font-mono text-xs transition-transform duration-500 group-hover:-translate-x-1">
                    002
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ────────────────────────── Cena 01: as três frases ────────────────────────── */

// Janela de cada frase no progresso (0→1) da seção travada
const STATEMENT_WINDOWS: {
  show: number[];
  opacity: number[];
  y: number[];
  lit: [number, number];
}[] = [
  { show: [0, 0.27, 0.33], opacity: [1, 1, 0], y: [0, 0, -80], lit: [0.02, 0.22] },
  { show: [0.29, 0.35, 0.6, 0.66], opacity: [0, 1, 1, 0], y: [80, 0, 0, -80], lit: [0.36, 0.56] },
  { show: [0.62, 0.68, 1], opacity: [0, 1, 1], y: [80, 0, 0], lit: [0.69, 0.9] },
];

function StatementsScene({ progress }: { progress: MotionValue<number> }) {
  const ringRotate = useTransform(progress, [0, 1], [0, 200]);
  const ringScale = useTransform(progress, [0, 0.66, 1], [0.75, 1.1, 1.45]);
  const ringOpacity = useTransform(progress, [0, 0.6, 1], [0.1, 0.16, 0.08]);
  const counter = useTransform(progress, (v): string => (v < 0.31 ? "01" : v < 0.64 ? "02" : "03"));
  const line = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="relative flex h-full items-center px-5 md:px-8">
      <motion.div
        aria-hidden="true"
        style={{ rotate: ringRotate, scale: ringScale, opacity: ringOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2"
      >
        <Ouroboros variant="intact" className="h-full w-full text-foreground" strokeWidth={0.6} />
      </motion.div>

      <div className="relative mx-auto h-full w-full max-w-[1600px]">
        {STATEMENTS.map((s, i) => (
          <Statement key={s.text} index={i} progress={progress} />
        ))}
      </div>

      {/* indicador da frase atual */}
      <div className="absolute bottom-8 left-5 right-5 flex items-center gap-4 md:left-8 md:right-8">
        <span className="tech text-[0.65rem] text-muted-foreground font-mono">
          <motion.span>{counter}</motion.span> / 03
        </span>
        <div className="relative h-px flex-1 bg-border/50">
          <motion.div
            style={{ scaleX: line }}
            className="absolute inset-0 origin-left bg-foreground"
          />
        </div>
        <span className="tech text-[0.65rem] text-muted-foreground font-mono">ROLE ↓</span>
      </div>
    </div>
  );
}

function Statement({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const s = STATEMENTS[index]!;
  const w = STATEMENT_WINDOWS[index]!;
  const opacity = useTransform(progress, w.show, w.opacity);
  const y = useTransform(progress, w.show, w.y);

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center ${
        s.align === "right" ? "items-end text-right" : "items-start"
      }`}
    >
      <span className="tech mb-6 text-xs text-muted-foreground font-mono">
        0{index + 1} — {index === 0 ? "IMPOSIÇÃO" : index === 1 ? "ESTRUTURA" : "RUPTURA"}
      </span>
      <p
        className={`${STATEMENT_TEXT_CLASS} max-w-5xl ${
          s.muted ? "text-muted-foreground" : "text-foreground"
        }`}
      >
        <ScrubWords text={s.text} progress={progress} range={w.lit} />
      </p>
    </motion.div>
  );
}

/* ───────────────────── Galeria dos pilares: cabeçalho ───────────────────── */

function PillarsHeader({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotionSafe();
  const rotate = useTransform(progress, [0, 1], [0, 360]);
  const counter = useTransform(progress, (v) => `0${Math.min(4, Math.floor(v * 4) + 1)}`);

  return (
    <div className="mx-auto flex w-full max-w-[1600px] items-end justify-between gap-6 px-5 md:px-8">
      <div>
        <span className="tech text-muted-foreground text-xs font-mono">OS QUATRO PILARES</span>
        <h2 className="display-lg mt-2 text-foreground text-4xl sm:text-6xl">O ciclo</h2>
      </div>
      <div className="flex items-center gap-5">
        <div className="hidden w-48 items-center gap-3 lg:flex">
          <span className="tech text-[0.65rem] font-mono text-foreground">
            <motion.span>{counter}</motion.span>
          </span>
          <div className="relative h-px flex-1 bg-border/50">
            <motion.div
              style={{ scaleX: progress }}
              className="absolute inset-0 origin-left bg-foreground"
            />
          </div>
          <span className="tech text-[0.65rem] font-mono text-muted-foreground">04</span>
        </div>
        <motion.div style={reduce ? {} : { rotate }} className="h-12 w-12 sm:h-16 sm:w-16">
          <Ouroboros variant="intact" className="h-full w-full text-foreground/80" />
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Cena 03: axioma ──────────────────────────── */

function AxiomScene({ progress }: { progress: MotionValue<number> }) {
  const ringScale = useTransform(progress, [0, 0.55, 1], [0.22, 1, 1.12]);
  const ringRotate = useTransform(progress, [0, 1], [-30, 60]);
  const ringOpacity = useTransform(progress, [0, 0.3, 0.6, 1], [0.9, 0.7, 0.28, 0.2]);
  const l1Opacity = useTransform(progress, [0.3, 0.45], [0, 1]);
  const l1Y = useTransform(progress, [0.3, 0.45], [40, 0]);
  const l2Opacity = useTransform(progress, [0.5, 0.65], [0, 1]);
  const l2Y = useTransform(progress, [0.5, 0.65], [40, 0]);
  const noteOpacity = useTransform(progress, [0.72, 0.85], [0, 1]);

  return (
    <div className="relative flex h-full items-center justify-center px-5 text-center md:px-8">
      <motion.div
        aria-hidden="true"
        style={{ scale: ringScale, rotate: ringRotate, opacity: ringOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2"
      >
        <Ouroboros variant="intact" className="h-full w-full text-foreground" strokeWidth={0.7} />
      </motion.div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center">
        <p className="display-lg max-w-[20ch] text-foreground">
          <motion.span style={{ opacity: l1Opacity, y: l1Y }} className="block">
            Não é sobre o que você veste.
          </motion.span>
          <motion.span
            style={{ opacity: l2Opacity, y: l2Y }}
            className="text-muted-foreground block mt-2"
          >
            É sobre o que você se torna.
          </motion.span>
        </p>
        <motion.div style={{ opacity: noteOpacity }}>
          <AxiomFootnote />
        </motion.div>
      </div>
    </div>
  );
}

function AxiomFootnote() {
  return (
    <p className="tech mx-auto mt-8 max-w-[48ch] text-muted-foreground text-[0.7rem] leading-relaxed font-mono">
      CADA PEÇA É UMA MANIFESTAÇÃO FÍSICA DE UMA IDEIA. CADA DROP É UM CAPÍTULO. QUANDO O CICLO SE
      FECHA, O QUE RESTA É TRANSFORMAÇÃO.
    </p>
  );
}
