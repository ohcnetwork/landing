# Series posts

Series are defined in `src/lib/blog-series.ts`. A post joins a series by carrying the series' slug as a category, and it is numbered by date within the series. To add a series, add an entry there and put its slug in each post's categories.

Every meeting gets one post, dated on the meeting day. All series posts carry `highlights`: three or four sentences shown as "At a glance", each one a complete point a reader can take away without reading further.

## Clinical Call (`clinical-meet`)

The weekly clinical review, shown publicly as "Clinical Call · Meeting notes". The slug, URLs and file names keep `clinical-meet`.

Frontmatter on top of the usual fields:

```yaml
categories:
  - title: Clinical Call
    slug: clinical-meet
highlights:
  - …
decisions:
  - Only what the group agreed on the call.
openQuestions:
  - What was raised but left open.
cover:
  term: Video consultation      # the clinical term the call worked on
  resource: Encounter           # the FHIR R5 resource it maps to
  fields:
    - class
```

A proposal nobody settled goes in `openQuestions` or is described as under consideration, never in `decisions`.

## Community Call (`community-call`)

The fortnightly call where the CARE team demos what it built in the sprint. The post shows what engineers and designers demoed and what each demo means for the people who use CARE.

Frontmatter lists every demo:

```yaml
demos:
  - title: Encounter workspaces a facility can design
    area: Core
    pr: [care_fe#16914, care_fe#17014, care#3817]
  - title: A quicker way to add medicines
    area: Core
    pr: care_fe#17572 (open)
  - title: ABDM milestones 1 to 4
    area: Plugins
    repo: https://github.com/ohcnetwork/care-abdm
```

- **No status labels** (no "shipped", "in progress"). A demo shows only its PR tags: a merged PR is written plain and renders in GitHub's merged purple; an open PR gets ` (open)` and renders grey.
- **Never list a closed PR.** Find the PR that actually merged the work, even when it is a large release PR.
- **Link PRs, not repositories,** wherever a PR exists, docs work included. Use `repo:` only when there is no PR.

- **Order.** Lead `demos` with the headline demos: the cover lists the first ones.

The body has one `##` section per area and one `###` section per demo. Each demo's `###` heading must match its `title` exactly, or the post won't show its PR tags (`src/lib/demos.ts`). Say what each demo lets a user do, and, where it has happened, what has landed since the call.

## Media

Store a post's media in `public/blog/community-call/<slug>/` and embed it with Markdown image syntax. The alt text describes what is on screen; the image title becomes the caption:

```md
![A blood count request on a phone, with Request, Specimen, Results and Review tabs](/blog/community-call/<slug>/service-request-phone.jpg "The service request page on a phone.")
```

An `.mp4` embedded this way plays as a demo clip, using the `.jpg` of the same name as its poster. Keep clips short and silent (about 10 s, 1080p, H.264).

`npm run test:blog` enforces the budget in `scripts/blog-media.test.mjs`: 600 KB per clip, 250 KB per still, 2 MB per post. Re-encode anything over budget rather than raising the limit.

- Shoot media yourself on a local CARE instance. Frames grabbed from call recordings and small PR screenshots are too low in quality.
- Prefer the most interesting part of the feature for the user.
- Crop out browser URL bars.
- Every name on screen (facility, patient, staff, medicine, service request, category) must be invented and look real. No fixture names, test strings or login usernames.
- Pick screens and dates that match the call, such as a November date range for a November post.
