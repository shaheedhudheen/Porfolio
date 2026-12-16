import type { RichTextPart } from "./types";

interface SectionHeaderProps {
  index: string;
  title: string;
  center?: boolean;
}

export function SectionHeader({ index, title, center = false }: SectionHeaderProps) {
  return (
    <div className={center ? "section-label centered" : "section-label"}>
      {index} — {title}
    </div>
  );
}

/** Renders rich text fragments with optional bold spans. */
export function RichText({ parts }: { parts: RichTextPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        part.bold ? (
          <strong key={i}>{part.text}</strong>
        ) : (
          <span key={i}>{part.text}</span>
        )
      )}
    </>
  );
}
