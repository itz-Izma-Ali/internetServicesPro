"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { NetworkBackground } from "@/components/ui/NetworkBackground";
import { AvailabilityChecker } from "@/components/widgets/AvailabilityChecker";
import { company, heroStats } from "@/lib/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink-900 pt-[68px] text-white">
      {/* layered animated backdrop */}
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] opacity-[0.15]" />
      <NetworkBackground className="absolute inset-0 h-full w-full opacity-70" />

      {/* floating blobs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-leaf-500/20 blur-3xl animate-float" />

      <div className="container relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: copy */}
        <div>
          <motion.span
            custom={0} variants={fadeUp} initial="hidden" animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-200 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf-400" />
            </span>
            Nationwide ISP Comparison Platform
          </motion.span>

          <motion.h1
            custom={1} variants={fadeUp} initial="hidden" animate="show"
            className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            The Best{" "}
            <span className="text-gradient animate-gradient-x">Internet, TV &amp; Phone</span>{" "}
            Deals in Your Area
          </motion.h1>

          <motion.p
            custom={2} variants={fadeUp} initial="hidden" animate="show"
            className="mt-5 max-w-xl text-lg leading-relaxed text-ink-200"
          >
            {company.subline}
          </motion.p>

          <motion.div
            custom={3} variants={fadeUp} initial="hidden" animate="show"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button href="#packages" size="lg">
              Discover the Best Deals
              <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="#coverage" variant="white" size="lg">
              <Icon name="play" /> Check Availability
            </Button>
          </motion.div>

          {/* trust indicators */}
          <motion.div
            custom={4} variants={fadeUp} initial="hidden" animate="show"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-300"
          >
            {["No hidden fees", "No long-term contracts*", "Free expert guidance"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <Icon name="check" className="text-leaf-400" /> {t}
              </span>
            ))}
          </motion.div>

          {/* stats */}
          <motion.dl
            custom={5} variants={fadeUp} initial="hidden" animate="show"
            className="mt-10 grid max-w-lg grid-cols-2 gap-5 sm:grid-cols-4"
          >
            {heroStats.map((s) => (
              <div key={s.label}>
                <dd className="text-3xl font-extrabold text-white">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-1 text-xs leading-tight text-ink-300">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: availability checker glass card + floating chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <FloatingChip className="-left-6 top-6" icon="bolt" title="1 Gbps Fiber" sub="Now available" />
          <FloatingChip className="-right-4 bottom-24" icon="shield" delay={1.2} title="98% Uptime" sub="Reliable network" />

          <div className="glass rounded-3xl p-6 shadow-glow sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white">
                <Icon name="pin" size={20} />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Check your address</h3>
                <p className="text-sm text-ink-200">See plans available at your home</p>
              </div>
            </div>
            <div className="mt-6">
              <AvailabilityChecker />
            </div>
          </div>
        </motion.div>
      </div>

      {/* bottom wave divider */}
      <div className="relative">
        <svg viewBox="0 0 1440 90" className="block w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0 60L60 55C120 50 240 40 360 42C480 44 600 58 720 62C840 66 960 60 1080 50C1200 40 1320 26 1380 19L1440 12V90H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

function FloatingChip({
  className = "", icon, title, sub, delay = 0,
}: { className?: string; icon: string; title: string; sub: string; delay?: number }) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute z-10 hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/95 px-4 py-3 shadow-card sm:flex ${className}`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-white">
        <Icon name={icon} size={18} />
      </span>
      <div className="leading-tight">
        <p className="text-sm font-bold text-ink-900">{title}</p>
        <p className="text-xs text-ink-500">{sub}</p>
      </div>
    </motion.div>
  );
}
