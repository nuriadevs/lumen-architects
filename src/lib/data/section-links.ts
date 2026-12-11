const sectionHrefs = {
  home: "/#home",
  about: "/#about",
  services: "/#services",
  projects: "/#projects",
  testimonials: "/#testimonials",
  contact: "/#contact",
} as const;

type SectionKey = keyof typeof sectionHrefs;

const pick = (keys: readonly SectionKey[]) =>
  keys.map((key) => ({ key, href: sectionHrefs[key] }));

export const mainMenu = pick([
  "home",
  "about",
  "services",
  "projects",
  "contact",
]);

export const quickLinks = pick([
  "about",
  "services",
  "projects",
  "testimonials",
  "contact",
]);
