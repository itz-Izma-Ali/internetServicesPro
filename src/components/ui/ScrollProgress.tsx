"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** Top scroll-progress bar + a back-to-top button that appears after scrolling. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-brand-gradient"
      />
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        initial={false}
        animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6, pointerEvents: show ? "auto" : "none" }}
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-white shadow-glow"
      >
        <Icon name="arrow" className="-rotate-90" size={20} />
      </motion.button>
    </>
  );
}
