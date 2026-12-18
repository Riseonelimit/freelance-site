# Anand. Independent creative studio

A freelance portfolio for Anand Sarolkar, built with React, TypeScript and Vite. The site brings together websites, brand identity, short-form content, business growth and custom tools.

![Anand’s portfolio with the ember-orange Orbit form study](docs/preview.webp)

## Run locally

Use Node.js 22.12 or later on the 22.x line, or a newer supported LTS release.

```sh
npm ci
npm run dev
```

To build and serve the production version locally, run the following commands.

```sh
npm run build
npm run preview
```

The build writes a static site to `dist/`. Relative asset paths and hash-based case-study routes support hosting in a subdirectory.

## Edit the site

| Content | Location |
| --- | --- |
| Projects, services, social profiles and enquiry address | [src/content.ts](src/content.ts) |
| Homepage, studio introduction and work gallery | [src/pages/Home.tsx](src/pages/Home.tsx) |
| Case-study layout | [src/pages/Project.tsx](src/pages/Project.tsx) |
| Colour, type, layout and motion | [src/styles.css](src/styles.css) |
| Images and original interface captures | [public/images](public/images) |
| Studio reel and timed visual captions | [public/media](public/media) |

The enquiry form prepares an email to **contact@anandrise.dev**. Visitors can send it through their own email app or copy the brief. The site runs without account credentials or a backend.

## Portfolio material

Project descriptions and the studio biography draw on [Anand’s personal portfolio](https://portfolio.anandrise.dev/). Each case study includes an editorial cover, a capture of the original public landing interface and a link to the project. The screens were rendered from these revisions.

| Project | Source |
| --- | --- |
| SparkCharge, a team project by Mandar Joshi, Abhishek Rai and Anand Sarolkar | [SparkCharge at 77c830f](https://github.com/Riseonelimit/SparkCharge/tree/77c830f69e4136b7cd4d6fb1979d6d2af636d26b) |
| Life Chronicle | [LifeChronicle at 617e67e](https://github.com/Riseonelimit/LifeChronicle/tree/617e67e6b16afc57fbf6965cdc36bd3c40137c2d) |
| Chatopia, an ongoing project | [Chatopia at 1964b7e](https://github.com/Riseonelimit/Chatopia/tree/1964b7ec205f3c41e2684f728d9918999cb5210b) |

## Artwork

The built-in image generator produced the three studio form studies and the three editorial project covers. Each image has a 1440-pixel WebP and a 720-pixel sibling ending in `-small.webp`. The 12-second vertical reel animates the three form studies and the studio typography. The exact prompts and output paths are in [the image prompt file](docs/image-prompts.json).

<details>
<summary>Artwork files and generation directions</summary>

| File | Generation direction |
| --- | --- |
| [orbit.webp](public/images/orbit.webp) | A floating, off-centre toroidal knot sculpted from hundreds of fine radial lamellae. Raking upper-left studio light on matte vermilion and copper. A full silhouette against seamless charcoal, photographed in three-quarter view. |
| [fold.webp](public/images/fold.webp) | A pleated, spiralling concertina ribbon sweeping into an S profile. Coral highlights and deep copper shadows on a nearly black ground, with the whole silhouette in frame. |
| [bloom.webp](public/images/bloom.webp) | A radial rosette formed from nested copper-orange paper layers, with a hollow centre and deep shadows. A three-quarter gallery photograph on charcoal. |
| [sparkcharge.webp](public/images/sparkcharge.webp) | A cinematic side-rear close-up of an unbranded graphite electric coupe. Show its charging plug, cable and small citron status light under restrained automotive studio lighting. |
| [life-chronicle.webp](public/images/life-chronicle.webp) | An open ivory journal in afternoon sun on a terracotta desk. A curling handwritten page, a hillside print and an orange ribbon, composed like an analogue magazine cover. |
| [chatopia.webp](public/images/chatopia.webp) | Two overlapping speech bubbles in smoke-blue glass and frosted periwinkle acrylic. Balance them on the right of a cobalt studio composition with broad softbox reflections. |

</details>

Manrope, a display instance of Newsreader Italic, and Phosphor icons are bundled locally. Their license files are in [public/licenses](public/licenses).
