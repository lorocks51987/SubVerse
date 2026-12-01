import { prefersReducedMotion } from "./reducedMotion";
import Lenis from "lenis";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LenisContext } from "./lenis";

/**
 * SUBVERSE — Scroll suave global (Lenis).
 * Mantém o scroll nativo (sticky / useScroll do Motion continuam funcionando),
 * só suaviza a inércia. Desligado para quem prefere movimento reduzido.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      anchors: { offset: -72 },
    });
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Cada página nova começa do topo — só quando o caminho muda
  // (não quando o Lenis termina de iniciar, senão a página "pula" para o topo).
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
