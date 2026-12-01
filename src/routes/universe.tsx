import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Ouroboros } from "@/components/Ouroboros";
import { OuroborosInfinity } from "@/components/OuroborosInfinity";
import { Reveal, ClipReveal } from "@/components/site/Reveal";
import { Magnetic, SplitReveal, VelocityMarquee } from "@/components/motion/primitives";
import { useScrollProgress } from "@/components/motion/hooks";

export const Route = createFileRoute("/universe")({
  head: () => ({
    meta: [
      { title: "The SubVerse — Os 3 Pilares e a Filosofia" },
      {
        name: "description",
        content:
          "Subverso, Subversão e Ouroboros: a espinha dorsal da SubVerse. O lugar daqueles que não se encaixam.",
      },
      { property: "og:title", content: "The SubVerse — Os 3 Pilares e a Filosofia" },
      {
        property: "og:description",
        content: "Subverso, Subversão e Ouroboros: a filosofia e os pilares da SubVerse.",
      },
    ],
  }),
  component: Universe,
});

type Pillar = {
  num: string;
  title: string;
  tagline: string;
  body: string;
  footLabel: string;
  footValue: string;
  infinity?: boolean;
};

const PILLARS: Pillar[] = [
  {
    num: "01",
    title: "Subverso",
    tagline: "O LUGAR DOS QUE NÃO SE ENCAIXAM.",
    body: "A SubVerse não nasceu para agradar o consenso. Ela existe como um território para quem se recusa a ser empurrado para formas prontas. Não é sobre ser diferente por vaidade: é sobre encontrar pertencimento genuíno na recusa do padrão imposto.",
    footLabel: "TERRITÓRIO",
    footValue: "SÃO PAULO — BR",
  },
  {
    num: "02",
    title: "Subversão",
    tagline: "QUESTIONAR, ROMPER, TRANSFORMAR.",
    body: "A atitude central. Nada no mundo é imutável. Toda estrutura, regra e estética pré-moldada pode — e deve — ser questionada. A subversão é o ato de rachar o molde para que algo autêntico possa finalmente emergir.",
    footLabel: "MÉTODO",
    footValue: "AÇÃO CONTÍNUA",
  },
  {
    num: "03",
    title: "Ouroboros",
    tagline: "O CICLO ETERNO DE EVOLUÇÃO.",
    body: "A serpente devorando a própria cauda em ciclo infinito. Destruição, reconstrução e evolução permanente. Você nunca atinge um estado estático: você rompe, se transforma e recomeça o ciclo em um nível superior.",
    footLabel: "SÍMBOLO",
    footValue: "CICLO INFINITO",
    infinity: true,
  },
];

