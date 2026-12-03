import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { Ouroboros } from "@/components/Ouroboros";
import { useScrollLock } from "@/components/motion/lenis";
import { Magnetic } from "@/components/motion/primitives";

// Links editoriais (Universo SubVerse). A LOJA fica separada, como ação principal.
const secondaryLinks = [
  { label: "MONTE A SUA", to: "/monte", params: {} },
  { label: "DROPS", to: "/drops/$slug", params: { slug: "001" } },
  { label: "UNIVERSE", to: "/universe", params: {} },
  { label: "ARCHIVE", to: "/archive", params: {} },
  { label: "MANIFESTO", to: "/manifesto", params: {} },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll da página e fecha com ESC enquanto o menu mobile está aberto
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
          scrolled || open
            ? "border-border/80 bg-background/95 shadow-lg"
            : "border-border/30 bg-background/90"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-8">
          <Link to="/" onClick={() => setOpen(false)} className="group flex items-center gap-3.5">
            <Logo className="h-8 w-8 transition-transform duration-500 group-hover:scale-105" />
            <span className="font-display text-[1.18rem] tracking-[0.24em] uppercase text-foreground max-[389px]:hidden">
              Subverse
            </span>
          </Link>

          {/* NAVEGAÇÃO DESKTOP — LOJA em destaque como botão principal */}
          <div className="hidden items-center gap-8 md:flex">
            {secondaryLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                params={l.params}
                className="tech link-underline text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground font-bold" }}
              >
                {l.label}
              </Link>
            ))}
            <Magnetic strength={0.25} className="ml-2">
              <Link
                to="/products"
                className="tech block border border-foreground bg-foreground px-5 py-2.5 font-bold text-background transition-colors hover:bg-background hover:text-foreground"
              >
                LOJA →
              </Link>
            </Magnetic>
          </div>

          {/* MOBILE: LOJA sempre visível + MENU */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/products"
              onClick={() => setOpen(false)}
              className="tech flex min-h-[44px] items-center justify-center border border-foreground bg-foreground px-4 py-2.5 font-bold text-background"
            >
              LOJA
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="tech text-foreground border border-border px-3.5 py-2.5 hover:border-foreground transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              aria-expanded={open}
            >
              {open ? "CLOSE" : "MENU"}
            </button>
          </div>
        </nav>

        {/* MOBILE DRAWER */}
        {open && (
          <div className="border-b border-border bg-background/98 px-6 pt-6 pb-8 md:hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-4">
              <Link
                to="/products"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between bg-foreground px-4 py-4 font-display text-xl sm:text-2xl uppercase tracking-wider text-background"
              >
                <span>LOJA</span>
                <span className="tech text-[0.7rem]">VER PEÇAS →</span>
              </Link>
              {secondaryLinks.map((l, i) => (
                <Link
                  key={l.label}
                  to={l.to}
                  params={l.params}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between font-display text-xl sm:text-2xl uppercase tracking-wider text-muted-foreground hover:text-foreground py-3 transition-colors ${
                    i < secondaryLinks.length - 1 ? "border-b border-border/40" : ""
                  }`}
                  activeProps={{ className: "!text-foreground font-bold" }}
                >
                  <span>{l.label}</span>
                  <span className="tech text-[0.65rem] text-muted-foreground">0{i + 1} →</span>
                </Link>
              ))}
            </div>

            {/* RODAPÉ DO MENU MOBILE */}
            <div className="pt-6 mt-4 border-t border-border flex items-center justify-between">
              <div>
                <span className="tech text-muted-foreground text-[0.65rem] block">
                  SUBVERSE // SÃO PAULO // BR
                </span>
                <span className="tech text-foreground/80 text-[0.65rem] block mt-0.5">
                  PARA OS QUE NÃO SE ENCAIXAM
                </span>
              </div>
              <Ouroboros className="spin-slower h-6 w-6 text-foreground/70 shrink-0" />
            </div>
          </div>
        )}
      </header>

      {/* BACKDROP OVERLAY PARA DISPOSITIVOS MÓVEIS */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-16 bg-black/75 z-40 md:hidden animate-in fade-in duration-300"
          aria-hidden="true"
        />
      )}
    </>
  );
}
