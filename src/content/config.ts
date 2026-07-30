import { defineCollection, z } from 'astro:content';

// FAQ item schema (reused across collections)
const faqItemSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const claimTypes = defineCollection({
  type: 'content',
  schema: z.object({
    // Identifiers per PDF 5.4 (slug is auto-generated from filename)
    type: z.literal('claim-type').optional(),

    // Core fields
    title: z.string(), // Nav/short label
    h1: z.string(), // Page H1
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(155),
    targetKeyword: z.string().optional(),
    schema: z.array(z.string()).default(['Service', 'BreadcrumbList', 'FAQPage']),

    // Hero
    heroSubhead: z.string(),
    headsOfLoss: z.array(z.string()).optional(),
    eligibility: z.string().optional(),
    faqs: z.array(faqItemSchema).optional(),

    // Linking
    relatedClaimTypes: z.array(z.string()).optional(),
    relatedGuides: z.array(z.string()).optional(),
    heroImage: z.string().optional(),

    // Display
    order: z.number(),
    icon: z.string().optional(),
    sensitive: z.boolean().default(false), // For serious injury, medical negligence, fatal
  }),
});

const locations = defineCollection({
  type: 'content',
  schema: z.object({
    // Identifier per PDF 5.5
    type: z.literal('location').optional(),

    // Core fields
    cityName: z.string(),
    region: z.string().optional(),
    country: z.string().default('Scotland'),
    h1: z.string(),
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(155),
    targetKeyword: z.string().optional(),
    schema: z.array(z.string()).default(['Service', 'BreadcrumbList', 'FAQPage']),

    // Hero
    heroSubhead: z.string(),
    localContext: z.string().optional(),
    localNotes: z.string().optional(),
    faqs: z.array(faqItemSchema).optional(),

    // Linking
    nearbyLocations: z.array(z.string()).optional(),
    relatedClaimTypes: z.array(z.string()).optional(),
    heroImage: z.string().optional(),

    // Display
    order: z.number(),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    // Identifier per PDF 5.6
    type: z.literal('guide').optional(),

    // Core fields
    title: z.string(),
    h1: z.string(),
    metaTitle: z.string().max(60).optional(),
    metaDescription: z.string().max(155),
    targetKeyword: z.string().optional(),
    schema: z.array(z.string()).default(['Article', 'BreadcrumbList', 'FAQPage']),

    // Hero
    standfirst: z.string(),
    heroImage: z.string().optional(),

    // Content structure per PDF 5.6
    sections: z.array(z.object({
      heading: z.string(),
      body: z.string(),
    })).optional(),
    keyTakeaways: z.array(z.string()).optional(),
    faqs: z.array(faqItemSchema).optional(),
    disclaimer: z.string().optional(),

    // Linking
    relatedGuides: z.array(z.string()).optional(),
    relatedClaimTypes: z.array(z.string()).optional(),

    // Display
    order: z.number(),
    readingTime: z.string().optional(),

    // Dates
    lastUpdated: z.string().optional(),
  }),
});

const faqs = defineCollection({
  type: 'data',
  schema: z.object({
    category: z.string(),
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

export const collections = { 'claim-types': claimTypes, locations, guides, faqs };
