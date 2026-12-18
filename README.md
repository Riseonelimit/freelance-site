# Anand Sarolkar · Freelance design & development

A React and TypeScript portfolio for commissioning websites, brand identities, content and custom software. The hero’s paper sample turns once after 3.5 seconds in view to show what’s included. Visitors can flip it themselves at any time, and open three folds to follow an example from the first brief to handover.

The **Ideas I’ve worked on** bento pairs everyday questions with screenshots. Each example and each entry under **Previous work** opens a project page inside the portfolio, with a full-size screen preview. Visitors can add, edit or remove a private idea on their device and carry it into an email enquiry to Anand.

The **Identity** service includes three self-initiated branding studies. Each shows an original logo in colour and one ink alongside its use on packaging, a record sleeve or a shop sign. [View all three designs](docs/branding-preview.webp)

![Anand’s service index, three-fold process leaflet and ideas bento with a space for a visitor’s idea](docs/preview.webp)

## Run locally

Use Node.js 22.12 or a newer supported LTS release.

```sh
npm ci
npm run dev
```

For a production preview, run `npm run build`, then `npm run preview`. Vite writes the static site to `dist/`. Hash routes allow direct links to service pages on static hosts and in subdirectories.

## Make changes

| What to edit | Source |
| --- | --- |
| Services, deliverables, process examples, project stories and contact details | [Content](src/content.ts) |
| Homepage and compact work index | [Home](src/pages/Home.tsx) |
| Interactive process sheet | [Process sheet](src/components/ProcessSheet.tsx) and [fold styles](src/components/ProcessSheet.css) |
| Ideas bento and visitor’s draft | [Ideas](src/components/Ideas.tsx), [styles](src/components/Ideas.css) and [project examples](src/content.ts) |
| Pricing copy and budget entry | [Pricing](src/components/Pricing.tsx) and [estimate slip styles](src/components/Pricing.css) |
| Individual service pages | [Service](src/pages/Service.tsx) |
| Branding concepts, logo applications and original drawings | [Studies](src/branding/studies.ts), [editable artwork](artwork/branding/masters.mjs) and [exported images](src/assets/branding) |
| Individual project pages and full-size screen viewer | [Project](src/pages/Project.tsx) and [screenshots](src/assets/work) |
| Service dropdowns in the leaflet and enquiry form | [Service selector](src/components/ServiceSelect.tsx) |
| Printed artwork and folding motion | [Print designs](src/components/specimenPrint.ts) and [paper renderer](src/components/paperRenderer.ts) |
| Typography, breakpoints and page transitions | [Styles](src/styles.css) |

The enquiry form opens a draft addressed to **contact@anandrise.dev**. Visitors can also copy their brief. The paper controls work with touch and keyboard, and motion follows the visitor’s reduced-motion preference.

The Physio Durvesh preview captures the clinic’s public homepage. The other screens were rendered from the original apps with a sample booking, journal entry and conversation. Anand built SparkCharge with Mandar Joshi and Abhishek Rai. [Physio Durvesh](https://physiodurvesh.com/) · [SparkCharge](https://github.com/Riseonelimit/SparkCharge) · [Life Chronicle](https://github.com/Riseonelimit/LifeChronicle) · [Chatopia](https://github.com/Riseonelimit/Chatopia)

Archivo, Manrope and Phosphor license notices are bundled in [public/licenses](public/licenses).
