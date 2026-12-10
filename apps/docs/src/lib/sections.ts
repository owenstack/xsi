export const SECTIONS = {
  blog: {
    label: "Blog",
    description: "News, ideas, and updates from the XSI team.",
  },
  guides: {
    label: "Guides",
    description: "Task-focused walkthroughs for getting things done with XSI.",
  },
  reference: {
    label: "Reference",
    description: "Terse, comprehensive details about how XSI works.",
  },
} as const;

export type Section = keyof typeof SECTIONS;

export function isSection(value: string | undefined): value is Section {
  return value === "blog" || value === "guides" || value === "reference";
}

export function sectionEntryHref(section: Section, slug: string): string {
  return `/${section}/${slug}`;
}
