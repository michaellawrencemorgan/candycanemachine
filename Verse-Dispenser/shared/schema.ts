import { z } from "zod";

export const verseCategorySchema = z.enum([
  "hope",
  "love", 
  "faith",
  "comfort",
  "joy",
  "peace",
  "strength",
  "guidance",
  "blessing",
  "christmas"
]);

export type VerseCategory = z.infer<typeof verseCategorySchema>;

export const bibleVerseSchema = z.object({
  id: z.number(),
  book: z.string(),
  chapter: z.number(),
  verse: z.number(),
  text: z.string(),
  reference: z.string(),
  categories: z.array(verseCategorySchema).optional(),
});

export type BibleVerse = z.infer<typeof bibleVerseSchema>;

export const randomVerseResponseSchema = z.object({
  verse: bibleVerseSchema,
});

export type RandomVerseResponse = z.infer<typeof randomVerseResponseSchema>;

export const allCategoriesSchema = z.array(verseCategorySchema);
