import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? "border-white/20 bg-white/10 text-cyan-200" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-3xl font-bold leading-[1.1] sm:text-4xl md:text-[2.7rem] ${
          light ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-ink-200" : "text-ink-500"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
