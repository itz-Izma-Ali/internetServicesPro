"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { company, nav } from "@/lib/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-100 bg-white/85 backdrop-blur-xl shadow-[0_4px_30px_-12px_rgba(10,22,40,0.2)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex h-[68px] items-center justify-between">
        <a href="#home" aria-label="Internet Services Pro home">
          <Logo light={!scrolled} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled ? "text-ink-600 hover:text-brand-700" : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            className={`flex items-center gap-2 text-sm font-semibold ${
              scrolled ? "text-ink-700" : "text-white"
            }`}
          >
            <Icon name="phone" /> {company.phone}
          </a>
          <Button href="#packages" size="sm">
            View Plans <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <button
          className={`lg:hidden ${scrolled ? "text-ink-900" : "text-white"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden"
          >
            <div className="container space-y-1 border-t border-ink-100 bg-white/95 pb-6 pt-3 backdrop-blur-xl">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-ink-700 hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 px-4 pt-3">
                <a href={company.phoneHref} className="flex items-center gap-2 font-semibold text-ink-800">
                  <Icon name="phone" /> {company.phone}
                </a>
                <Button href="#packages" className="w-full" onClick={() => setOpen(false)}>
                  View Plans
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
