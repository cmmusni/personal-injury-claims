# Content Collection Templates & Schemas

## Overview

All dynamic content uses Astro Content Collections with Zod-validated frontmatter schemas. This ensures:
- Type safety across all content
- Consistent structure for shared templates
- Easy for non-developers to add/edit content (it's just Markdown)
- Scalable — add new claim types, locations, or guides by adding a file

## Content Collection Config

**File:** `src/content/config.ts`

```typescript
import { defineCollection, z } from 'astro:content';

const claimTypes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string().max(160),
    h1: z.string(),
    excerpt: z.string().max(200),
    icon: z.string().optional(), // Icon identifier for cards
    order: z.number(), // Display order in listings
    relatedGuides: z.array(z.string()).optional(), // Slugs of related guides
    relatedLocations: z.array(z.string()).optional(),
    scotsLawNotes: z.string().optional(), // Key legal points for this type
    datePublished: z.string(),
    dateModified: z.string(),
  }),
});

const locations = defineCollection({
  type: 'content',
  schema: z.object({
    city: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string().max(160),
    h1: z.string(),
    excerpt: z.string().max(200),
    region: z.string(), // e.g., "Central Belt", "Highlands"
    postcodePrefix: z.string(), // e.g., "G", "EH"
    population: z.string().optional(), // For context only
    localCourtInfo: z.string().optional(),
    relatedClaimTypes: z.array(z.string()).optional(),
    datePublished: z.string(),
    dateModified: z.string(),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string().max(160),
    h1: z.string(),
    excerpt: z.string().max(200),
    readingTime: z.string(), // e.g., "5 min read"
    schemaType: z.enum(['Article', 'HowTo']).default('Article'),
    relatedClaimTypes: z.array(z.string()).optional(),
    relatedGuides: z.array(z.string()).optional(),
    datePublished: z.string(),
    dateModified: z.string(),
    // HowTo-specific (for "what to do after accident" guide)
    howToSteps: z.array(z.object({
      name: z.string(),
      text: z.string(),
    })).optional(),
  }),
});

const faqs = defineCollection({
  type: 'data', // YAML, not Markdown
  schema: z.object({
    category: z.string(),
    questions: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })),
  }),
});

export const collections = {
  'claim-types': claimTypes,
  locations,
  guides,
  faqs,
};
```

---

## Claim Type Template

**File:** `src/content/claim-types/road-traffic-accidents.md` (example)

```markdown
---
title: "Road Traffic Accident Claims"
metaTitle: "Road Traffic Accident Claims in Scotland | Personal Injury Claims"
metaDescription: "Been injured in a road traffic accident in Scotland? You could be entitled to compensation. Free, no-obligation claim check. Specialist Scottish solicitors."
h1: "Road Traffic Accident Claims in Scotland"
excerpt: "If you've been injured in a road traffic accident in Scotland, you may be able to claim compensation through our specialist partner solicitors."
icon: "car"
order: 1
relatedGuides: ["what-to-do-after-accident", "claim-time-limits-scotland", "no-win-no-fee-explained"]
relatedLocations: ["glasgow", "edinburgh", "aberdeen"]
scotsLawNotes: "3-year limitation. No OIC portal. No whiplash tariff. QOCS applies."
datePublished: "2026-07-01"
dateModified: "2026-07-01"
---

<!-- FLAG:CONTENT-NEEDED — Final copy to be reviewed -->

## What Is a Road Traffic Accident Claim?

If you've been injured in a road traffic accident in Scotland that wasn't your fault, you could be entitled to pursue a personal injury claim for compensation. This applies whether you were a driver, passenger, cyclist, motorcyclist, or pedestrian.

## Am I Eligible to Claim?

You may be eligible to make a road traffic accident claim in Scotland if:

- You were injured in an accident that was partly or wholly someone else's fault
- The accident happened in Scotland (or you are based in Scotland)
- The accident occurred within the last 3 years (under the Prescription and Limitation (Scotland) Act 1973)

## What Compensation Could I Receive?

<!-- FLAG:SCOTS-LAW — Confirm compensation brackets are appropriate for Scotland -->

Every claim is different, but compensation in road traffic accident cases may cover:

- **Pain and suffering** (solatium) for your injuries
- **Loss of earnings** if you've been unable to work
- **Medical expenses** and rehabilitation costs
- **Travel costs** related to your injury
- **Future losses** if your injury has long-term effects

## How "No Win No Fee" Works in Scotland

In Scotland, road traffic accident claims can often be pursued on a "no win no fee" basis through a speculative fee agreement with your solicitor. This means:

- If your claim is unsuccessful, you won't pay your solicitor's fees
- Scotland's QOCS rules mean you generally won't be liable for the defender's expenses either
- You only pay if your claim succeeds

## How to Start Your Claim

Starting a road traffic accident claim in Scotland is straightforward:

1. **Complete our free claim check** — tell us what happened
2. **We'll review your case** and match you with a specialist Scottish solicitor
3. **Your solicitor pursues your claim** — on a no win no fee basis where applicable

[Start Your Free Claim Check →](/start-your-claim)

## Important: Time Limits in Scotland

In Scotland, you generally have **3 years** from the date of your road traffic accident to raise a personal injury action. This is set by the Prescription and Limitation (Scotland) Act 1973. Don't delay — the sooner you start, the stronger your claim may be.
```

---

## Location Template

**File:** `src/content/locations/glasgow.md` (example)

```markdown
---
city: "Glasgow"
metaTitle: "Personal Injury Claims in Glasgow | Free Claim Check"
metaDescription: "Injured in Glasgow? You could claim compensation with specialist Scottish solicitors. Free, no-obligation claim check. No win no fee available."
h1: "Personal Injury Claims in Glasgow"
excerpt: "If you've been injured in Glasgow, our partner solicitors could help you pursue a personal injury claim. Free claim check, no obligation."
region: "Central Belt"
postcodePrefix: "G"
population: "635,000"
localCourtInfo: "Personal injury claims in Glasgow are typically heard at the All-Scotland Personal Injury Court in Edinburgh, which has jurisdiction across all of Scotland."
relatedClaimTypes: ["road-traffic-accidents", "accidents-at-work", "slips-trips-falls"]
datePublished: "2026-07-01"
dateModified: "2026-07-01"
---

<!-- FLAG:CONTENT-NEEDED — Final copy to be reviewed -->

## Personal Injury Claims in Glasgow

If you've been injured in an accident in Glasgow that wasn't your fault, you could be entitled to compensation. Whether it happened on Glasgow's roads, in a workplace, or in a public place, our partner solicitors — regulated by the Law Society of Scotland — may be able to help you pursue your claim.

## Types of Claims We Cover in Glasgow

We help people across Glasgow with a wide range of personal injury claims:

- **Road traffic accidents** — on the M8, city centre, or anywhere in the Glasgow area
- **Accidents at work** — factories, offices, construction sites, warehouses
- **Slips, trips and falls** — in shops, restaurants, pavements, public spaces
- **Clinical negligence** — NHS Greater Glasgow and Clyde, private healthcare
- **Industrial disease** — asbestos exposure, occupational illness
- **Serious injuries** — head injuries, spinal injuries, life-changing conditions

## How Claims Work in Glasgow

Personal injury claims in Glasgow follow the same process as elsewhere in Scotland:

1. **Free claim check** — tell us what happened, with no obligation
2. **Specialist solicitor** — we match you with a regulated Scottish solicitor experienced in your type of claim
3. **Your claim is pursued** — through the All-Scotland Personal Injury Court or the Court of Session for higher-value cases

## No Win No Fee in Glasgow

Claims in Glasgow can often be pursued on a no win no fee basis through a speculative fee agreement. With Scotland's QOCS protection, if your claim is unsuccessful, you generally won't face the other side's legal expenses either.

## Time Limits

You generally have 3 years from the date of your injury to raise an action. Don't wait — [start your free claim check today](/start-your-claim).
```

---

## Guide Template

**File:** `src/content/guides/claim-time-limits-scotland.md` (example)

```markdown
---
title: "Claim Time Limits in Scotland"
metaTitle: "Claim Time Limits in Scotland — The 3-Year Rule | Personal Injury Claims"
metaDescription: "How long do you have to make a personal injury claim in Scotland? Learn about the 3-year time limit under Scots law and the exceptions that may apply."
h1: "Claim Time Limits in Scotland — The 3-Year Rule"
excerpt: "In Scotland, you generally have 3 years to raise a personal injury action. Here's what you need to know about time limits under Scots law."
readingTime: "4 min read"
schemaType: "Article"
relatedClaimTypes: ["road-traffic-accidents", "accidents-at-work", "clinical-negligence"]
relatedGuides: ["how-claims-process-works-scotland", "what-to-do-after-accident"]
datePublished: "2026-07-01"
dateModified: "2026-07-01"
---

<!-- FLAG:SCOTS-LAW — Full content needs solicitor sign-off -->

## How Long Do I Have to Make a Claim in Scotland?

In Scotland, the general time limit for raising a personal injury action is **3 years** from the date of injury. This is set by the **Prescription and Limitation (Scotland) Act 1973** (section 17).

This means you must generally commence court proceedings within 3 years, or your right to claim may be lost.

## When Does the 3-Year Period Start?

The clock typically starts on:

- **The date of the accident** — for most injuries
- **The date of knowledge** — if you didn't immediately know you were injured, the 3 years may run from when you first became aware (or reasonably should have become aware)

This "date of knowledge" rule is particularly relevant in:
- Clinical negligence cases (where harm may not be apparent immediately)
- Industrial disease cases (where conditions develop over years)

## Exceptions to the 3-Year Rule

<!-- FLAG:SCOTS-LAW — Confirm children's limitation runs from age 16 in Scotland, not 18 -->

There are some important exceptions:

- **Children:** Time generally does not begin to run until the child's 16th birthday, giving them until age 19 to raise an action
- **Mental incapacity:** The time limit may be suspended while a person lacks legal capacity
- **Late claims (s.19A):** The court has discretion to allow claims outside the 3-year period in exceptional circumstances, though this is not guaranteed

## How This Differs from England

It's important to understand that Scotland has its own limitation rules:

- Scotland: 3 years (Prescription and Limitation (Scotland) Act 1973)
- England & Wales: also 3 years but under different legislation (Limitation Act 1980)
- The rules on children's claims and date of knowledge differ between jurisdictions

**This site covers Scottish claims only.** If your accident happened in England or Wales, different rules apply.

## Don't Wait — Start Your Claim

Even if you're within the 3-year limit, it's always better to start sooner:

- Evidence is fresher
- Witnesses are easier to trace
- Medical records are more readily available

[Start your free claim check today →](/start-your-claim)
```

---

## FAQ Template

**File:** `src/content/faqs/general.yaml`

```yaml
category: "General"
questions:
  - question: "How long do I have to make a personal injury claim in Scotland?"
    answer: "In Scotland, you generally have 3 years from the date of your injury (or the date you became aware of it) to raise a personal injury action. This is set by the Prescription and Limitation (Scotland) Act 1973."

  - question: "What does 'no win no fee' mean in Scotland?"
    answer: "In Scotland, 'no win no fee' is delivered through a speculative fee agreement with your solicitor. If your claim is unsuccessful, you won't have to pay your solicitor's fees. Scotland also has QOCS protection, meaning you generally won't be liable for the other side's expenses either."

  - question: "How much could my claim be worth?"
    answer: "Every personal injury claim is different, and the amount of compensation depends on the severity of your injuries and your financial losses. We can't guarantee specific amounts, but a specialist solicitor can give you an indication once they've reviewed your case."

  - question: "Do I have to go to court?"
    answer: "Most personal injury claims in Scotland are settled without going to court. However, if a settlement can't be reached, your case may be heard at the All-Scotland Personal Injury Court or the Court of Session."

  - question: "Is this service really free?"
    answer: "Our initial claim check is completely free and there's no obligation. If you proceed, your solicitor may offer a 'no win no fee' arrangement through a speculative fee agreement, meaning you only pay if your claim succeeds."

  - question: "What types of injuries can I claim for?"
    answer: "You may be able to claim for a wide range of injuries including road traffic accidents, accidents at work, slips and falls, clinical negligence, industrial disease, and serious or catastrophic injuries — provided the accident happened in Scotland or you're based in Scotland."

  - question: "Will making a claim affect my employment?"
    answer: "It is unlawful for an employer to dismiss you or treat you unfairly because you've made a personal injury claim. Your employment rights are protected by law."

  - question: "What information do I need to start a claim?"
    answer: "To get started, we'll need your basic contact details, what type of injury you have, when and where it happened, and a brief description. You don't need to have all the details — our partner solicitors can help gather evidence once your claim is underway."

  - question: "Are you a law firm?"
    answer: "No. We are an introducer service that connects injured people in Scotland with regulated solicitor firms who specialise in personal injury claims. Our partner solicitors are regulated by the Law Society of Scotland."

  - question: "What is the All-Scotland Personal Injury Court?"
    answer: "The All-Scotland Personal Injury Court is a specialist court based in Edinburgh that handles personal injury cases from across Scotland. It was established to provide dedicated expertise in personal injury law."
```

---

## How to Add New Content

### Adding a new claim type:
1. Create `src/content/claim-types/new-claim-type.md`
2. Add all required frontmatter fields (see schema above)
3. Write content body in Markdown
4. Run `npm run check` to validate schema
5. Page auto-generates at `/claims/new-claim-type`

### Adding a new location:
1. Create `src/content/locations/new-city.md`
2. Add all required frontmatter fields
3. Write content body
4. Page auto-generates at `/locations/new-city`

### Adding a new guide:
1. Create `src/content/guides/new-guide.md`
2. Add all required frontmatter fields
3. Write long-form content
4. Page auto-generates at `/guides/new-guide`

### Adding FAQs:
1. Edit `src/content/faqs/general.yaml` or create a new YAML file
2. Add question/answer pairs
3. They appear on the FAQ page automatically
