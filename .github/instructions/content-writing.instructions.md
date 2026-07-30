---
description: "Use when creating or editing Markdown content files for claim types, locations, guides, or FAQs. Ensures content follows compliance rules and Scots-law accuracy requirements."
applyTo: "src/content/**"
---
# Content Writing Rules

## Frontmatter Required
Every content file MUST have complete frontmatter matching the schema in src/content/config.ts.
Run `npm run check` after editing to validate.

## Language Rules
- **Always conditional:** could, may, can often, might be able to
- **Never guarantee:** will, guaranteed, entitled to, promise
- **Customer focus:** "You could receive..." NOT "We will get you..."
- **No timeframes:** Never state how long settlement takes
- **Free = claim check only:** Never imply whole service is free

## Scots-Law Accuracy
- Time limit: 3 years (Prescription and Limitation (Scotland) Act 1973)
- Courts: All-Scotland Personal Injury Court / Court of Session
- Costs: Speculative fee agreements + QOCS (2018 Act)
- Terms: pursuer, defender, solatium, patrimonial loss
- Regulator: Law Society of Scotland
- NEVER mention: OIC portal, whiplash tariff, CFAs, County Courts, claimant/defendant

## Content Flags
If unsure about legal accuracy, add a comment:
```markdown
<!-- FLAG:SCOTS-LAW — [what needs verification] -->
```
If content needs review:
```markdown
<!-- FLAG:CONTENT-NEEDED — Final copy to be reviewed -->
```

## Internal Links
Every content page should link to:
- At least one related page (guide ↔ claim type ↔ location)
- The form page: `[Start Your Free Claim Check →](/start-your-claim)`
- Use relative paths (not absolute URLs)
