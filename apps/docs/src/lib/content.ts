import { getEmDashCollection } from "emdash";

import type { Section } from "./sections";

export async function getSectionEntries(section: Section) {
  const { entries, error } = await getEmDashCollection(section, {
    orderBy: { order: "asc" },
  });

  if (error) throw error;
  return entries;
}
