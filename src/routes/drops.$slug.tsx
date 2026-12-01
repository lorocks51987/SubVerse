import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Ouroboros } from "@/components/Ouroboros";
import {
  ChapterNav,
  Magnetic,
  ParallaxImage,
  SplitReveal,
  VelocityMarquee,
} from "@/components/motion/primitives";
import { EASE_CURTAIN, EASE_EDITORIAL } from "@/components/motion/hooks";
import { Reveal } from "@/components/site/Reveal";
import { SizeGuideModal } from "@/components/site/SizeGuideModal";
import { getDrop } from "@/data/drops";
import { getWhatsAppAcquireUrl, getWhatsAppNotifyUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/drops/$slug")({
  loader: ({ params }) => {
    const drop = getDrop(params.slug);
    if (!drop) throw notFound();
    return { drop };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Drop indisponível — SUBVERSE" }, { name: "robots", content: "noindex" }],
      };
    }
    const { drop } = loaderData;
    const title = `Drop ${drop.number} — ${drop.name} | SUBVERSE`;
    return {
      meta: [
        { title },
        { name: "description", content: drop.concept.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: drop.concept.slice(0, 155) },
      ],
    };
  },
  component: DropPage,
});

const CHAPTERS = [
  { id: "d-capa", label: "CAPA" },
  { id: "d-peca", label: "PEÇA" },
  { id: "d-tiragem", label: "TIRAGEM" },
  { id: "d-conceito", label: "CONCEITO" },
  { id: "d-processo", label: "PROCESSO" },
];

/* Capítulo narrativo: título gruda à esquerda enquanto o texto passa. */
function Chapter({
  id,
  index,
  title,
  children,
}: {
  id?: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border/40 px-5 py-14 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-12">
        <div className="self-start md:sticky md:top-28 md:col-span-4">
          <span className="tech font-mono text-xs text-muted-foreground">{index}</span>
          <SplitReveal
            as="h2"
            text={title}
            className="mt-3 block font-display text-4xl uppercase leading-[0.95] text-foreground md:text-6xl"
          />
        </div>
        <div className="md:col-span-7 md:col-start-6">{children}</div>
      </div>
    </section>
  );
}

/* Contador que sobe ao entrar na tela */
function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotionSafe();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE_EDITORIAL,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={className}>
      {String(value).padStart(3, "0")}
    </span>
  );
}

