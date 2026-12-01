/**
 * SUBVERSE — Curvas de easing e hooks de motion compartilhados.
 */
import { useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * `sync: true` lê o valor já no primeiro render — use só em componentes que
 * nunca são renderizados no servidor (ex.: painéis abertos por clique).
 */
export function useMediaQuery(query: string, { sync = false }: { sync?: boolean } = {}) {
  const [matches, setMatches] = useState(() =>
    sync && typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** true depois que o componente montou no navegador (nunca no servidor). */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Progresso de scroll (0→1) de um elemento, calculado em JS.
 * O Motion tenta acelerar opacity/filter/clip-path ligados ao useScroll com a
 * ScrollTimeline/ViewTimeline nativa, mas essa aceleração ignora `offset` em
 * seções travadas (sticky) e dessincroniza a animação. Passar por um
 * transform de função desliga a aceleração e mantém tudo consistente.
 */
export function useScrollProgress(options: Parameters<typeof useScroll>[0]) {
  const { scrollYProgress } = useScroll(options);
  return useTransform(scrollYProgress, (v) => v);
}
