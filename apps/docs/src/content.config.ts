import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const editorialSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  draft: z.boolean().default(false),
  order: z.number().default(0),
  pubDate: z.coerce.date().optional(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default("XSI"),
});

const collection = (name: string) =>
  defineCollection({
    loader: glob({ pattern: "**/*.md", base: `./src/content/${name}` }),
    schema: editorialSchema,
  });

export const collections = {
  blog: collection("blog"),
  guides: collection("guides"),
  reference: collection("reference"),
};
