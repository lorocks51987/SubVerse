import { useEffect, useState } from "react";

/**
 * SUBVERSE — política de movimento.
 *
 * Decisão da marca: as animações de conteúdo (giro e zoom do Ouroboros,
 * textos surgindo, cenas do scroll) aparecem para TODOS. Muitos Windows vêm
 * com "efeitos de animação" desligados, o que faria o site parecer parado.
 *
 * Para quem pede menos movimento no sistema, desligamos só o que pode
 * incomodar: scroll suave (Lenis), cursor próprio e cortina entre páginas.
 * Esses pontos usam `prefersReducedMotion()` / `useComfortReducedMotion()`.
 *
 * Em desenvolvimento, `localStorage.setItem("sv-force-motion", "1")` força o
 * motion completo mesmo com o sistema em movimento reduzido (para testes).
 */
const QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (import.meta.env.DEV && window.localStorage.getItem("sv-force-motion") === "1") return false;
  } catch {
    // localStorage indisponível (modo privado etc.) — segue a preferência do sistema
  }
  return window.matchMedia(QUERY).matches;
}

/**
 * Animações de conteúdo: sempre ligadas (ver política acima). Mantido como
 * ponto único caso a marca queira voltar a respeitar a preferência do sistema.
 */
export function useReducedMotionSafe(): boolean {
  return false;
}

/** Preferência real do sistema, segura para SSR (começa em false). */
export function useComfortReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setReduce(prefersReducedMotion());
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}
