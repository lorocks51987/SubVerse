import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import heroEditorial from "@/assets/hero-editorial.webp";
import { Ouroboros } from "@/components/Ouroboros";
import { GlitchDecryptText } from "@/components/reactbits/GlitchDecryptText";
import {
  ChapterNav,
  HorizontalScroll,
  Magnetic,
  ParallaxImage,
  Pinned,
  ScrubWords,
  SplitReveal,
  VelocityMarquee,
} from "@/components/motion/primitives";
import { EASE_EDITORIAL, useMediaQuery, useScrollProgress } from "@/components/motion/hooks";
import { FinalCta, Lookbook, Portals } from "@/components/site/HomeSections";
import { ProductDropShowcase } from "@/components/site/ProductDropShowcase";
import { Reveal } from "@/components/site/Reveal";
import { SizeGuideModal } from "@/components/site/SizeGuideModal";
import { activeDrop } from "@/data/drops";
import { currentProducts, type Product } from "@/data/products";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SUBVERSE — Para os que não se encaixam" },
      {
        name: "description",
        content:
          "SubVerse é um universo underground brasileiro de streetwear. Não é sobre o que você veste, é sobre o que você se torna.",
      },
      { property: "og:title", content: "SUBVERSE — Para os que não se encaixam" },
      {
        property: "og:description",
        content:
          "Marca brasileira de streetwear underground. Ciclo, ruptura e transformação sob o símbolo do Ouroboros.",
      },
    ],
  }),
  component: Home,
});

const CHAPTERS = [
  { id: "inicio", label: "INÍCIO" },
  { id: "pecas", label: "PEÇAS" },
  { id: "lookbook", label: "LOOKBOOK" },
  { id: "manifesto", label: "MANIFESTO" },
  { id: "drop", label: "DROP 001" },
  { id: "universo", label: "UNIVERSO" },
];

function Home() {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const pieces = activeDrop.pieces ?? [];

  return (
    <div className="concrete-surface">
      <ChapterNav chapters={CHAPTERS} />

      <Hero />

      <ProductsGallery />

      <Lookbook />

      <Pinned
        id="manifesto"
        height="340vh"
        mobileHeight="250vh"
        className="border-t border-border/40"
      >
        {(progress) => <ManifestoScene progress={progress} />}
      </Pinned>

      <Pinned id="drop" height="260vh" mobileHeight="190vh">
        {(progress) => <DropScene progress={progress} />}
      </Pinned>

      {/* Peças do próximo drop (Em breve) */}
      <section className="border-t border-border/40 px-5 py-14 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-4 border-b border-border/40 pb-6 sm:flex-row sm:pb-8 sm:items-end">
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
                className="display-lg mt-3 block text-4xl text-foreground sm:text-6xl"
              />
            </div>
            <Link
              to="/drops/$slug"
              params={{ slug: "001" }}
              data-cursor="LER"
              className="tech link-underline font-mono text-xs font-bold text-foreground"
            >
              VER NARRATIVA DO DROP →
            </Link>
          </div>
          <div className="mt-6 md:mt-14">
            <ProductDropShowcase
              pieces={pieces}
              onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
              dropName="DROP 001 — MOLDADOS"
              comingSoon
            />
          </div>
        </div>
      </section>

      {/* Faixa invertida: momento de contraste */}
      <div className="bg-foreground py-5 text-background md:py-8 [&_img]:invert">
        <VelocityMarquee
          text="PARA OS QUE NÃO SE ENCAIXAM"
          className="font-display text-6xl uppercase leading-none md:text-[9rem]"
        />
      </div>

      <Portals />

      <FinalCta />

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}

/* ─────────────────────────────────── HERO ──────────────────────────────────── */

function Hero() {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress({ target: ref, offset: ["start start", "end end"] });

  // Hero original, polido:
  // Fase 1 (0 → 0.45): cobra gira e cresce devagar, título 100% legível
  // Fase 2 (0.45 → 1): zoom alto para o meio da cobra até ela atravessar a tela e sumir
  const ringScale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    reduce ? [1, 1, 1] : [1, 1.25, 3.2],
  );
  // O giro é controlado só pelo scroll (parada, a cobra fica imóvel)
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.55, 0.95], [0.95, 0.85, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.45, 0.75], reduce ? [0, 0, 0] : [0, 0, -40]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.45, 0.7], [1, 1, 0]);

  // Parallax sutil com o mouse (desktop)
  const mx = useSpring(0, { stiffness: 35, damping: 28 });
  const my = useSpring(0, { stiffness: 35, damping: 28 });
  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 14);
      my.set((e.clientY / window.innerHeight - 0.5) * 14);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, mx, my]);

  return (
    <section id="inicio" ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-background px-5">
        {/* Brilho suave atrás da cobra */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: glowOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.03)_38%,transparent_65%)]"
        />

        {/* Ouroboros — gira e dá zoom no meio dele */}
        <motion.div
          style={{ scale: ringScale, rotate: ringRotate, opacity: ringOpacity, x: mx, y: my }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <Ouroboros
            variant="intact"
            className="h-full w-full text-foreground"
            strokeWidth={0.75}
          />
        </motion.div>

        {/* Título */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <motion.h1
            aria-label="SUBVERSE"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease: EASE_EDITORIAL }}
            className="select-none font-display text-[clamp(3.5rem,17vw,15rem)] font-bold uppercase leading-[0.82] tracking-tight text-foreground"
          >
            <GlitchDecryptText
              text="SUBVERSE"
              className="font-display text-[clamp(3.5rem,17vw,15rem)] font-bold uppercase leading-[0.82] tracking-tight text-foreground"
              speed={65}
              duration={2200}
              stagger={200}
              autoStart
              triggerOnHover={false}
              loop={false}
            />
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.85, ease: EASE_EDITORIAL }}
            className="mt-6 inline-flex items-center border border-border/60 bg-neutral-950/90 px-4 py-1.5"
          >
            <p className="tech font-mono text-xs font-bold uppercase tracking-[0.22em] text-foreground sm:text-sm md:text-base">
              Para os que não se encaixam.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.85, ease: EASE_EDITORIAL }}
            className="mt-10"
          >
            <Magnetic strength={0.35}>
              <Link
                to="/products"
                data-cursor="LOJA"
                className="tech group flex min-h-[54px] items-center gap-3 border border-foreground bg-foreground px-8 py-4 text-sm font-bold tracking-[0.2em] text-background transition-colors hover:bg-background hover:text-foreground"
              >
                VER PEÇAS
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 pb-[env(safe-area-inset-bottom)] sm:bottom-10"
        >
          <div className="h-5 w-px animate-pulse bg-gradient-to-b from-foreground/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────── PEÇAS À VENDA (HORIZONTAL) ────────────────────────── */

