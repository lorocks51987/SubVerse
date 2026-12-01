import { useComfortReducedMotion } from "./reducedMotion";
import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Ouroboros } from "@/components/Ouroboros";
import { EASE_CURTAIN } from "./hooks";

/**
 * SUBVERSE — Transição entre páginas.
 * A troca em si é feita pela View Transitions API (wipe de baixo para cima,
 * ver styles.css). Este componente adiciona a "cortina" com o nome da página
 * que entra junto com a nova tela e se desfaz em seguida.
 * Não roda no primeiro carregamento nem em mudanças só de ?query.
 */
const LABELS: Record<string, string> = {
  "/": "SUBVERSE",
  "/products": "LOJA",
  "/manifesto": "MANIFESTO",
  "/universe": "UNIVERSE",
  "/archive": "ARCHIVE",
  "/monte": "MONTE SUA PEÇA",
};

function labelFor(pathname: string) {
  if (pathname.startsWith("/drops/")) return `DROP ${pathname.split("/")[2] ?? ""}`;
  return LABELS[pathname] ?? "SUBVERSE";
}

export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useComfortReducedMotion();
  const first = useRef(true);
  const [shown, setShown] = useState<{ key: number; label: string } | null>(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) return;
    setShown({ key: Date.now(), label: labelFor(pathname) });
    const t = window.setTimeout(() => setShown(null), 650);
    return () => window.clearTimeout(t);
  }, [pathname, reduce]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          key={shown.key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-background"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.85, ease: EASE_CURTAIN }}
        >
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: EASE_CURTAIN }}
          >
            <Ouroboros className="spin-slow h-14 w-14 text-foreground" />
            <span className="display-xl text-foreground">{shown.label}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
