---
name: blog-writing
description: Draft, revise or review posts for the Open Healthcare Network blog (content/blog) from call transcripts, notes and product updates. Use for CARE, HMIS, deployment and monthly update articles, and for posts in the Clinical Call and Community Call series.
---

# OHC blog writing

Posts on ohc.network/blog are Markdown files in `content/blog/`. They are public, so write every post for a reader outside OHC who was not on the call.

## Workflow

1. Read the sources, then one or two posts in `content/blog/` that cover the same product, deployment or series. Follow their frontmatter and heading style.
2. Pull out dates, roles, organisations, workflows, outcomes, decisions and open questions. Keep pilots, demos, proposals and shipped work apart.
3. Write a descriptive title and an excerpt of one or two sentences. Date the post on the day the call or event happened. If the year is unclear, ask rather than guess.
4. Open with the concrete event or change and why it matters to the reader. Use descriptive `##` headings and plain paragraphs. End with what happens next, grounded in the source, not with a promise.
5. If the post belongs to a series, also follow [references/series.md](references/series.md).
6. Validate (see below) before you commit.

Ask a short question only when a missing fact would make the post wrong. Never invent a name, date, outcome, rollout status or decision.

## Writing rules

- **People.** Name no one from an internal call. Use roles: "OHC's clinical lead", "the product team", "an engineer", "the designer". Organisations and public deployments may be named.
- **Source of truth.** The call transcript wins over notes and AI meeting recaps. Recaps mishear names and turn proposals into decisions; check every recap claim against the transcript.
- **Status.** Say what stage a thing is at, as the source says it: demoed, piloted, merged, released. A plan nobody confirmed is "under consideration", not decided. Describe AI features only at the stage the source reports.
- **Framing CARE.** Don't frame CARE by its limitations ("CARE cannot…", "there is no way to…", "gaps", "breaks"). Say the same thing as what clinicians asked for, what is being added, or the direction agreed.
- **Benefit first.** For any feature, say what it lets the user do, not only what changed in the screen.
- **Plain language.** No marketing adjectives. Explain an acronym the first time it appears.

## Frontmatter and publishing

Every post has `title`, `excerpt`, `publishedAt`, `author` (`name: Open Healthcare Network Foundation`), `categories` (title and slug; reuse slugs that already exist) and `mainImage`. Series posts add the fields in [references/series.md](references/series.md).

- **Sitemap.** The blog finds posts by itself, but `src/app/sitemap.ts` lists each article route by hand. Add `/blog/<slug>` there once.
- **Cover and social card.** Each post needs `public/blog/covers/<slug>.svg` and `public/blog/og/<slug>.png`. Generate them for the new post only:

  ```sh
  node scripts/generate-blog-covers.mjs <slug>
  ```

  Never run the generator without a slug. With no argument it regenerates every cover and rewrites `mainImage` in every post.

## Validation

- Parse the frontmatter: title, excerpt, date, author, category slugs and image paths are present and correct.
- Re-read every concrete claim against the source, and check that the post keeps the source's uncertainty.
- Check the post against the writing rules above, including its title, excerpt and highlights.
- The cover SVG and social PNG exist, and the sitemap lists the route once.
- Run `npm run test:blog`, `npm run lint` and `npm run build`. Read the diff for unrelated or site-wide changes.
