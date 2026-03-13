import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs text-slate-400">
      <span>Scroll</span>
      <motion.div
        className="h-9 w-[1px] overflow-hidden bg-slate-700/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="h-9 w-full bg-gradient-to-b from-sky-400/0 via-sky-400 to-sky-400/0"
          animate={{ y: ["-100%", "100%"] }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  );
}

