import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isTouch = "ontouchstart" in window;
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const activate = () => setActive(true);
    const deactivate = () => setActive(false);

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, [data-cursor='interactive']").forEach((el) => {
      el.addEventListener("mouseenter", activate);
      el.addEventListener("mouseleave", deactivate);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      document
        .querySelectorAll("a, button, [data-cursor='interactive']")
        .forEach((el) => {
          el.removeEventListener("mouseenter", activate);
          el.removeEventListener("mouseleave", deactivate);
        });
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed z-50 hidden md:block"
      animate={{ x: pos.x - 12, y: pos.y - 12 }}
      transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.8 }}
    >
      <motion.div
        className="h-6 w-6 rounded-full border border-sky-400/70 bg-sky-500/10 backdrop-blur-md"
        animate={{
          scale: active ? 1.6 : 1,
          opacity: active ? 0.9 : 0.7
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </motion.div>
  );
}

