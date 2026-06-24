"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/** Initializes the AOS scroll-animation library once on mount.
 *  Sprinkle `data-aos="fade-up"` on any element to use it alongside Framer Motion. */
export function AOSInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);
  return null;
}
