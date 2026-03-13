import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { SECTION_IDS } from "@/lib/sections";
import { fadeInUp, staggerContainer } from "@/lib/motion";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-screen items-center pt-28 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
          animate={{ y: [0, 40, 0], x: [0, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-12 lg:grid-cols-[minmax(0,3fr),minmax(0,2.2fr)] items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-7">
            <p className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              Frontend Developer & UI Motion
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
                Frontend Developer
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-fuchsia-400">
                  Building Modern Web Experiences
                </span>
              </h1>
              <p className="max-w-xl text-sm md:text-base text-slate-300">
                I design and build fast, beautiful web applications using React and
                modern technologies. Every interaction is crafted to feel smooth,
                intentional, and premium.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                onClick={() => scrollTo(SECTION_IDS.projects)}
                data-cursor="interactive"
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo(SECTION_IDS.contact)}
                data-cursor="interactive"
              >
                Contact Me
              </Button>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
                Available for freelance work
              </div>
              <span className="hidden md:inline text-slate-500">
                React · TypeScript · Tailwind · Framer Motion
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="relative h-[320px] md:h-[380px] lg:h-[420px]"
          >
            <div className="absolute inset-0 gradient-ring opacity-60 animate-pulse-soft" />
            <div className="relative h-full w-full">
              <div className="glass relative h-full w-full overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-900/60">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.45),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(236,72,153,0.35),transparent_55%)] opacity-70" />
                <motion.div
                  className="relative z-10 flex h-full flex-col justify-between p-7"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                >
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-200">
                      Featured Work
                    </p>
                    <h3 className="text-2xl font-semibold">
                      Modern Web Experiences,
                      <br />
                      crafted with precision.
                    </h3>
                    <p className="text-xs text-slate-100/80">
                      A portfolio focused on subtle motion, depth, and clarity. Inspired
                      by modern product launches.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-100/80">
                      <span>Performance</span>
                      <span>Visual Polish</span>
                    </div>
                    <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-900/60">
                      <motion.div
                        className="absolute inset-y-0 left-0 w-[88%] rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-400"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: "0% 50%" }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-200/80">
                      Smooth scroll, scroll-based animations, and a custom cursor combine
                      into a single cohesive experience.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
      <ScrollIndicator />
    </section>
  );
}

