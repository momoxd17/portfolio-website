import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { scaleOnHover } from "@/lib/motion";

interface Props {
  className?: string;
  children: ReactNode;
}

export function GlassCard({ className, children }: Props) {
  return (
    <motion.div
      className={cn(
        "glass-soft relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/50 shadow-[0_0_60px_rgba(15,23,42,0.9)]",
        className
      )}
      {...scaleOnHover}
    >
      <div className="pointer-events-none absolute inset-px rounded-2xl bg-gradient-to-br from-sky-500/10 via-transparent to-fuchsia-500/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

