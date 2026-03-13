import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: Props) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group relative"
      custom={index}
      transition={{ delay: index * 0.06 }}
    >
      <GlassCard className="overflow-hidden">
        <div className="grid gap-6 p-5 md:p-6 lg:grid-cols-[minmax(0,7fr),minmax(0,5fr)] items-center">
          <div className="space-y-4">
            {project.highlight && (
              <Badge
                label={project.highlight}
                classy="bg-emerald-500/10 border-emerald-400/40 text-emerald-300"
              />
            )}
            <h3 className="text-xl md:text-2xl font-semibold">{project.title}</h3>
            <p className="text-sm text-slate-300">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t: string) => (
                <Badge key={t} label={t} classy="text-xs bg-slate-900/80" />
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              {project.liveUrl && (
                <Button
                  size="md"
                  onClick={() => window.open(project.liveUrl, "_blank")}
                  data-cursor="interactive"
                >
                  Live Demo
                </Button>
              )}
              {project.codeUrl && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => window.open(project.codeUrl, "_blank")}
                  data-cursor="interactive"
                >
                  View Code
                </Button>
              )}
            </div>
          </div>
          <motion.div
            className="relative h-48 md:h-56 lg:h-64 overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/60"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/40 via-transparent to-fuchsia-400/40 opacity-60 group-hover:opacity-80 transition-opacity" />
            <motion.div
              className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          </motion.div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

