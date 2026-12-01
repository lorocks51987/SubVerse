import { motion, AnimatePresence } from "motion/react";
import { Ouroboros } from "@/components/Ouroboros";
import { useScrollLock } from "@/components/motion/lenis";
import { useEffect } from "react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  useScrollLock(isOpen);
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", onKeyDown, { capture: true });
  }, [isOpen, onClose]);

  // Tabela oficial SubVerse (cm) — peça medida em superfície plana
  const measurements = [
    { size: "P", length: 70, width: 50, sleeve: 21 },
    { size: "M", length: 72, width: 55, sleeve: 22 },
    { size: "G", length: 75, width: 57, sleeve: 23 },
    { size: "GG", length: 79, width: 61, sleeve: 24 },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto border border-border/80 bg-neutral-950 p-6 sm:p-8 md:p-10 shadow-2xl text-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border/60 pb-5">
              <div>
                <span className="tech text-muted-foreground text-xs font-mono block">
                  ESPECIFICAÇÃO DE CORTE
                </span>
                <h3 className="font-display text-2xl sm:text-3xl uppercase mt-1 text-foreground">
                  Tabela de Medidas
                </h3>
                <p className="tech text-muted-foreground text-xs font-mono mt-1">
                  CAMISETAS OVERSIZED — MEDIDAS EM CENTÍMETROS
                </p>
              </div>
              <button
                onClick={onClose}
                className="tech text-muted-foreground hover:text-foreground text-xs font-bold border border-border/60 hover:border-foreground px-3 py-1.5 transition-colors cursor-pointer"
              >
                FECHAR ✕
              </button>
            </div>

            {/* Tabela + diagrama de medição */}
            <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="overflow-x-auto">
                <table className="w-full text-center font-mono text-sm">
                  <thead>
                    <tr className="border-b border-border/60 text-muted-foreground text-[0.65rem]">
                      <th className="pb-3 pr-3 text-left font-bold">TAMANHO</th>
                      <th className="pb-3 px-3 font-bold">COMPRIMENTO</th>
                      <th className="pb-3 px-3 font-bold">LARGURA</th>
                      <th className="pb-3 pl-3 font-bold">MANGA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {measurements.map((row) => (
                      <tr key={row.size} className="hover:bg-neutral-900/60 transition-colors">
                        <td className="py-3.5 pr-3 text-left font-bold text-foreground text-base">
                          {row.size}
                        </td>
                        <td className="py-3.5 px-3 text-neutral-300">{row.length}</td>
                        <td className="py-3.5 px-3 text-neutral-300">{row.width}</td>
                        <td className="py-3.5 pl-3 text-neutral-300">{row.sleeve}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <TeeMeasureDiagram className="mx-auto h-36 w-36 sm:h-40 sm:w-40 text-foreground" />
            </div>

            {/* Observações */}
            <div className="mt-6 pt-5 border-t border-border/40 flex items-center justify-between gap-4 text-muted-foreground text-xs">
              <div className="font-mono space-y-1">
                <p>As medidas podem variar até 1–2 cm.</p>
                <p>Medidas feitas com a peça em superfície plana.</p>
                <p className="text-foreground/80">
                  Na dúvida, escolha seu tamanho usual — o caimento já é oversized.
                </p>
              </div>
              <Ouroboros
                variant="forming"
                className="h-6 w-6 shrink-0 text-foreground/40 hidden sm:block"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Diagrama simples da camiseta indicando onde cada medida é tirada. */
function TeeMeasureDiagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      {/* Silhueta */}
      <path
        d="M42 12 Q60 22 78 12 L104 24 L114 46 L96 52 L94 108 L26 108 L24 52 L6 46 L16 24 Z"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Comprimento */}
      <line x1="36" y1="17" x2="36" y2="106" stroke="currentColor" strokeWidth="1" />
      <path
        d="M33 21 L36 16 L39 21 M33 102 L36 107 L39 102"
        stroke="currentColor"
        strokeWidth="1"
      />
      <text x="40" y="84" fill="currentColor" fontSize="6" fontFamily="monospace">
        COMPR.
      </text>
      {/* Largura */}
      <line x1="25" y1="58" x2="95" y2="58" stroke="currentColor" strokeWidth="1" />
      <path d="M29 55 L24 58 L29 61 M91 55 L96 58 L91 61" stroke="currentColor" strokeWidth="1" />
      <text x="62" y="54" fill="currentColor" fontSize="6" fontFamily="monospace">
        LARG.
      </text>
      {/* Manga */}
      <line x1="80" y1="9" x2="114" y2="24" stroke="currentColor" strokeWidth="1" />
      <text x="88" y="8" fill="currentColor" fontSize="6" fontFamily="monospace">
        MANGA
      </text>
    </svg>
  );
}
