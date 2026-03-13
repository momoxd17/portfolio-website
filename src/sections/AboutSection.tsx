import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { SECTION_IDS } from "@/lib/sections";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind",
  "TypeScript",
  "Git"
];

export function AboutSection() {
  return (
    <section id={SECTION_IDS.about} className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="About"
          title="I design interfaces that feel effortless."
          subtitle="I’m a frontend developer passionate about creating beautiful user interfaces and high-performance web applications. I enjoy turning complex problems into simple, elegant solutions."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr),minmax(0,2fr)] items-start"
        >
          <motion.div variants={fadeInUp} className="space-y-5 text-sm md:text-base">
            <p className="text-slate-300">
              I care deeply about the details that most people never notice — the easing
              of a hover state, the timing of a reveal animation, the spacing that makes a
              layout feel calm instead of chaotic.
            </p>
            <p className="text-slate-400">
              My work is at the intersection of design and engineering. I move quickly,
              but never at the expense of polish. From early concepts to high-fidelity
              implementation, I aim to deliver something that feels premium from the first
              pixel to the last.
            </p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="glass-soft relative overflow-hidden rounded-2xl p-6 md:p-7"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-fuchsia-500/10" />
            <div className="relative z-10 space-y-5">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-300">
                Tech Stack
              </p>
              <motion.div
                className="flex flex-wrap gap-3"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={fadeInUp}
                    whileHover={{ y: -2, scale: 1.02 }}
                  >
                    <Badge label={skill} classy="bg-slate-900/80 border-slate-700/80" />
                  </motion.div>
                ))}
              </motion.div>
              <p className="text-xs text-slate-400">
                Each badge represents a tool I use regularly to craft modern, responsive,
                and animated interfaces.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

