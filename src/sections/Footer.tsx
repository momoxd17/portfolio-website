import { Container } from "@/components/layout/Container";
import { socials } from "@/data/socials";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/90 py-6 text-xs text-slate-500">
      <Container className="flex flex-col items-center justify-between gap-3 md:flex-row">
        <span>© {new Date().getFullYear()} Moaaz Sameh. All rights reserved.</span>
        <span className="text-slate-600">
          Built with React, Vite, Tailwind & Framer Motion
        </span>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-slate-100 transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

