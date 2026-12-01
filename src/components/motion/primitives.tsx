import { useReducedMotionSafe } from "./reducedMotion";
/**
 * SUBVERSE — Primitivas de motion editorial.
 * Tudo aqui respeita prefers-reduced-motion e degrada para conteúdo estático.
 */
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type MotionValue,
} from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { Ouroboros } from "@/components/Ouroboros";
import { EASE_CURTAIN, EASE_EDITORIAL, useMediaQuery, useScrollProgress } from "./hooks";
import { useScrollTo } from "./lenis";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ─────────────────────────────── SplitReveal ────────────────────────────── */

/**
 * Título revelado palavra por palavra (ou letra por letra) por máscara.
 * Leitores de tela recebem o texto inteiro via aria-label.
 */
export function SplitReveal({
  text,
  as: Tag = "span",
  by = "word",
  className,
  delay = 0,
  stagger,
  trigger = "view",
}: {
  text: string;
  as?: ElementType;
  by?: "word" | "char";
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "view" | "mount";
}) {
  const reduce = useReducedMotionSafe();
  const words = text.split(" ");
  const step = stagger ?? (by === "char" ? 0.028 : 0.07);
  let index = 0;

  // Observa o título inteiro: cada palavra começa escondida dentro da máscara
  // (overflow-hidden), então observá-las individualmente nunca dispararia.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const active = trigger === "mount" || inView;

  const hidden = reduce ? { opacity: 0 } : { y: "110%", rotate: 4 };
  const shown = reduce ? { opacity: 1 } : { y: "0%", rotate: 0 };

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {(by === "char" ? Array.from(word) : [word]).map((piece, pi) => {
            const i = index++;
            return (
              <span key={pi} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <motion.span
                  key={reduce ? "reduced" : "full"}
                  className="inline-block origin-bottom-left"
                  initial={hidden}
                  animate={active ? shown : hidden}
                  transition={{ duration: 0.95, delay: delay + i * step, ease: EASE_EDITORIAL }}
                >
                  {piece}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

/* ─────────────────────────────── ParallaxImage ───────────────────────────── */

/**
 * Foto com revelação por cortina (clip-path) ao entrar na tela e
 * parallax interno enquanto rola.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  speed = 0.12,
  reveal = true,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  reveal?: boolean;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const scrollYProgress = useScrollProgress({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);

  return (
    <motion.div
      key={reduce ? "reduced" : "full"}
      ref={ref}
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={reveal && !reduce ? { clipPath: "inset(100% 0% 0% 0%)" } : false}
      whileInView={reveal && !reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 1.2, ease: EASE_CURTAIN }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? {} : { y, scale: 1 + speed * 2.2 }}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName ?? ""}`}
      />
    </motion.div>
  );
}

/* ───────────────────────────────── Pinned ───────────────────────────────── */

/**
 * Seção "travada": o conteúdo fica fixo na tela enquanto o scroll
 * avança por `height`, e o progresso (0→1) controla a animação.
 */
export function Pinned({
  height = "300vh",
  className,
  stickyClassName,
  children,
  id,
}: {
  height?: string;
  className?: string;
  stickyClassName?: string;
  children: (progress: MotionValue<number>) => ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} id={id} className={`relative ${className ?? ""}`} style={{ height }}>
      <div className={`sticky top-0 h-[100svh] overflow-hidden ${stickyClassName ?? ""}`}>
        {children(scrollYProgress)}
      </div>
    </section>
  );
}

/* ──────────────────────────────── ScrubWords ─────────────────────────────── */

function ScrubWord({
  word,
  progress,
  range,
  hard,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  hard: boolean;
}) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const y = useTransform(progress, range, ["0.25em", "0em"]);
  // Modo duro: a palavra liga de uma vez (sem fade, blur ou deslocamento)
  const hardOpacity = useTransform(progress, (v) => (v >= range[0] ? 1 : 0.12));
  return (
    <motion.span
      style={hard ? { opacity: hardOpacity } : { opacity, y }}
      className="inline-block will-change-transform"
    >
      {word}&nbsp;
    </motion.span>
  );
}

/** Frase que "acende" palavra por palavra conforme o progresso do scroll. */
export function ScrubWords({
  text,
  progress,
  range,
  className,
  hard = false,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
  /** Liga cada palavra de uma vez, sem transição suave. */
  hard?: boolean;
}) {
  const reduce = useReducedMotionSafe();
  const words = text.split(" ");
  const [start, end] = range;
  const span = (end - start) / words.length;
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <ScrubWord
          key={i}
          word={w}
          progress={progress}
          range={[start + i * span, start + (i + 1) * span]}
          hard={hard}
        />
      ))}
    </span>
  );
}

