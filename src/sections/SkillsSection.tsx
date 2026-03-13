import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { skillGroups } from "@/data/skills";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { SECTION_IDS } from "@/lib/sections";

export function SkillsSection() {
  return (
    <section id={SECTION_IDS.skills} className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Skills"
          title="A modern front‑end toolkit."
          subtitle="From core web foundations to modern frameworks and motion libraries, these are the tools I use to build premium experiences."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={fadeInUp}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-soft relative overflow-hidden rounded-2xl p-5"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-fuchsia-500/10" />
              <div className="relative z-10 space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                  {group.category}
                </p>
                <div className="space-y-3">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>{skill.name}</span>
                        <span className="text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-900/70">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-fuchsia-400"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1]
                          }}
                          style={{
                            transformOrigin: "0% 50%",
                            width: `${skill.level}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

