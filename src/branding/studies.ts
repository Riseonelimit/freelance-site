import ghatlineLogo from '../assets/branding/ghatline-logo.webp'
import ghatlineBag from '../assets/branding/ghatline-application.webp'
import needleLogo from '../assets/branding/needle-hour-logo.webp'
import needleSleeve from '../assets/branding/needle-hour-application.webp'
import spurloopLogo from '../assets/branding/spurloop-logo.webp'
import spurloopSign from '../assets/branding/spurloop-application.webp'

export const logoGalleryPath = '/services/brand#logo-concepts'
export const studyPath = (slug: string) => '/services/brand/' + slug

// The first swatch is the background for the primary logo.
export const brandStudies = [
  {
    slug: 'ghatline',
    name: 'Ghatline',
    business: 'Coffee roaster',
    brief:
      'A coffee roaster needs people to recognise its bags on a crowded shelf and still tell the blends apart.',
    note: 'The curved bands draw a hillside beneath a small sun. The cream label keeps the name in the same place on every bag and leaves a line for the blend and roast.',
    logo: ghatlineLogo,
    logoAlt: 'A sun above terraced hills, with the Ghatline name in serif lettering.',
    application: ghatlineBag,
    applicationAlt:
      'A pine-green coffee bag with the Ghatline logo and Estate Blend printed on a cream band.',
    caption: 'Coffee bag for the Estate Blend',
    colours: [
      { name: 'Pine', hex: '#193e33' },
      { name: 'Oat', hex: '#f7ebc9' },
      { name: 'Marigold', hex: '#efac4f' },
    ],
  },
  {
    slug: 'needle-hour',
    name: 'Needle Hour',
    business: 'Listening club',
    brief:
      'A listening club gives members a record of the evening’s mix. Its name has to fit both the sleeve and the small label on the record.',
    note: 'The record needle doubles as a clock hand. On the sleeve, the same grooves run right off the edge, with room at the bottom for the name of each mix.',
    logo: needleLogo,
    logoAlt: 'Record grooves and an angled needle next to the stacked Needle Hour name.',
    application: needleSleeve,
    applicationAlt:
      'A black record peeks out of a coral Needle Hour sleeve printed with enlarged plum grooves.',
    caption: 'Record sleeve for the evening mix',
    colours: [
      { name: 'Coral', hex: '#ff917a' },
      { name: 'Plum', hex: '#382137' },
      { name: 'Cream', hex: '#ffedcf' },
    ],
  },
  {
    slug: 'spurloop',
    name: 'Spurloop',
    business: 'Cycle workshop',
    brief: 'A cycle workshop needs a sign that riders can pick out from halfway down the street.',
    note: 'The S bends like a bicycle chain, with a pinhole at each end. Lime lettering on a dark sign keeps the name easy to spot, with the repair services underneath.',
    logo: spurloopLogo,
    logoAlt: 'An S shaped like a bicycle chain plate beside the forward-slanting Spurloop name.',
    application: spurloopSign,
    applicationAlt:
      'A dark Spurloop workshop sign hangs from a metal bracket, with lime lettering advertising repairs and wheel builds.',
    caption: 'Hanging sign for the workshop',
    colours: [
      { name: 'Lime', hex: '#dcf47a' },
      { name: 'Midnight', hex: '#19313b' },
      { name: 'Steel', hex: '#b2c9ce' },
    ],
  },
] as const

export type BrandStudy = (typeof brandStudies)[number]
