/**
 * SUBVERSE — Seções editoriais da Home: lookbook, portais e chamada final.
 * Fotos de rua em cor sobre a interface preto e branco: é esse contraste
 * que dá energia à página.
 */
import { Link } from "@tanstack/react-router";
import { motion, useTransform } from "motion/react";
import { useRef } from "react";
import heroEditorial from "@/assets/hero-editorial.webp";
import lookDuo from "@/assets/products/current/52f5dccc-8ade-4096-8417-9ee499709154.webp";
import lookNeon from "@/assets/products/current/45782495-a474-4e9e-a85a-0535a4da007a.webp";
import lookMoney from "@/assets/products/current/9f123f78-2b54-48cd-b850-665fa971ec4f.webp";
import lookRed from "@/assets/products/current/d5ec25d3-ea0d-4100-b5aa-5b0a05084405.webp";
import lookSkate from "@/assets/products/current/69308469-4b79-406f-866a-7ff31ad073a3.webp";
import lookSky from "@/assets/products/current/8f8401c0-9d8e-441e-ac58-cb6258f51395.webp";
import portalUniverse from "@/assets/products/current/abe54f20-74bb-412b-ad39-54122bdc60cb.webp";
import portalManifesto from "@/assets/products/current/4333ea2d-b2c0-403b-b025-2e6b6b2065dc.webp";
import finalSunset from "@/assets/products/current/1d040f67-cabf-46cc-86e2-a4feba5d7d46.webp";
import { useScrollProgress } from "@/components/motion/hooks";
import { Magnetic, ParallaxImage, SplitReveal } from "@/components/motion/primitives";
import { Reveal } from "@/components/site/Reveal";
import { activeDrop } from "@/data/drops";
import { buildWhatsAppUrl, getWhatsAppNotifyUrl } from "@/lib/whatsapp";

/* ─────────────────────────────── LOOKBOOK ──────────────────────────────── */

const LOOKS = [
  {
    src: lookDuo,
    alt: "Dupla em frente a mural colorido vestindo SubVerse",
    tile: "col-span-2 aspect-[4/5] md:col-span-5 md:row-span-2 md:aspect-[3/4]",
    speed: 0.1,
  },
  {
    src: lookNeon,
    alt: "Costas estampadas sob luz roxa",
    tile: "aspect-[3/4] md:col-span-4 md:mt-28 md:aspect-[4/5]",
    speed: 0.14,
  },
  {
    src: lookMoney,
    alt: "Estampa Money sob luz neon",
    tile: "aspect-[3/4] md:col-span-3 md:mt-56",
    speed: 0.18,
  },
  {
    src: lookRed,
    alt: "Retrato com luz vermelha",
    tile: "aspect-[3/4] md:col-span-3 md:-mt-6",
    speed: 0.12,
  },
  {
    src: lookSkate,
    alt: "Skatista em frente a grafite",
    tile: "aspect-[3/4] md:col-span-4 md:mt-10 md:aspect-[4/5]",
    speed: 0.16,
  },
  {
    src: lookSky,
    alt: "Dupla sentada sob céu azul",
    tile: "col-span-2 aspect-[16/11] md:col-span-5 md:mt-24",
    speed: 0.1,
  },
];

