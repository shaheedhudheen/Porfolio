import { CONTACT, SITE } from "./data";
import { RevealSection } from "./reveal";
import { SectionHeader } from "./ui";

export function Contact() {
  return (
    <RevealSection className="contact" id="contact">
      <SectionHeader index="06" title="Contact" center />

      <h2>
        {CONTACT.headingLine1}
        <br />
        {CONTACT.headingPlain} <em>{CONTACT.headingAccent}</em>
      </h2>

      <a href={`mailto:${SITE.email}`} className="email-link">
        {SITE.email}
      </a>

      <div className="location">{CONTACT.location}</div>

      <div className="socials">
        {CONTACT.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...(l.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            {...(l.download ? { download: true } : {})}
          >
            {l.label}
          </a>
        ))}
      </div>
    </RevealSection>
  );
}
