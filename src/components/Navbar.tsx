import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SECTION_IDS } from "@/lib/sections";
import { cn } from "@/lib/cn";

const links = [
  { id: SECTION_IDS.about, label: "About" },
  { id: SECTION_IDS.projects, label: "Projects" },
  { id: SECTION_IDS.skills, label: "Skills" },
  { id: SECTION_IDS.journey, label: "Journey" },
  { id: SECTION_IDS.contact, label: "Contact" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const offsets = links.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top) };
      });

      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b), offsets[0]);
      setActive(closest?.id ?? null);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed inset-x-0 top-3 z-40"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        <div
          className={cn(
            "glass-soft flex items-center justify-between gap-4 rounded-full px-4 py-2.5 text-sm transition-colors",
            scrolled ? "bg-slate-900/80" : "bg-slate-900/40"
          )}
        >
          <button
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300"
            onClick={() => scrollTo(SECTION_IDS.hero)}
            data-cursor="interactive"
          >
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.9)]" />
            MOAAZ SAMEH
          </button>
          <div className="hidden md:flex items-center gap-1.5">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                data-cursor="interactive"
                className={cn(
                  "rounded-full px-3 py-1 text-xs text-slate-300 transition-colors",
                  active === link.id
                    ? "bg-slate-800/80 text-slate-50"
                    : "hover:bg-slate-800/70"
                )}
              >
                {link.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => scrollTo(SECTION_IDS.contact)}
            data-cursor="interactive"
            className="hidden sm:inline-flex rounded-full bg-slate-100 text-slate-950 px-3 py-1 text-xs font-medium hover:bg-white transition-colors"
          >
            Let&apos;s talk
          </button>
        </div>
      </Container>
    </motion.nav>
  );
}

