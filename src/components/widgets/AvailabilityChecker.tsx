"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

type Result = {
  available: boolean;
  zip: string;
  plans: { name: string; speed: string; price: string }[];
};

/** Address/ZIP availability checker. Calls /api/availability (mock-backed). */
export function AvailabilityChecker({ compact = false }: { compact?: boolean }) {
  const [zip, setZip] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const valid = /^\d{5}$/.test(zip);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!valid) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zip }),
      });
      const data = (await res.json()) as Result;
      setResult(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="zip" className="sr-only">ZIP code</label>
        <div className="flex overflow-hidden rounded-xl bg-white p-1 shadow-card focus-within:ring-2 focus-within:ring-cyan-400">
          <input
            id="zip"
            inputMode="numeric"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter ZIP code"
            className="w-full bg-transparent px-4 py-3 text-ink-900 outline-none placeholder:text-ink-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex shrink-0 items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-70"
          >
            {loading ? "Checking…" : <>Check <Icon name="arrow" /></>}
          </button>
        </div>
        {error && <p className="text-sm font-medium text-red-300">{error}</p>}
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={`mt-4 rounded-xl p-4 ${compact ? "bg-brand-50" : "bg-white/10 border border-white/15"}`}>
              <p className={`flex items-center gap-2 text-sm font-semibold ${compact ? "text-leaf-700" : "text-leaf-300"}`}>
                <Icon name="check" /> Great news! {result.plans.length} plans available in {result.zip}.
              </p>
              <ul className="mt-3 space-y-2">
                {result.plans.map((p) => (
                  <li
                    key={p.name}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                      compact ? "bg-white" : "bg-white/90"
                    }`}
                  >
                    <span className="font-semibold text-ink-900">{p.name}</span>
                    <span className="text-ink-600">{p.speed}</span>
                    <span className="font-bold text-brand-700">${p.price}/mo</span>
                  </li>
                ))}
              </ul>
              <a href="#packages" className={`mt-3 inline-flex items-center gap-1 text-sm font-semibold ${compact ? "text-brand-700" : "text-cyan-200"}`}>
                Compare all plans <Icon name="arrow" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
