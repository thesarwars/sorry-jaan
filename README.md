# I'm Sorry, Jaan

A single-page apology, built with Next.js. One long scroll: a candlelit opening,
her portrait brought to life, the honest part, the promises, the framed
illustration, and a "will you forgive me?" that she gets to answer.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Changing the words

Everything you'd want to reword lives in one file: [src/lib/content.ts](src/lib/content.ts).

Set her real name once at the top and the whole page re-addresses itself —
the hero, the thank-you, and the signature all read from it:

```ts
export const HER_NAME = "Jaan";
```

The confessions and promises are plain arrays. Add, remove, or rewrite them
freely; the layouts adapt to however many you leave in.

## The images

| In the page      | File               | Where it came from    |
| ---------------- | ------------------ | --------------------- |
| `public/her.png` | her cut-out        | `portrait.png`        |
| `public/couple.jpg` | the illustration | `animated_sorry.jpeg` |
| `public/me.jpg`  | you                | `heroImage.jpeg`      |

The originals are still in the project root, untouched.

**One thing worth knowing:** `public/her.png` is not a straight copy. The
original cut-out had a 1–3px grey matte ring left over from its background
removal (`rgb(77,80,77)` at ~96 alpha), which read as a hard grey outline once
she was placed on a light background. The version in `public/` has that ring
eroded away and the new edge feathered.

If you redo that, note the trap: the PNG also contains a scatter of interior
pixels at alpha 240–249 — 39 of them, several inside her eyes. A de-fringe that
defines background as "alpha below a threshold" will treat each one as a hole
and erode a 7×7 block around it, which punches her irises out and leaves the
page showing through where her eyes were. **Background has to be defined by
connectivity, not by threshold**: flood fill inward from the image border and
erode only what the fill reaches. Interior speckles are unreachable, so they
survive. `portrait.png` in the project root is the untouched original — always
re-run the pass from that, never from `public/her.png`.

## How she's animated

The portrait isn't a static image sitting in a box. Six layers move
independently ([src/components/HerPortrait.tsx](src/components/HerPortrait.tsx)):

- **Light sweep** — her own PNG is used as a CSS `mask-image`, so a moving
  highlight travels across her dress and hijab and stops exactly at her
  silhouette. That's the `.portrait-mask` / `.shimmer-sweep` pair in
  [globals.css](src/app/globals.css).
- **Rim light** — a second copy of the PNG behind the first, wearing a
  rose-gold `drop-shadow`, pulsing slowly.
- **Warmth wash** — a lamp-coloured glow that breathes over her, masked the
  same way.
- **Breathing** — a slow rise, fall, and half-degree sway.
- **Sparkles** — twinkles scattered over the sequinned areas.
- **Parallax** — she leans a few pixels toward the cursor and drifts against
  the scroll.

The illustration gets a slow Ken Burns drift, a flickering lamp glow pinned to
the actual lamp in the picture, and dust motes rising through the light.

## A trap to avoid if you edit the reveals

A `clipPath` that fully collapses an element (`inset(100% 0 0 0)`) makes it
invisible to `IntersectionObserver` — so Motion's `whileInView` on that same
element **never fires** and it stays hidden forever. Both wipe reveals work
around it by observing an unclipped wrapper with `useInView` and driving
`animate` from the resulting boolean. Same reason the hero's background layers
use `z-0` rather than `-z-10`: a negative-z-index child paints *behind* the
`<body>` background, which had made the illustration invisible.

## Details

- **Music** — the bottom-right toggle synthesises a music box with the Web Audio
  API (I–V–vi–IV, triangle wave plus an octave bell). No audio files, and it
  stays silent until she presses play.
- **Petals** — a canvas of drifting petals over the whole page, seeded so server
  and client render identically.
- **Reduced motion** — `prefers-reduced-motion: reduce` stills the loops, stops
  the petals, and keeps the shy "Not yet…" button from running away. Nothing
  becomes unreadable.
