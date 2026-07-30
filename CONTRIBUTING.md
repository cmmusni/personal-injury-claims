# Contributing

Guidelines for contributing to this project.

## Branching & reviews
- `main` is the source of truth and deploys to production. Do **not** push straight to `main`.
- Work on a **feature branch** and open a **pull request** into `main`.
- Clear commit messages; a short PR description of what changed and how to test.

## Security
- **Never commit secrets** (API keys, `.env`, credentials) or lead data. Use environment variables.

## Previews
- Every PR gets a **Cloudflare Pages preview URL** — verify before merging.

## Quality bar
- Crawlable, server-rendered or static HTML.
- Responsive, accessible (WCAG-minded), strong Core Web Vitals.
- Lead pipeline tested end-to-end.
- Keep `README.md` accurate.