/* ───────────────────────────── HorizontalScroll ─────────────────────────── */

/**
 * Galeria horizontal: no desktop a seção trava e o scroll vertical
 * move os itens para o lado. No celular vira um carrossel de swipe.
 */
export function HorizontalScroll({
  children,
  header,
  className,
  id,
}: {
  children: ReactNode;
  header?: (progress: MotionValue<number>) => ReactNode;
  className?: string;
  id?: string;
}) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotionSafe();
  const pinned = isDesktop && !reduce;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useIsoLayoutEffect(() => {
    if (!pinned) return;
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const scrollYProgress = useScrollProgress({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  if (!pinned) {
    return (
      <section ref={sectionRef} id={id} className={`relative py-16 ${className ?? ""}`}>
        {header?.(scrollYProgress)}
        <div className="mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 scrollbar-none md:scroll-px-8 md:px-8">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative ${className ?? ""}`}
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16">
        {header?.(scrollYProgress)}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="mt-10 flex w-max gap-8 px-8 will-change-transform"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────────── VelocityMarquee ──────────────────────────── */

/** Faixa de texto infinita cuja velocidade e direção seguem o scroll. */
export function VelocityMarquee({
  text,
  baseVelocity = -2,
  className,
}: {
  text: string;
  baseVelocity?: number;
  className?: string;
}) {
  const reduce = useReducedMotionSafe();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  // Só anima enquanto a faixa está visível
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useInView(rootRef, { margin: "10% 0px" });

  useAnimationFrame((_, delta) => {
    if (reduce || !visible) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const items = Array.from({ length: 4 });
  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden whitespace-nowrap select-none ${className ?? ""}`}
    >
      <motion.div style={{ x }} className="flex w-max flex-nowrap">
        {items.map((_, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em]"
            aria-hidden={i > 0}
          >
            <span>{text}</span>
            <Ouroboros className="h-[0.6em] w-[0.6em] shrink-0 opacity-60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────── Magnetic ───────────────────────────────── */

/** Puxa levemente o elemento na direção do mouse (só desktop). */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className ?? ""}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────────── ScrollProgressBar ────────────────────────── */

/** Linha fina no topo indicando quanto da página já foi lido. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-foreground"
    />
  );
}

/* ─────────────────────────────── ChapterNav ─────────────────────────────── */

/**
 * Índice lateral de capítulos (desktop): mostra onde a pessoa está
 * e permite pular direto para qualquer seção.
 */
export function ChapterNav({ chapters }: { chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id ?? "");
  const scrollTo = useScrollTo();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const c of chapters) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <nav
      aria-label="Capítulos da página"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {chapters.map((c, i) => {
        const isActive = c.id === active;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => scrollTo(`#${c.id}`, 0)}
            className="group flex cursor-pointer items-center gap-3 text-foreground"
          >
            <span
              className={`tech text-[0.6rem] tracking-[0.2em] transition-all duration-500 ${
                isActive
                  ? "opacity-100"
                  : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
              }`}
            >
              {c.label}
            </span>
            <span className="tech w-5 text-right text-[0.6rem] opacity-60">0{i + 1}</span>
            <span
              className={`block h-px bg-foreground transition-all duration-500 ${isActive ? "w-10" : "w-4 opacity-40"}`}
            />
          </button>
        );
      })}
    </nav>
  );
}
