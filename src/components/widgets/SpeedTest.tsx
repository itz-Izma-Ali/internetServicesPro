"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

type Phase = "idle" | "download" | "upload" | "done";

/** Simulated speed-test widget — an engaging animated gauge.
 *  (Front-end demo; not a real network measurement.) */
export function SpeedTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [value, setValue] = useState(0);
  const [down, setDown] = useState(0);
  const [up, setUp] = useState(0);
  const [ping, setPing] = useState(0);
  const raf = useRef<number>(0);

  const max = 1000; // gauge max Mbps
  const pct = Math.min(value / max, 1);

  function animateTo(target: number, dur: number, onDone: () => void) {
    const start = performance.now();
    const from = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      // add jitter for realism
      const jitter = t < 1 ? (Math.random() - 0.5) * target * 0.06 : 0;
      setValue(Math.max(0, from + eased * target + jitter));
      if (t < 1) raf.current = requestAnimationFrame(step);
      else { setValue(target); onDone(); }
    };
    raf.current = requestAnimationFrame(step);
  }

  function run() {
    cancelAnimationFrame(raf.current);
    setPhase("download");
    setDown(0); setUp(0);
    setPing(Math.round(6 + Math.random() * 14));
    const dl = Math.round(380 + Math.random() * 560);
    const ul = Math.round(120 + Math.random() * 300);
    animateTo(dl, 2600, () => {
      setDown(dl);
      setPhase("upload");
      animateTo(ul, 2200, () => {
        setUp(ul);
        setValue(ul);
        setPhase("done");
      });
    });
  }

  // gauge arc geometry (semi-circle)
  const R = 120;
  const circ = Math.PI * R;
  const dash = circ * pct;

  return (
    <div className="mx-auto max-w-md text-center">
      <div className="relative mx-auto" style={{ width: 280, height: 160 }}>
        <svg viewBox="0 0 280 160" className="w-full">
          <defs>
            <linearGradient id="speedArc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1761d9" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#2eb84e" />
            </linearGradient>
          </defs>
          <path d="M20 150 A120 120 0 0 1 260 150" fill="none" stroke="#e6edf5" strokeWidth="16" strokeLinecap="round" />
          <path
            d="M20 150 A120 120 0 0 1 260 150"
            fill="none" stroke="url(#speedArc)" strokeWidth="16" strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: "stroke-dasharray 80ms linear" }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-2 text-center">
          <div className="text-4xl font-extrabold text-ink-900">{Math.round(value)}</div>
          <div className="text-xs font-medium uppercase tracking-wider text-ink-500">
            Mbps {phase === "download" ? "· download" : phase === "upload" ? "· upload" : ""}
          </div>
        </div>
      </div>

      <button
        onClick={run}
        disabled={phase === "download" || phase === "upload"}
        className="group mt-4 inline-flex items-center gap-2 rounded-full bg-brand-gradient bg-[length:200%_200%] px-7 py-3 font-semibold text-white shadow-glow transition-all hover:bg-[position:100%_50%] disabled:opacity-70"
      >
        <Icon name="activity" />
        {phase === "idle" ? "Start Speed Test" : phase === "done" ? "Test Again" : "Testing…"}
      </button>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Ping" value={phase === "idle" ? "—" : `${ping} ms`} icon="bolt" />
        <Stat label="Download" value={down ? `${down} Mbps` : phase === "download" ? "…" : "—"} icon="download" />
        <Stat label="Upload" value={up ? `${up} Mbps` : phase === "upload" ? "…" : "—"} icon="upload" />
      </div>
      <p className="mt-3 text-xs text-ink-400">Demo widget — results are simulated for illustration.</p>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <motion.div whileHover={{ y: -3 }} className="rounded-xl border border-ink-100 bg-white p-3">
      <div className="flex items-center justify-center gap-1.5 text-brand-600">
        <Icon name={icon} size={15} />
        <span className="text-xs font-medium uppercase tracking-wide text-ink-500">{label}</span>
      </div>
      <p className="mt-1 text-sm font-bold text-ink-900">{value}</p>
    </motion.div>
  );
}