function Universe() {
  const stackRef = useRef<HTMLDivElement>(null);
  const stackProgress = useScrollProgress({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="concrete-surface pt-24 md:pt-28">
      {/* HEADER */}
      <section className="px-5 md:px-8">
        <div className="mx-auto max-w-[1600px] flex flex-wrap items-end justify-between gap-6 border-b border-border/40 pb-8">
          <div>
            <Reveal y={8}>
              <span className="tech text-muted-foreground text-xs font-mono">
                ARQUIVO EDITORIAL 002
              </span>
            </Reveal>
            <SplitReveal
              as="h1"
              text="The Subverse"
              by="char"
              trigger="mount"
              delay={0.1}
              className="display-xl mt-3 text-foreground block"
            />
          </div>
          <Reveal y={8} delay={0.35}>
            <p className="tech text-muted-foreground max-w-[34ch] text-xs font-mono">
              A ESPINHA DORSAL DA MARCA: SUBVERSO, SUBVERSÃO E OUROBOROS.
            </p>
          </Reveal>
        </div>
      </section>

      {/* OS 3 PILARES — cartas empilhadas */}
      <section className="px-5 pt-20 md:px-8 md:pt-24 md:pt-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-end justify-between gap-4 pb-6">
            <span className="tech text-muted-foreground text-xs font-mono">OS TRÊS PILARES</span>
            <span className="tech text-muted-foreground text-xs font-mono">ROLE ↓</span>
          </div>
        </div>
        <div ref={stackRef} className="relative mx-auto max-w-[1600px]">
          {PILLARS.map((pillar, i) => (
            <PillarCard
              key={pillar.title}
              pillar={pillar}
              index={i}
              total={PILLARS.length}
              progress={stackProgress}
            />
          ))}
        </div>
      </section>

      {/* FAIXA EM MOVIMENTO */}
      <div className="mt-14 border-y border-border/40 py-6 md:mt-32 md:py-10">
        <VelocityMarquee
          text="SUBVERSO — SUBVERSÃO — OUROBOROS —"
          baseVelocity={-1.6}
          className="font-display uppercase text-6xl md:text-9xl text-foreground leading-none"
        />
      </div>

      {/* O OUROBOROS EXPLICADO VISUALMENTE */}
      <OuroborosSection />
    </div>
  );
}

/* ─────────────────────────────── Carta do pilar ─────────────────────────────── */

function PillarCard({
  pillar,
  index,
  total,
  progress,
}: {
  pillar: Pillar;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotionSafe();
  const isLast = index === total - 1;
  // Cada carta começa a encolher quando a próxima começa a cobri-la
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const shade = useTransform(progress, [start, 1], [0, isLast ? 0 : 0.55 - index * 0.15]);

  return (
    <div className="sticky top-0 flex min-h-[100svh] items-center justify-center py-16 md:py-20">
      <motion.article
        style={reduce ? { top: `${index * 22}px` } : { scale, top: `${index * 22}px` }}
        className="group relative w-full origin-top overflow-hidden border border-border/60 bg-neutral-950"
      >
        <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-12 md:p-14 lg:p-16">
          <div className="md:col-span-5 flex md:flex-col justify-between gap-6">
            <span className="tech text-muted-foreground text-xs font-mono">PILAR {pillar.num}</span>
            <span className="font-display text-[6rem] leading-[0.8] text-foreground/10 sm:text-[9rem] md:text-[14rem] lg:text-[18rem]">
              {pillar.num}
            </span>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-6">
                <h2 className="font-display text-5xl uppercase text-foreground sm:text-7xl lg:text-8xl transition-transform duration-500 group-hover:translate-x-1">
                  {pillar.title}
                </h2>
                {pillar.infinity && (
                  <OuroborosInfinity className="mt-3 h-6 w-14 shrink-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                )}
              </div>
              <p className="tech mt-3 text-foreground/90 text-[0.7rem] font-bold font-mono">
                {pillar.tagline}
              </p>
              <p className="mt-6 max-w-[58ch] text-muted-foreground text-sm leading-relaxed sm:text-base lg:text-lg">
                {pillar.body}
              </p>
            </div>
            <div className="mt-10 pt-4 border-t border-border/40 flex justify-between items-center text-xs font-mono">
              <span className="tech text-muted-foreground">{pillar.footLabel}</span>
              <span className="tech text-foreground font-bold">{pillar.footValue}</span>
            </div>
          </div>
        </div>

        {/* escurece quando a próxima carta passa por cima */}
        {!reduce && !isLast && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        )}
      </motion.article>
    </div>
  );
}

/* ─────────────────────────── Seção do Ouroboros ─────────────────────────── */

function OuroborosSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const scrollYProgress = useScrollProgress({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-120, 120]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.05, 0.85]);
  const labelY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="px-5 py-16 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-neutral-950 p-8">
          <motion.div
            style={reduce ? {} : { rotate, scale }}
            className="h-64 w-64 md:h-[26rem] md:w-[26rem]"
          >
            <Ouroboros className="h-full w-full text-foreground/90" />
          </motion.div>
          <motion.div style={reduce ? {} : { y: labelY }} className="absolute top-4 left-4">
            <span className="tech bg-background/90 px-2.5 py-1 text-[0.65rem] text-foreground font-mono font-bold">
              SÍMBOLO CENTRAL
            </span>
          </motion.div>
          <span className="tech absolute bottom-4 right-4 text-muted-foreground text-xs font-mono">
            CICLO ETERNO
          </span>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <ClipReveal>
              <span className="tech text-muted-foreground text-xs tracking-widest uppercase block font-mono">
                CÓDIGO VISUAL
              </span>
            </ClipReveal>
            <SplitReveal
              as="h2"
              text="Você reconhece os seus."
              className="display-lg text-foreground block"
            />
            <Reveal y={14} delay={0.15}>
              <p className="leading-relaxed text-muted-foreground">
                O Ouroboros da SubVerse é desenhado como uma marcação de rua: anel imperfeito, traço
                de tinta pesada e a mandíbula que encontra a cauda no topo. Ele aparece na etiqueta,
                na serigrafia, no arquivo digital e na rua.
              </p>
            </Reveal>
            <Reveal y={14} delay={0.25}>
              <p className="leading-relaxed text-muted-foreground">
                Quando alguém encontra o símbolo sem nenhum logotipo por perto, a mensagem já foi
                transmitida.
              </p>
            </Reveal>
          </div>

          <Reveal y={10} delay={0.3}>
            <div className="pt-6 border-t border-border/40 flex flex-wrap gap-4">
              <Magnetic strength={0.15}>
                <Link
                  to="/drops/$slug"
                  params={{ slug: "001" }}
                  data-cursor="ENTRAR"
                  className="tech flex min-h-[48px] items-center border border-foreground bg-foreground px-6 py-4 text-background transition-all hover:bg-background hover:text-foreground font-bold duration-300 text-xs font-mono"
                >
                  VER COMO O SÍMBOLO GANHA FORMA NO DROP 001 →
                </Link>
              </Magnetic>
              <Link
                to="/products"
                data-cursor="LOJA"
                className="tech flex min-h-[48px] items-center border border-border/60 px-6 py-4 text-muted-foreground hover:border-foreground hover:text-foreground transition-colors text-xs font-mono"
              >
                CONHECER OS PRODUTOS →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