function ProductsGallery() {
  return (
    <HorizontalScroll
      id="pecas"
      className="border-t border-border/40 bg-background"
      header={(progress) => (
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-6 px-5 md:px-8">
          <div>
            <span className="tech block font-mono text-xs text-muted-foreground">
              DISPONÍVEL AGORA — ENVIO PARA TODO O BRASIL
            </span>
            <SplitReveal
              as="h2"
              text="Peças à venda"
              className="display-lg mt-2 block text-4xl text-foreground sm:text-6xl lg:text-7xl"
            />
          </div>
          <div className="flex items-center gap-8">
            <GalleryProgress progress={progress} total={currentProducts.length} />
            <Link
              to="/products"
              data-cursor="LOJA"
              className="tech link-underline text-xs font-bold text-foreground"
            >
              VER LOJA COMPLETA →
            </Link>
          </div>
        </div>
      )}
    >
      {currentProducts.map((product, i) => (
        <GalleryCard key={product.id} product={product} index={i} />
      ))}
      <Link
        to="/products"
        data-cursor="LOJA"
        className="group relative flex w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden border border-border/60 p-6 sm:w-[44vw] lg:w-[calc(46svh*0.75)]"
      >
        <span className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
        <span className="tech relative font-mono text-xs text-muted-foreground transition-colors duration-500 group-hover:text-background">
          CATÁLOGO COMPLETO
        </span>
        <Ouroboros className="spin-slow relative mx-auto my-10 h-24 w-24 text-foreground transition-colors duration-500 group-hover:text-background" />
        <span className="display-lg relative text-4xl text-foreground transition-colors duration-500 group-hover:text-background">
          Ver a loja →
        </span>
      </Link>
    </HorizontalScroll>
  );
}

function GalleryProgress({ progress, total }: { progress: MotionValue<number>; total: number }) {
  const current = useTransform(progress, (v) => `0${Math.min(total, Math.floor(v * total) + 1)}`);
  return (
    <div className="tech hidden items-center gap-3 font-mono text-xs text-muted-foreground lg:flex">
      <motion.span className="text-foreground">{current}</motion.span>
      <span className="relative block h-px w-32 bg-border">
        <motion.span
          style={{ scaleX: progress }}
          className="absolute inset-0 origin-left bg-foreground"
        />
      </span>
      <span>0{total}</span>
    </div>
  );
}

