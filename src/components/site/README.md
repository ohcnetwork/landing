# ohc.network site kit

The design foundation for ohc.network, built on [CareUI](https://careui.ohc.network).
See every piece rendered at **`/design`** (noindex).

## Chrome

`SiteHeader` and `SiteFooter` render once in `src/app/layout.tsx`. Do **not**
render a header or footer in a page.

- The IA lives in `nav.ts` (`siteNav` for the header, `footerNav` for the
  footer). Add a page to the menus there, once.
- `/events/3.1-demo` keeps its own dark chrome
  (`hasOwnChrome()` in `nav.ts`).
- `src/components/navbar.tsx` is a stub that renders nothing, and
  `src/components/footer.tsx` now renders only the old closing CTA as a
  `<CtaBand>`. When you rebuild a page, delete `<Navbar />` and replace
  `<Footer />` with your own `<CtaBand>`.
- Wrap page content in `<main>`. The header has a "Skip to content" link to
  `#site-content` (the layout's wrapper), and anchors clear the sticky header.

## Tokens (src/styles/tailwind.css)

Mirrors CareUI's `src/index.css`. Use **semantic tokens only**:

| Use          | Classes                                                          |
| ------------ | ---------------------------------------------------------------- |
| Surfaces     | `bg-background` `bg-soft-background` `bg-muted` `bg-card`        |
| Text         | `text-foreground` `text-muted-foreground` `text-soft-foreground` |
| Lines        | `border-border` `border-strong-border` `ring-border`             |
| Brand        | `bg-primary` `text-primary` `text-primary-foreground`            |
| Emerald ramp | `primary-50` … `primary-950` (the only scale used directly)      |
| Radius       | `rounded-lg` (= `--radius`, 10px), `rounded-xl`, `rounded-2xl`   |

Rules:

- No raw `gray-*`, `blue-*`, `slate-*`, hex colours or `text-black/60`-style
  opacity text. If a text colour is too faint, use a stronger token.
- Spacing in 4px steps (Tailwind's default scale; no `px-[13px]`).
- Cards: `rounded-xl border border-border bg-card shadow-xs`.
- Focus: `focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-indigo-500` (CareUI's ring). Never remove focus styles.
- Dark surfaces: use `<Section tone="primary-dark">` (or the `tone-primary-dark`
  class). It re-points the semantic tokens, so text, cards, borders and
  buttons inside adapt with no extra classes. The `.dark` theme exists but is
  unused.
- Reduced motion is honoured globally (animations and transitions collapse).
- Layouts must work at 360px wide with no horizontal scroll.

## Type: Figtree everywhere

Loaded from `@fontsource-variable/figtree` in the root layout (no `next/font`).
`font-sans` and `font-display` are both Figtree; `font-mono` is Geist Mono.

```tsx
import {
  Eyebrow,
  DisplayTitle,
  PageTitle,
  SectionTitle,
  SubsectionTitle,
  Lead,
  Muted,
} from '@/components/ui/typography'
```

| Component         | Element | Size (mobile → desktop) | Use                        |
| ----------------- | ------- | ----------------------- | -------------------------- |
| `Eyebrow`         | p       | 14px semibold, primary  | Kicker above a title       |
| `DisplayTitle`    | h1      | 40 → 72px bold          | Landing hero, one per page |
| `PageTitle`       | h1      | 36 → 56px bold          | Inner-page hero            |
| `SectionTitle`    | h2      | 30 → 44px semibold      | Each section               |
| `SubsectionTitle` | h3      | 20 → 24px semibold      | Card / column title        |
| `Lead`            | p       | 18 → 20px muted         | Intro under a title        |
| `Muted`           | p       | 14 → 16px muted         | Captions, meta             |

All take `as` to change the element and `className`. No built-in margins.

## CareUI components (src/components/ui)

Copied from the CareUI registry, same API as care_fe: `button`, `card`,
`badge`, `separator`, `tabs`, `accordion` (Base UI underneath).

```tsx
<Button variant="default|secondary|outline|ghost|tertiary|link" size="xs|sm|default|lg|xl">
<Badge variant="primary|neutral|success|info|warning" size="sm|md|lg" dot solid>
<Card><CardHeader><CardTitle/><CardDescription/></CardHeader><CardContent/><CardFooter/></Card>
<Tabs defaultValue="a"><TabsList variant="default|line"><TabsTrigger value="a"/></TabsList><TabsContent value="a"/></Tabs>
<Accordion><AccordionItem value="q1"><AccordionTrigger/><AccordionContent/></AccordionItem></Accordion>
<Separator variant="solid|dashed|dotted" />
```

For a button that navigates, use `ButtonLink` (below), not `<Button>` in `<a>`.

## Site primitives (`import { … } from '@/components/site'`)

```tsx
<ButtonLink href="/contact" variant="outline" size="xl" external?>Talk to us</ButtonLink>

<Container size="default|narrow">…</Container>               // 16/24/32px gutters, max-w-7xl

<PageHero eyebrow title lead actions={<>…</>} media={<DemoClip …/>}
          size="display|page" align="center|left" layout="stacked|split" />

<Section tone="default|muted|primary-dark" spacing="default|compact|none"
         container="default|narrow|none" id aria-labelledby>…</Section>

<SectionHeader eyebrow title lead actions align="left|center"
               size="section|page|display" titleId />

<FeatureGrid columns={2|3|4}>
  <FeatureCard icon={Hospital} title="…" href? linkLabel?="Learn more">Text</FeatureCard>
</FeatureGrid>

<StatBand stats={[{ value: '2,100+', label: 'Facilities', detail?: 'Source' }]} />

<CtaBand eyebrow? title lead? primary={{ href, label }} secondary?={{ href, label }} />

<DemoFeature eyebrow title clip="admission" clipLabel="…" points?={['…']}
             link?={{ href, label }} reverse? priority?>Paragraph</DemoFeature>

<MediaFrame elevated?><DemoClip slug="bed-board" label="…" /></MediaFrame>

// The home page theme (photo and video first, little text):
<MediaHero sources={[{ src: '/x-960.mp4', media: '(max-width: 1024px)' }, { src: '/x.mp4' }]}
           poster="/x.webp" label="What the reel shows" eyebrow title accent? lead? actions? />
// Leave out `sources` for a still photo hero (poster = the photo, label = its alt text).

<PhotoMosaic tiles={[{ src, alt, caption, meta?, href?, position?, wide? }]} />
```

For a page in the home theme, open with `MediaHero` (a silent reel, about
25s, 1280px and 960px cuts plus a webp poster), let photos and films carry
each section, and keep text to an eyebrow, a title and short captions. See
`/showcases` (`src/app/showcases/page.tsx`) and the foundation pages
(`/about`, `/foundation/*`), which also use `FoundationLinks`, `PhotoBand`
and `PortraitGrid` from `src/components/foundation`.

Icons: `lucide-react`, passed as the component (`icon={Siren}`), not an element.

### Demo clips: always lazy

Product video **must** go through `DemoClip` (or `DemoFeature`). It loads
only near the viewport, pauses off screen and unloads when far away; eager
`<video>` tags crashed iPhone Safari tabs. Set `priority` only on the first
clip above the fold. Never use `autoPlay` or `preload="auto"` yourself. With
reduced motion, clips show the poster and wait for play. `label` is required
and should say what the clip shows.

Clips (`public/releases/care-matcha/<slug>.mp4` + `.jpg`, 1280px):
admission, cmdk-search, bed-board, full-screen-encounter, referrals,
immunizations, detected-issues, procedures, questionnaire-studio,
questionnaire-actions, form-filling, drafts, amend, form-templates,
forms-for-anything, workspace-studio, ws-teleicu, ws-wardround, ws-opd,
ws-emergency, ws-specialty (mother & child clinic), schedule-encounter,
diagnostics, medications, printouts, sign-in, facility-overview, appearance,
app-store, questionnaire-plugin, vision-prescription, dental, pressure-sore,
io-balance, build-on-care, filly, ai-vision, metrics, contributors.

### CARE product pages (`src/components/product`)

The `/product/*` pages are about the software, so the product leads and
photos stay small (Bodhi, Dec 2026: "pages for the product"):

- `ProductHero`: dark band, title left, the product large below (an
  `AppWindow`, or `HeroReel` on Core). No photo heroes here.
- `AppWindow`: a `DemoClip` in a browser-style window with a title.
- `ScreenScene`: a feature large in an `AppWindow`, with a small photo of a
  place it is used tucked into the corner as context. Alternate `reverse`.
- `ClipTabs`: one app window, several clips behind tabs (the workspaces).
- `ClipRail`: small clips with a title and one line; swipeable on phones.
- `LiveStatStrip`: four live numbers under a hero.
- `CareLinks`: pills linking the CARE pages, in each hero.

## Page recipe

```tsx
export default function Page() {
  return (
    <main>
      {/* 1. Hero */}
      <PageHero eyebrow="…" title="…" lead="…" actions={…} media={<DemoClip slug="…" label="…" priority />} />

      {/* 2. Value props */}
      <Section>
        <SectionHeader eyebrow="…" title="…" lead="…" />
        <FeatureGrid columns={3} className="mt-12">…FeatureCards</FeatureGrid>
      </Section>

      {/* 3. Demo features, zig-zag */}
      <Section tone="muted">
        <SectionHeader … />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature … />
          <DemoFeature reverse … />
        </div>
      </Section>

      {/* 4. Proof */}
      <Section tone="primary-dark">
        <SectionHeader … />
        <StatBand className="mt-12" stats={…} />
      </Section>

      {/* 5. CTA */}
      <CtaBand title="…" primary={…} secondary={…} />
    </main>
  )
}
```

Alternate `default` and `muted` tones between consecutive sections; use
`primary-dark` at most once per page (plus the CtaBand). Keep one `h1` per page.