/* Barra ASCII que preenche ao entrar na tela */
function AsciiBar({ ratio }: { ratio: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const total = 24;
  const target = Math.round(ratio * total);
  const [filled, setFilled] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "linear",
      onUpdate: (v) => setFilled(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);
  return (
    <div
      ref={ref}
      className="select-none overflow-hidden font-mono text-base tracking-normal text-foreground sm:text-xl sm:tracking-widest md:text-2xl"
    >
      {"█".repeat(filled) + "░".repeat(total - filled)}
    </div>
  );
}

function DropPage() {
  const { drop } = Route.useLoaderData();
  const [size, setSize] = useState<string | null>("M");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const sold = drop.status === "ARCHIVED";
  const priced = !!drop.artifact.price && drop.artifact.price !== "PREÇO A DEFINIR" && !sold;
  const comingSoon = !sold && !priced;

  const made = drop.edition.made;
  const remaining = drop.edition.remaining;
  const claimed = made - remaining;
  const progressRatio = made > 0 ? claimed / made : 1;

  const images = drop.images.length > 0 ? drop.images : [{ src: drop.cover, label: "EDITORIAL" }];
  const currentImg = images[activeImageIndex] ?? images[0]!;

  const ctaUrl = comingSoon
    ? getWhatsAppNotifyUrl({
        pieceName: drop.artifact.name,
        dropName: `DROP ${drop.number} — ${drop.name}`,
      })
    : getWhatsAppAcquireUrl({
        pieceName: drop.artifact.name,
        pieceCode: drop.artifact.code,
        dropName: `DROP ${drop.number} — ${drop.name}`,
        size: size ?? undefined,
        price: drop.artifact.price,
      });

  return (
    <div className="concrete-surface pt-24 md:pt-28">
      <ChapterNav chapters={CHAPTERS} />

      {/* ── CAPA ─────────────────────────────────────────────────────────── */}
      <section id="d-capa" className="px-5 md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="tech font-mono text-xs text-muted-foreground">
                DROP {drop.number}
              </span>
              <span
                className={`tech whitespace-nowrap px-2 py-0.5 font-mono text-xs font-bold ${
                  sold
                    ? "border border-border text-muted-foreground"
                    : "bg-foreground text-background"
                }`}
              >
                {sold ? "ARQUIVADO" : comingSoon ? "EM BREVE" : "DISPONÍVEL"}
              </span>
            </div>
            <SplitReveal
              as="h1"
              text={drop.name}
              by="char"
              trigger="mount"
              delay={0.1}
              stagger={0.05}
              className="display-xl mt-3 block text-foreground"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: EASE_EDITORIAL }}
            className="text-right font-mono text-xs"
          >
            <p className="tech text-muted-foreground">{drop.period}</p>
            <p className="tech mt-0.5 font-bold text-foreground">ARTEFATO DE COLEÇÃO LIMITADA</p>
          </motion.div>
        </div>

        <ParallaxImage
          src={drop.cover}
          alt={`Editorial do Drop ${drop.number} — ${drop.name}`}
          priority
          speed={0.16}
          className="mx-auto h-[62svh] max-w-[1600px] bg-neutral-950 md:h-[78svh]"
          imgClassName={`grayscale contrast-110 ${sold ? "brightness-75" : ""}`}
        />
        <div className="mx-auto flex max-w-[1600px] items-start justify-between gap-6 border-b border-border/40 py-5">
          <p className="max-w-[60ch] font-display text-lg text-foreground md:text-2xl">
            {drop.concept}
          </p>
          <Ouroboros
            variant={sold ? "deteriorated" : "forming"}
            className="spin-slow hidden h-12 w-12 shrink-0 text-foreground/70 md:block"
          />
        </div>
      </section>

      {/* ── PEÇA ─────────────────────────────────────────────────────────── */}
      <section id="d-peca" className="mt-10 px-5 md:mt-16 md:px-8">
        <div className="mx-auto grid max-w-[1600px] items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="group relative aspect-[4/5] overflow-hidden border border-border/40 bg-neutral-950">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeImageIndex}
                  src={currentImg.src}
                  alt={`${drop.artifact.name} — ${currentImg.label}`}
                  initial={{ clipPath: "inset(0% 0% 0% 100%)", scale: 1.08 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE_CURTAIN }}
                  className="absolute inset-0 h-full w-full object-cover grayscale contrast-110"
                />
              </AnimatePresence>
              <span className="tech absolute bottom-4 left-4 bg-background/90 px-3 py-1 font-mono text-xs text-foreground">
                {currentImg.label}
              </span>
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                <span className="tech mr-1 font-mono text-[0.65rem] text-muted-foreground">
                  ÂNGULOS:
                </span>
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square w-16 shrink-0 cursor-pointer overflow-hidden border transition-all ${
                      activeImageIndex === idx
                        ? "border-foreground opacity-100"
                        : "border-border/40 opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      className="h-full w-full object-cover grayscale"
                    />
                    <span className="tech absolute bottom-0.5 right-0.5 bg-background/90 px-1 font-mono text-[0.55rem]">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:pl-4">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <span className="tech bg-background/90 px-2.5 py-1 font-mono text-xs font-bold text-foreground">
                  {drop.artifact.code}
                </span>
                <span className="tech font-mono text-xs text-muted-foreground">
                  {made > 0 ? `${made} UNIDADES TOTAIS` : "EDIÇÃO LIMITADA"}
                </span>
              </div>
              <h2 className="display-lg mt-3 text-3xl text-foreground sm:text-5xl">
                {drop.artifact.name}
              </h2>
              <p className="mt-4 font-display text-4xl font-bold text-foreground sm:text-5xl">
                {sold ? "ESGOTADO" : comingSoon ? "EM BREVE" : drop.artifact.price}
              </p>
              {comingSoon && (
                <p className="tech mt-1 font-mono text-[0.65rem] text-muted-foreground">
                  PREÇO E DATA REVELADOS NO LANÇAMENTO
                </p>
              )}
            </Reveal>

            {!sold && drop.artifact.sizes.length > 0 && (
              <Reveal delay={0.1} className="space-y-3 border-t border-border/40 pt-4">
                <div className="flex items-center justify-between">
                  <span className="tech font-mono text-xs font-bold text-foreground">
                    {comingSoon ? "TAMANHOS PREVISTOS:" : "TAMANHO:"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="tech cursor-pointer font-mono text-xs font-bold text-foreground hover:underline"
                  >
                    TABELA DE MEDIDAS →
                  </button>
                </div>
                <LayoutGroup>
                  <div className="flex flex-wrap gap-2">
                    {drop.artifact.sizes.map((s) => {
                      const active = size === s;
                      return (
                        <motion.button
                          key={s}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setSize(s)}
                          className={`tech relative flex min-h-[48px] min-w-[52px] cursor-pointer items-center justify-center border px-4 font-mono text-sm transition-colors duration-300 ${
                            active
                              ? "border-foreground font-bold text-background"
                              : "border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="drop-size-pill"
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
              </Reveal>
            )}

            <Reveal delay={0.15}>
              <dl className="space-y-2.5 border-t border-border/40 pt-4 font-mono text-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tech text-muted-foreground">MATÉRIA:</dt>
                  <dd className="tech text-right font-bold text-foreground">
                    {drop.artifact.fabric}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tech text-muted-foreground">MODELAGEM:</dt>
                  <dd className="tech text-right text-foreground">{drop.artifact.fit}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="tech text-muted-foreground">DISPONIBILIDADE:</dt>
                  <dd className="tech text-right font-bold text-foreground">
                    {sold
                      ? "ESGOTADO"
                      : made > 0 && remaining > 0
                        ? `${remaining} UNIDADES RESTANTES`
                        : "SEM REPOSIÇÃO"}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.2} className="space-y-3 border-t border-border/40 pt-4">
              {sold ? (
                <div className="border border-border/60 bg-card/20 p-5 text-center">
                  <p className="tech font-mono text-xs font-bold text-foreground">
                    ARQUIVADO — CAPÍTULO ESGOTADO
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Tiragem encerrada. Consulte registros no Arquivo.
                  </p>
                </div>
              ) : (
                <Magnetic strength={0.12} className="w-full">
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={comingSoon ? "AVISAR" : "COMPRAR"}
                    className="tech group relative flex min-h-[56px] w-full items-center justify-between overflow-hidden border border-foreground bg-foreground px-6 font-bold text-background"
                  >
                    <span className="absolute inset-0 origin-right scale-x-0 bg-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100" />
                    <span className="relative text-xs tracking-wider transition-colors duration-500 group-hover:text-foreground sm:text-sm">
                      {comingSoon
                        ? "ME AVISE NO LANÇAMENTO"
                        : `COMPRAR PELO WHATSAPP${size ? ` — TAM. ${size}` : ""}`}
                    </span>
                    <span className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-foreground">
                      →
                    </span>
                  </a>
                </Magnetic>
              )}
              {comingSoon && (
                <Link
                  to="/products"
                  data-cursor="LOJA"
                  className="tech flex min-h-[48px] w-full items-center justify-center border border-border/60 text-xs font-bold text-foreground transition-colors hover:border-foreground"
                >
                  VER PEÇAS JÁ À VENDA →
                </Link>
              )}
              <div className="flex items-center justify-between font-mono text-[0.65rem] text-muted-foreground">
                <span>{comingSoon ? "AVISO VIA WHATSAPP" : "ENVIO NACIONAL COM RASTREIO"}</span>
                <div className="flex items-center gap-1.5">
                  <Ouroboros className="h-3 w-3 text-muted-foreground" />
                  <span>PRODUÇÃO LIMITADA</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mt-14 border-y border-border/40 py-6 md:mt-24 md:py-8">
        <VelocityMarquee
          text={`DROP ${drop.number} — ${drop.name}`}
          baseVelocity={-1.6}
          className="font-display text-5xl uppercase leading-none text-foreground md:text-8xl"
        />
      </div>

      {/* ── TIRAGEM ──────────────────────────────────────────────────────── */}
      <section id="d-tiragem" className="bg-neutral-950 px-5 py-14 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <span className="tech font-mono text-xs text-muted-foreground">TIRAGEM & ESCASSEZ</span>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-6">
              {made > 0 ? (
                <>
                  <p className="font-mono text-4xl font-bold tracking-widest text-foreground md:text-6xl">
                    <CountUp to={claimed} /> / {String(made).padStart(3, "0")}
                  </p>
                  <AsciiBar ratio={progressRatio} />
                  <p className="tech font-mono text-xs font-bold tracking-wider text-foreground">
                    {String(sold ? 0 : remaining).padStart(2, "0")} ARTEFATOS RESTANTES
                  </p>
                </>
              ) : (
                <div className="space-y-3">
                  <SplitReveal
                    as="p"
                    text="Tiragem Estrita // Sem Reposição"
                    className="block font-display text-3xl uppercase text-foreground sm:text-5xl"
                  />
                  <p className="tech font-mono text-xs font-bold text-foreground">
                    PRODUÇÃO RESTRITA — CAPÍTULO EM FORMAÇÃO
                  </p>
                </div>
              )}
            </div>
            <Reveal delay={0.15} className="space-y-2 border-l border-border/40 pl-6 md:col-span-6">
              <p className="tech font-mono text-xs text-muted-foreground">REGRA DO CICLO</p>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {sold
                  ? "Este capítulo foi definitivamente encerrado e arquivado. Nenhuma unidade adicional será produzida."
                  : "Quando a tiragem chega ao fim, o capítulo é permanentemente arquivado. Peças SubVerse não possuem reposição."}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CAPÍTULOS NARRATIVOS ─────────────────────────────────────────── */}
      <Chapter id="d-conceito" index="I — CONCEITO" title="O conceito">
        <Reveal>
          <p className="font-display text-2xl leading-snug text-foreground md:text-4xl">
            {drop.concept}
          </p>
        </Reveal>
      </Chapter>

      <Chapter index="II — NARRATIVA" title="A história">
        <Reveal>
          <p className="leading-relaxed text-muted-foreground md:text-xl">{drop.story}</p>
        </Reveal>
        {images[1] && (
          <ParallaxImage
            src={images[1].src}
            alt={images[1].label}
            className="mt-10 aspect-[16/10] w-full bg-neutral-950"
            imgClassName="grayscale contrast-110"
          />
        )}
      </Chapter>

      <Chapter index="III — SÍMBOLO" title="O símbolo">
        <Reveal>
          <p className="leading-relaxed text-muted-foreground md:text-xl">{drop.symbol}</p>
        </Reveal>
      </Chapter>

      <Chapter index="IV — OUROBOROS" title="O ciclo em formação">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <Reveal className="relative h-32 w-32 shrink-0">
            <Ouroboros
              variant={drop.status === "ACTIVE" ? "forming" : "deteriorated"}
              className="spin-slow h-full w-full text-foreground/90"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="leading-relaxed text-muted-foreground md:text-xl">{drop.ouroboros}</p>
          </Reveal>
        </div>
      </Chapter>

      <Chapter id="d-processo" index="V — PROCESSO" title="O processo">
        <ol className="space-y-0">
          {drop.process.map((step, i) => (
            <li key={step} className="relative flex gap-6 py-6">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_CURTAIN }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-border"
              />
              <motion.span
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: EASE_EDITORIAL }}
                className="tech font-mono text-foreground"
              >
                0{i + 1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: 0.25 + i * 0.08, ease: EASE_EDITORIAL }}
                className="leading-relaxed text-muted-foreground md:text-lg"
              >
                {step}
              </motion.span>
            </li>
          ))}
        </ol>
      </Chapter>

      <div className="border-t border-border/40 px-5 py-12 md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-6">
          <Link
            to="/archive"
            data-cursor="ABRIR"
            className="tech link-underline font-mono text-xs font-bold"
          >
            CONSULTAR TODOS OS CAPÍTULOS ARQUIVADOS →
          </Link>
          <Link
            to="/products"
            data-cursor="LOJA"
            className="tech flex min-h-[48px] items-center border border-foreground bg-foreground px-6 text-xs font-bold text-background transition-colors hover:bg-background hover:text-foreground"
          >
            VER PEÇAS À VENDA →
          </Link>
        </div>
      </div>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}
