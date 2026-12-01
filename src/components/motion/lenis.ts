/**
 * SUBVERSE — Acesso à instância do Lenis (scroll suave) e utilidades de scroll.
 */
import type Lenis from "lenis";
import { createContext, useContext, useEffect } from "react";

export const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/** Trava o scroll da página (modais, menu mobile) — com e sem Lenis.
 *  Contador global: modais um dentro do outro não destravam o fundo antes da hora. */
let activeLocks = 0;

export function useScrollLock(active: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!active) return;
    activeLocks += 1;
    if (activeLocks === 1) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    }
    return () => {
      activeLocks -= 1;
      if (activeLocks === 0) {
        lenis?.start();
        document.body.style.overflow = "";
      }
    };
  }, [active, lenis]);
}

/** Rola suavemente até um seletor/elemento (usa Lenis quando disponível). */
export function useScrollTo() {
  const lenis = useLenis();
  return (target: string | HTMLElement, offset = -72) => {
    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.4 });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el instanceof HTMLElement) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + offset,
        behavior: "smooth",
      });
    }
  };
}