function GalleryCard({ product, index }: { product: Product; index: number }) {
  const front = product.images[0]?.src;
  return (
    <Link
      to="/products"
      search={{ peca: product.id }}
      data-cursor="COMPRAR"
      className="group block w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[calc(46svh*0.75)]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-950">
        <img
          src={front}
          alt={`${product.name} — ${product.subtitle}`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <span className="tech absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] font-bold text-foreground">
          0{index + 1}
        </span>
        <span className="tech absolute bottom-3 right-3 bg-background/90 px-2 py-1 font-mono text-[0.6rem] text-muted-foreground">
          {product.weight}
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-3 pt-4">
        <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-foreground sm:text-2xl">
          {product.name}
        </h3>
        <span className="font-display text-lg font-bold text-foreground">{product.price}</span>
      </div>
      <p className="tech mt-1 font-mono text-[0.65rem] text-muted-foreground">{product.subtitle}</p>
      <span className="tech relative mt-4 flex min-h-[44px] items-center justify-center overflow-hidden border border-foreground text-[0.7rem] font-bold text-foreground">
        <span className="absolute inset-0 origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
        <span className="relative transition-colors duration-500 group-hover:text-background">
          COMPRAR
        </span>
      </span>
    </Link>
  );
}

/* ───────────────────────────── MANIFESTO (PINNED SCRUB) ─────────────────────────── */

function ManifestoScene({ progress }: { progress: MotionValue<number> }) {
  // Frase 1: surge palavra por palavra e sai deslizando para cima
  const lineAOpacity = useTransform(progress, [0, 0.3, 0.38], [1, 1, 0]);
  const lineAY = useTransform(progress, [0.3, 0.38], ["-50%", "-75%"]);
  const lineARule = useTransform(progress, [0, 0.08], [0, 1]);
  // Frase 2: entra pela direita, como no manifesto original
  const lineBOpacity = useTransform(progress, [0.34, 0.4, 0.64, 0.72], [0, 1, 1, 0]);
  const lineBY = useTransform(progress, [0.34, 0.4, 0.64, 0.72], ["-35%", "-50%", "-50%", "-75%"]);
  const lineBRule = useTransform(progress, [0.36, 0.44], [0, 1]);
  // Axioma: Ouroboros girando ao lado do texto
  const axiomOpacity = useTransform(progress, [0.7, 0.8], [0, 1]);
  const axiomY = useTransform(progress, [0.7, 0.82], ["-40%", "-50%"]);
  const ringRotate = useTransform(progress, [0.7, 1], [-90, 90]);
  const ringScale = useTransform(progress, [0.7, 0.85], [0.7, 1]);
  const step = useTransform(progress, (v): string => (v < 0.36 ? "01" : v < 0.7 ? "02" : "03"));

  const lineClass =
    "font-display text-5xl leading-[0.9] text-foreground sm:text-7xl md:text-8xl lg:text-[8rem]";

  return (
    <div className="relative h-full px-5 md:px-8">
      {/* Cabeçalho técnico */}
      <div className="tech absolute inset-x-5 top-24 flex items-center justify-between font-mono text-xs text-muted-foreground md:inset-x-8">
        <span className="flex items-center gap-3">
          MANIFESTO
          <span className="h-px w-10 bg-border" />
          <motion.span className="text-foreground">{step}</motion.span>
          <span>/ 03</span>
        </span>
        <span className="hidden sm:inline">SUBVERSE — POSTULADO</span>
      </div>

      <div className="relative mx-auto h-full w-full max-w-[1600px] xl:pr-44">
        {/* 01 — O molde */}
        <motion.div
          style={{ opacity: lineAOpacity, y: lineAY }}
          className="absolute inset-x-0 top-1/2 max-w-5xl"
        >
          <motion.span
            style={{ scaleX: lineARule }}
            className="mb-6 block h-px w-16 origin-left bg-foreground/60"
          />
          <p className={lineClass}>
            <ScrubWords
              text="Você foi ensinado a caber."
              progress={progress}
              range={[0.02, 0.24]}
            />
            <span className="animate-pulse font-light text-foreground/70">_</span>
          </p>
        </motion.div>

        {/* 02 — A ruptura */}
        <motion.div
          style={{ opacity: lineBOpacity, y: lineBY }}
          className="absolute inset-x-0 top-1/2 ml-auto max-w-5xl text-right"
        >
          <motion.span
            style={{ scaleX: lineBRule }}
            className="mb-6 ml-auto block h-px w-16 origin-right bg-foreground/60"
          />
          <p className={lineClass}>
            <ScrubWords
              text="Mas nem todo mundo foi feito para caber."
              progress={progress}
              range={[0.4, 0.62]}
            />
          </p>
        </motion.div>

        {/* 03 — O axioma */}
        <motion.div
          style={{ opacity: axiomOpacity, y: axiomY }}
          className="absolute inset-x-0 top-1/2 flex flex-col items-start gap-8 border-t border-border/40 pt-10 md:flex-row md:items-center md:gap-16"
        >
          <motion.div
            style={{ rotate: ringRotate, scale: ringScale }}
            className="h-20 w-20 shrink-0 md:h-32 md:w-32"
          >
            <Ouroboros variant="intact" className="h-full w-full text-foreground/85" />
          </motion.div>
          <div className="space-y-6">
            <h2 className="display-lg text-4xl leading-[0.98] sm:text-5xl md:text-7xl">
              <ScrubWords
                text="Não é sobre o que você veste."
                progress={progress}
                range={[0.74, 0.84]}
                className="block text-foreground"
              />
              <ScrubWords
                text="É sobre o que você se torna."
                progress={progress}
                range={[0.82, 0.92]}
                className="mt-2 block text-muted-foreground"
              />
            </h2>
            <Link
              to="/manifesto"
              data-cursor="LER"
              className="tech link-underline inline-block text-xs font-bold text-foreground transition-transform duration-300 hover:translate-x-1"
            >
              LER O MANIFESTO COMPLETO →
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Barra de progresso no rodapé */}
      <div className="absolute inset-x-5 bottom-8 h-px bg-border md:inset-x-8">
        <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-foreground/80" />
      </div>
    </div>
  );
}

