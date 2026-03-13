import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { timeline } from "@/data/timeline";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import { SECTION_IDS } from "@/lib/sections";
import { useRef } from "react";

export function TimelineSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id={SECTION_IDS.journey} className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Journey"
          title="A focused path into modern frontend."
          subtitle="A timeline of how I moved from discovering the web to shipping real-world projects."
        />
        <div ref={ref} className="relative mt-8">
          <div className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 md:block">
            <div className="h-full w-px bg-slate-800/70" />
            <motion.div
              className="absolute inset-x-0 top-0 mx-auto w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-cyan-300 to-fuchsia-400"
              style={{ height: lineHeight }}
            />
          </div>
          <div className="space-y-10">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-10% 0px" }}
                  className="grid gap-5 md:grid-cols-2 md:items-center"
                >
                  <div className={isLeft ? "" : "md:order-2"} />
                  <div
                    className={
                      isLeft ? "md:pr-10 text-left" : "md:pl-10 text-left md:text-right"
                    }
                  >
                    <p className="text-xs uppercase tracking-[0.25em] text-sky-300">
                      {item.year}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

