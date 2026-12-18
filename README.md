# Anand Sarolkar · Freelance design & development

A React and TypeScript portfolio for commissioning websites, brand identities, content and custom software. Visitors can explore each service, turn its paper sample over to see the deliverables, and open three folds to follow an example from the first brief to handover.

The closing-time desk lets visitors file an enquiry for follow-up, turn a photo into a draft post and move a workshop date across two connected slips. Each example can start an editable project enquiry. A blank slip opens a prompt for a different everyday problem.

![Anand’s service index, three-fold process leaflet and interactive closing-time desk](docs/preview.webp)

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
| Services, deliverables, process examples, project links and contact details | [Content](src/content.ts) |
| Homepage and compact work index | [Home](src/pages/Home.tsx) |
| Interactive process sheet | [Process sheet](src/components/ProcessSheet.tsx) and [fold styles](src/components/ProcessSheet.css) |
| Closing-time desk | [Desk interactions](src/components/ClosingDesk.tsx) and [desk styles](src/components/ClosingDesk.css) |
| Individual service pages | [Service](src/pages/Service.tsx) |
| Printed artwork and folding motion | [Print designs](src/components/specimenPrint.ts) and [paper renderer](src/components/paperRenderer.ts) |
| Typography, breakpoints and page transitions | [Styles](src/styles.css) |

The enquiry form opens a draft addressed to **contact@anandrise.dev**. Visitors can also copy their brief. The paper controls work with touch and keyboard, and motion follows the visitor’s reduced-motion preference.

The work index includes [Physio Durvesh](https://physiodurvesh.com/), SparkCharge, Life Chronicle and Chatopia. Anand built SparkCharge with Mandar Joshi and Abhishek Rai. Archivo, Manrope and Phosphor license notices are bundled in [public/licenses](public/licenses).

The photo-to-post demonstration uses the Cleveland Museum of Art’s CC0 photograph of *Blue Bottle Vase*, accession 1940.694.2, bequest of James Parmelee. [Collection record and Open Access information](https://www.clevelandart.org/art/1940.694.2)