export function Lookbook() {
  const ref = useRef<HTMLElement>(null);
  const progress = useScrollProgress({ target: ref, offset: ["start end", "end start"] });
  const wordX = useTransform(progress, [0, 1], ["8%", "-42%"]);

  return (
    <section
      id="lookbook"
      ref={ref}
      className="relative overflow-hidden px-5 py-16 md:px-8 md:py-32"
    >
      {/* Letreiro gigante vazado deslizando por trás das fotos */}
      <motion.div
        aria-hidden="true"
        style={{ x: wordX }}
        className="pointer-events-none absolute left-0 top-[38%] whitespace-nowrap font-display text-[34vw] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] md:text-[24vw]"
      >
        SUBVERSE SUBVERSE
      </motion.div>

      <div className="relative mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="tech block font-mono text-xs text-muted-foreground">
              LOOKBOOK — DIRETO DA RUA
            </span>
            <SplitReveal
              as="h2"
              text="Vestido pela rua."
              className="display-xl mt-3 block text-foreground"
            />
          </div>
          <Reveal delay={0.2} className="max-w-sm space-y-4 md:pb-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Fotografado no concreto, no grafite e na madrugada. Peças pesadas, corte oversized e
              nenhuma pose de catálogo.
            </p>
            <Link
              to="/products"
              data-cursor="LOJA"
              className="tech link-underline inline-block text-xs font-bold text-foreground"
            >
              VER TODAS AS PEÇAS →
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 items-start gap-3 md:mt-16 md:grid-cols-12 md:gap-6">
          {LOOKS.map((look, i) => (
            <Link
              key={look.src}
              to="/products"
              data-cursor="VER"
              className={`group relative block overflow-hidden bg-neutral-900 ${look.tile}`}
            >
              <ParallaxImage
                src={look.src}
                alt={look.alt}
                speed={look.speed}
                className="h-full w-full"
                imgClassName="transition-[filter] duration-700 group-hover:brightness-110"
              />
              <span className="tech pointer-events-none absolute left-3 top-3 bg-background/85 px-2 py-1 font-mono text-[0.65rem] font-bold text-foreground">
                LOOK 0{i + 1}
              </span>
              <span className="tech pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-foreground px-3 py-2.5 font-mono text-[0.65rem] font-bold text-background transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                VER PEÇAS <span>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── PRÓXIMO DROP ────────────────────────────── */

/** Prévia enxuta do próximo capítulo: 3 peças, "em breve" e aviso pelo WhatsApp. */
export function NextDrop() {
  const pieces = activeDrop.pieces ?? [];
  const dropName = `DROP ${activeDrop.number} — ${activeDrop.name}`;
  const notify = getWhatsAppNotifyUrl({ pieceName: "todas as peças", dropName });

  return (
    <section id="proximo-drop" className="py-16 md:py-28">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="tech inline-flex items-center gap-2 font-mono text-xs">
              <span className="whitespace-nowrap bg-foreground px-2 py-0.5 font-bold text-background">
                EM BREVE
              </span>
              <span className="text-muted-foreground">PRÓXIMO DROP — CAPÍTULO I</span>
            </span>
            <SplitReveal
              as="h2"
              text="Peças do capítulo I"
              className="display-lg mt-3 block text-4xl text-foreground sm:text-6xl md:text-7xl"
            />
          </div>
          <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row md:pb-2">
            <a
              href={notify}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="AVISAR"
              className="tech flex min-h-[52px] items-center justify-center border border-foreground bg-foreground px-6 text-xs font-bold tracking-wider text-background transition-colors hover:bg-background hover:text-foreground"
            >
              ME AVISE NO LANÇAMENTO
            </a>
            <Link
              to="/drops/$slug"
              params={{ slug: activeDrop.slug }}
              data-cursor="LER"
              className="tech flex min-h-[52px] items-center justify-center border border-border/60 px-6 text-xs font-bold tracking-wider text-foreground transition-colors hover:border-foreground"
            >
              VER O CAPÍTULO →
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Celular: carrossel de arrastar · desktop: 3 colunas */}
      <div className="mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 scrollbar-none md:mx-auto md:mt-14 md:grid md:max-w-[1600px] md:grid-cols-3 md:gap-6 md:overflow-visible md:px-8">
        {pieces.map((piece, i) => (
          <Reveal
            key={piece.id}
            delay={i * 0.08}
            className="w-[76vw] shrink-0 snap-start md:w-auto"
          >
            <Link
              to="/drops/$slug"
              params={{ slug: activeDrop.slug }}
              data-cursor="VER"
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900">
                <img
                  src={piece.image}
                  alt={`${piece.name} — ${piece.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <span className="tech absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[0.65rem] font-bold text-foreground">
                  {piece.code}
                </span>
                <span className="tech absolute bottom-3 left-3 whitespace-nowrap bg-foreground px-2 py-1 font-mono text-[0.65rem] font-bold text-background">
                  EM BREVE
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3 pt-4">
                <h3 className="font-display text-2xl uppercase leading-tight text-foreground">
                  {piece.name}
                </h3>
                <span className="tech shrink-0 font-mono text-[0.65rem] text-muted-foreground">
                  {piece.weight}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{piece.subtitle.toLowerCase()}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ──────────────────────────────── PORTAIS ──────────────────────────────── */

const PORTALS = [
  {
    to: "/universe" as const,
    index: "01 — PILARES",
    title: "O Universo",
    body: "Subverso, Subversão e Ouroboros.",
    cta: "ENTRAR",
    image: portalUniverse,
  },
  {
    to: "/manifesto" as const,
    index: "02 — POSTULADO",
    title: "O Manifesto",
    body: "Não é sobre o que você veste.",
    cta: "LER",
    image: portalManifesto,
  },
  {
    to: "/archive" as const,
    index: "03 — REGISTROS",
    title: "O Arquivo",
    body: "Capítulos encerrados e tiragens extintas.",
    cta: "ABRIR",
    image: heroEditorial,
  },
];

export function Portals() {
  return (
    <section id="universo" className="px-5 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <span className="tech block font-mono text-xs text-muted-foreground">ALÉM DA ROUPA</span>
        <SplitReveal
          as="h2"
          text="Entre no universo."
          className="display-lg mt-3 block text-4xl text-foreground sm:text-6xl md:text-7xl"
        />

        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
          {PORTALS.map((p, i) => (
            <Reveal key={p.to} delay={i * 0.08}>
              <Link
                to={p.to}
                data-cursor={p.cta}
                className="group relative flex h-[230px] flex-col justify-end overflow-hidden bg-neutral-900 p-5 md:h-[460px] md:p-7"
              >
                <img
                  src={p.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.45] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="relative">
                  <span className="tech block font-mono text-[0.65rem] text-white/70">
                    {p.index}
                  </span>
                  <h3 className="mt-2 font-display text-4xl uppercase leading-none text-white md:text-6xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/75 md:text-sm">{p.body}</p>
                  <span className="tech mt-4 flex items-center gap-3 text-xs font-bold text-white">
                    {p.cta}
                    <span className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-16" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── CHAMADA FINAL ───────────────────────────── */

export function FinalCta() {
  const whatsapp = buildWhatsAppUrl("Olá, SubVerse! Vim pelo site e quero saber mais das peças.");
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden border-t border-border/40 md:min-h-[92svh]">
      <div className="absolute inset-0">
        <ParallaxImage
          src={finalSunset}
          alt="SubVerse no fim de tarde, de costas para a câmera"
          speed={0.14}
          reveal={false}
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-12 md:px-8 md:pb-20">
        <span className="tech block font-mono text-xs text-white/70">SUBVERSE — SÃO PAULO</span>
        <SplitReveal
          as="h2"
          text="Vista o que você se torna."
          className="display-xl mt-3 block max-w-[12ch] text-white"
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Magnetic strength={0.25}>
            <Link
              to="/products"
              data-cursor="LOJA"
              className="tech flex min-h-[56px] items-center justify-center gap-3 border border-white bg-white px-8 text-sm font-bold tracking-[0.2em] text-black transition-colors hover:bg-transparent hover:text-white"
            >
              VER LOJA →
            </Link>
          </Magnetic>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="FALAR"
            className="tech flex min-h-[56px] items-center justify-center border border-white/70 px-8 text-sm font-bold tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            FALAR NO WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
}
