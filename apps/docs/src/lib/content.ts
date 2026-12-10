import { getCollection } from "astro:content";

import type { Section } from "./sections";

export async function getSectionEntries(section: Section) {
  const entries = await getCollection(section, ({ data }) =>
    import.meta.env.DEV ? true : !data.draft,
  );
  return entries.sort((a, b) => {
    if (section === "blog") {
      return (b.data.pubDate?.valueOf() ?? 0) - (a.data.pubDate?.valueOf() ?? 0);
    }
    return a.data.order - b.data.order;
  });
}
