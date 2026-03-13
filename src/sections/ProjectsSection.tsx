import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/motion";
import { SECTION_IDS } from "@/lib/sections";

export function ProjectsSection() {
  return (
    <section id={SECTION_IDS.projects} className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Selected Work"
          title="Real projects with a product-level finish."
          subtitle="A selection of work focused on clarity, motion, and the experience of browsing – not just the code behind it."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="space-y-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

