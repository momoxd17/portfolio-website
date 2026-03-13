import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left"
}: Props) {
  const alignment = align === "center" ? "items-center text-center" : "items-start";
  return (
    <motion.header
      className={`flex flex-col gap-2 mb-10 ${alignment}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm md:text-base text-slate-400">{subtitle}</p>
      )}
    </motion.header>
  );
}

