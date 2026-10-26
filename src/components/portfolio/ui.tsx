import type { ReactNode } from "react";

/** Serif italic accent (Michelangelus italic) in lime — the signature typographic flourish. */
export function Em({ children }: { children: ReactNode }) {
  return (
    <em className="font-serif font-normal italic tracking-normal text-lime">
      {children}
    </em>
  );
}

export function Pill({
  href,
  children,
  variant = "outline",
  external = false,
  small = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "lime" | "outline";
  external?: boolean;
  small?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-mono transition-all duration-200";
  const size = small ? "px-4 py-1.5 text-xs" : "px-6 py-3 text-sm";
  const look =
    variant === "lime"
      ? "bg-lime text-[#0a0a0a] hover:bg-[#e2ff6e]"
      : "border border-white/20 text-white/85 hover:border-lime hover:text-lime";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${size} ${look}`}
    >
      {children}
    </a>
  );
}

export function SectionHeader({
  index,
  title,
  center = false,
}: {
  index: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-9 bg-white/25" aria-hidden />
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45 sm:text-xs">
        {index} — {title}
      </span>
    </div>
  );
}

/** Renders rich text fragments with optional bold spans. */
export function RichText({
  parts,
}: {
  parts: { text: string; bold?: boolean }[];
}) {
  return (
    <>
      {parts.map((p, i) =>
        p.bold ? (
          <strong key={i} className="font-semibold text-white">
            {p.text}
          </strong>
        ) : (
          <span key={i}>{p.text}</span>
        )
      )}
    </>
  );
}