/* ───────────────────────────── DROP 001 (IMAGEM EXPANDINDO) ─────────────────────── */

function DropScene({ progress }: { progress: MotionValue<number> }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const clipPath = useTransform(
    progress,
    [0, 0.6],
    isDesktop
      ? ["inset(24% 34% 24% 34%)", "inset(0% 0% 0% 0%)"]
      : ["inset(28% 12% 28% 12%)", "inset(0% 0% 0% 0%)"],
  );
  const imgScale = useTransform(progress, [0, 0.6], [1.3, 1]);
  const leftX = useTransform(progress, [0, 0.55], ["0vw", "-55vw"]);
  const rightX = useTransform(progress, [0, 0.55], ["0vw", "55vw"]);
  const titleOpacity = useTransform(progress, [0.4, 0.58], [1, 0]);
  const captionOpacity = useTransform(progress, [0.62, 0.78], [0, 1]);
  const captionY = useTransform(progress, [0.62, 0.78], [30, 0]);
  const shade = useTransform(progress, [0.5, 0.9], [0, 0.55]);

  return (
    <div className="relative h-full w-full">
      <motion.div
        style={{ clipPath }}
        className="absolute inset-0 overflow-hidden will-change-[clip-path]"
      >
        <motion.img
          src={heroEditorial}
          alt="Editorial do Drop 001 — Moldados"
          loading="lazy"
          style={{ scale: imgScale }}
          className="h-full w-full object-cover grayscale contrast-110"
        />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-black" />
      </motion.div>

      <motion.div
        style={{ opacity: titleOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <h2 className="display-xl flex text-white" aria-label="Moldados">
          <motion.span style={{ x: leftX }} aria-hidden="true">
            MOL
          </motion.span>
          <motion.span style={{ x: rightX }} aria-hidden="true">
            DADOS
          </motion.span>
        </h2>
      </motion.div>

      <div className="tech absolute left-5 top-24 flex items-center gap-2 font-mono text-xs md:left-8">
        <span className="whitespace-nowrap bg-foreground px-2 py-0.5 font-bold text-background">
          EM BREVE
        </span>
        <span className="text-white">DROP 001 — CAPÍTULO I</span>
      </div>

      <motion.div
        style={{ opacity: captionOpacity, y: captionY }}
        className="absolute inset-x-5 bottom-10 flex flex-col gap-6 md:inset-x-8 md:bottom-14 md:flex-row md:items-end md:justify-between"
      >
        <p className="display-lg max-w-[16ch] text-4xl leading-[0.95] text-white sm:text-6xl">
          Subversivos não nascem prontos. São moldados.
        </p>
        <Link
          to="/drops/$slug"
          params={{ slug: "001" }}
          data-cursor="ENTRAR"
          className="tech flex min-h-[48px] items-center self-start border border-white px-6 text-xs font-bold tracking-wider text-white transition-colors hover:bg-white hover:text-black md:self-auto"
        >
          ENTRAR NO CAPÍTULO I →
        </Link>
      </motion.div>
    </div>
  );
}
