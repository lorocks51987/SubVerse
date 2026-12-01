import { useReducedMotionSafe } from "@/components/motion/reducedMotion";
import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Easing editorial padrão da SubVerse.
 * Curva analógica — entrada acelerada, chegada suave.
 */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Reveal: Fade-in + deslizamento vertical sutil.
 * Uso: textos de suporte, parágrafos, metadados.
 */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotionSafe();

  return (
    <motion.div
      key={shouldReduceMotion ? "reduced" : "full"}
      className={className}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ClipReveal: Revelação por corte — sensação de impressão física.
 * Uso: títulos de seção, cabeçalhos editoriais.
 */
export function ClipReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotionSafe();

  return (
    <motion.div
      key={shouldReduceMotion ? "reduced" : "full"}
      className={className}
      initial={
        shouldReduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 8 }
      }
      whileInView={
        shouldReduceMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }
      }
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * LineReveal: Linha horizontal sendo desenhada da esquerda para a direita.
 * Sensação de traço físico, impresso, analógico.
 * Uso: divisores de seção, separadores de hierarquia.
 */
export function LineReveal({
  delay = 0,
  className,
  fromRight = false,
}: {
  delay?: number;
  className?: string;
  fromRight?: boolean;
}) {
  const shouldReduceMotion = useReducedMotionSafe();

  return (
    <motion.div
      key={shouldReduceMotion ? "reduced" : "full"}
      className={"h-px bg-border " + (className ?? "")}
      initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 1 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      style={{ transformOrigin: fromRight ? "right" : "left" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    />
  );
}
