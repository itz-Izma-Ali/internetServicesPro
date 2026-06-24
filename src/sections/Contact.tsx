"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/content";

type Status = "idle" | "sending" | "success" | "error";

const contactCards = [
  { icon: "phone", label: "Call us", value: company.phone, href: company.phoneHref },
  { icon: "mail", label: "Email us", value: company.email, href: company.emailHref },
  { icon: "clock", label: "Hours", value: company.hours },
  { icon: "pin", label: "Coverage", value: company.address },
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Enter a valid email address.";
    if (!data.message?.trim()) next.message = "Tell us how we can help.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section relative overflow-hidden bg-ink-50">
      <div className="container">
        <SectionHeading
          eyebrow="Contact & Support"
          title={<>Let's get you <span className="text-gradient">connected</span></>}
          subtitle="Tell us what you're looking for and a specialist will match you with the best available plan — usually within one business day."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* contact info */}
          <Reveal direction="right" className="grid grid-cols-2 gap-4 self-start">
            {contactCards.map((c) => {
              const inner = (
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-2xl border border-ink-100 bg-white p-5 shadow-card"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-400">{c.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-ink-900">{c.value}</p>
                </motion.div>
              );
              return c.href ? (
                <a key={c.label} href={c.href}>{inner}</a>
              ) : (
                <div key={c.label}>{inner}</div>
              );
            })}
            <div className="col-span-2 rounded-2xl bg-brand-gradient p-6 text-white shadow-glow">
              <p className="text-lg font-bold">Need help right now?</p>
              <p className="mt-1 text-sm text-white/90">Our support line is open every day, 8 AM–11 PM EST.</p>
              <a href={company.phoneHref} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700">
                <Icon name="phone" /> Call {company.phone}
              </a>
            </div>
          </Reveal>

          {/* form */}
          <Reveal direction="left">
            <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-ink-100 bg-white p-7 shadow-card sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Full name" placeholder="Jane Doe" error={errors.name} />
                <Field name="email" label="Email" type="email" placeholder="jane@email.com" error={errors.email} />
                <Field name="phone" label="Phone (optional)" type="tel" placeholder="(555) 123-4567" />
                <Field name="zip" label="ZIP code (optional)" placeholder="90210" />
              </div>

              <label className="mt-5 block">
                <span className="text-sm font-semibold text-ink-800">What do you need?</span>
                <select
                  name="interest"
                  className="mt-1.5 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-cyan-200"
                >
                  <option>Internet plan</option>
                  <option>TV + Internet bundle</option>
                  <option>Home phone</option>
                  <option>Business service</option>
                  <option>Something else</option>
                </select>
              </label>

              <label className="mt-5 block">
                <span className="text-sm font-semibold text-ink-800">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your household and what speeds you need…"
                  className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-ink-900 outline-none focus:ring-2 focus:ring-cyan-200 ${
                    errors.message ? "border-red-400" : "border-ink-200 focus:border-brand-400"
                  }`}
                />
                {errors.message && <span className="mt-1 block text-xs font-medium text-red-500">{errors.message}</span>}
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient bg-[length:200%_200%] px-7 py-4 font-semibold text-white shadow-glow transition-all hover:bg-[position:100%_50%] disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : <>Send my request <Icon name="arrow" className="transition-transform group-hover:translate-x-1" /></>}
              </button>

              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 rounded-xl bg-leaf-50 px-4 py-3 text-sm font-medium text-leaf-700">
                  <Icon name="check" /> Thanks! We've received your request and will be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  Sorry, something went wrong. Please call us at {company.phone}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  name, label, type = "text", placeholder, error,
}: { name: string; label: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink-800">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-ink-900 outline-none focus:ring-2 focus:ring-cyan-200 ${
          error ? "border-red-400" : "border-ink-200 focus:border-brand-400"
        }`}
      />
      {error && <span className="mt-1 block text-xs font-medium text-red-500">{error}</span>}
    </label>
  );
}
