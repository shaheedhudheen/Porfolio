/**
 * Shared TypeScript types for the portfolio components.
 * Centralising types here keeps `data.ts` and the components DRY.
 */

/** A rich-text fragment that may be rendered bold. */
export type RichTextPart = { text: string; bold?: boolean };

/** A hero slogan line with a single italic serif accent word/phrase. */
export type Slogan = {
  plain1: string;
  accent: string;
  plain2: string;
};

/** A hero stat-bar entry (`valueAccent` renders in italic Instrument Serif lime). */
export type Stat = {
  label: string;
  valuePrefix?: string;
  valueAccent?: string;
  valueSuffix?: string;
};

/** An about-section fact row. */
export type Fact = { label: string; value: string; accent?: boolean };

/** A single paragraph expressed as rich-text fragments. */
export type Paragraph = RichTextPart[];

/** A project meta row (label → value). */
export type MetaItem = { label: string; value: string };

/** A project link button. */
export type Link = {
  label: string;
  href: string;
  external: boolean;
  icon?: "github" | "external";
};

/** A portfolio project card. */
export type Project = {
  index: string;
  mostRecent?: boolean;
  badge: string;
  titlePlain: string;
  titleAccent: string;
  category: string;
  meta: MetaItem[];
  description: string;
  highlight?: string;
  links: Link[];
  wide?: boolean;
};

/** A work-experience or education entry. */
export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
};

/** A stack category with its items. */
export type StackCategory = {
  label: string;
  items: string[];
};

/** A contact link. */
export type ContactLink = {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
};

/** A navigation link. */
export type NavItem = { label: string; href: string };

/** Site-wide metadata. */
export type SiteInfo = {
  name: string;
  domain: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
};
