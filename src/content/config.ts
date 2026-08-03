import { defineCollection, z } from "astro:content";

const linksSchema = z.object({
  project: z.string().optional(),
  pdf: z.string().optional(),
  arxiv: z.string().optional(),
  code: z.string().optional(),
  bibtex: z.string().optional(),
  video: z.string().optional(),
  poster: z.string().optional(),
  supplement: z.string().optional(),
  dataset: z.string().optional(),
  doi: z.string().optional(),
  demo: z.string().optional(),
  updated: z.string().optional(),
  paper: z.string().optional(),
  company: z.string().optional(),
  blog: z.string().optional(),
  repo: z.string().optional(),
}).optional();

const publications = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    authorNote: z.string().optional(),
    year: z.number().int(),
    venue: z.string().optional(),
    summary: z.string().optional(),
    type: z.enum(["conference", "journal", "workshop", "preprint", "thesis", "other"]).default("other"),
    selected: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    links: linksSchema,
  }),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    teaser: z.string().optional(), // path under /public, e.g. "/images/..."
    diagram: z.string().optional(),        // optional figure shown on the detail page
    diagramCaption: z.string().optional(), // optional caption under the diagram
    tagline: z.string().optional(),
    tags: z.array(z.string()).default([]),
    relatedPublications: z.array(z.string()).default([]), // slugs of publications
    links: linksSchema,
  }),
});

const news = defineCollection({
  type: "content",
  schema: z.object({
    date: z.date(),
    title: z.string(),
    link: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string().optional(),
    start: z.string(), // "YYYY-MM"
    end: z.string(),   // "YYYY-MM" or "Present"
    backgroundImage: z.string().optional(), // "/images/..."
    tags: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    impact: z.string().optional(),
    links: linksSchema,
  }),
});

const research_themes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
    order: z.number().int().default(0),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]), // used to match projects/pubs by tags
  }),
});

const teaching = defineCollection({
  type: "content",
  schema: z.object({
    course: z.string(),                  // e.g. "CSCI-B551"
    title: z.string(),
    institution: z.string(),
    term: z.string(),                    // e.g. "Fall 2023"
    year: z.number().int(),              // used for sorting
    role: z.string(),                    // e.g. "Associate Instructor"
    instructor: z.string().optional(),   // professor of record
    slides: z.string().optional(),
    schedule: z.string().optional(),
    level: z.enum(["undergraduate", "graduate"]).optional(),
    enrollment: z.number().int().optional(),
    tags: z.array(z.string()).default([]),
    links: linksSchema,
  }),
});

export const collections = { publications, projects, news, work , research_themes, teaching};