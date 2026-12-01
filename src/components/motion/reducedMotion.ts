import { useEffect, useState } from "react";

/**
 * SUBVERSE — preferência de movimento reduzido, segura para SSR.
 *
 * O servidor não sabe a preferência do usuário; se o primeiro render do
 * navegador já usasse o valor real, o HTML não bateria (hydration mismatch).
 * Por isso o hook começa em `false` (igual ao servidor) e só aplica a
 * preferência real depois de montar.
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

export function useReducedMotionSafe(): boolean {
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
