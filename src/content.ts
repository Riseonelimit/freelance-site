export const studio = {
  email: 'contact@anandrise.dev',
  portfolio: 'https://portfolio.anandrise.dev/',
  github: 'https://github.com/Riseonelimit',
  linkedin: 'https://www.linkedin.com/in/anand-sarolkar-1298b0239/',
}

export const studies = [
  {
    image: 'orbit',
    name: 'Orbit',
    alt: 'An ember-orange loop with hundreds of fine ridges folding into its centre.',
  },
  {
    image: 'fold',
    name: 'Fold',
    alt: 'A vermilion fan of pleated material twisting into a sweeping S shape.',
  },
  { image: 'bloom', name: 'Bloom', alt: 'Copper-orange layers opening into a sculptural flower.' },
]

export const services = [
  {
    id: 'web',
    short: 'Web design',
    title: 'Web design & development',
    description:
      'A considered home for your business. I map what visitors come to do, design the experience, then build it to work beautifully on the screens they actually use.',
    deliverables: ['Site strategy', 'Interface design', 'React development'],
  },
  {
    id: 'brand',
    short: 'Brand identity',
    title: 'Brand identity',
    description:
      'A visual language you can put to work. We pin down what makes your business yours, then turn it into a mark, type, colour and templates that belong together.',
    deliverables: ['Art direction', 'Visual identity', 'Brand guidelines'],
  },
  {
    id: 'content',
    short: 'Reels & content',
    title: 'Reels & content',
    description:
      'Short-form stories built around what you know best. I work on hooks, scripts, edits and captions so each piece has a reason to earn someone’s attention.',
    deliverables: ['Reel concepts', 'Short-form editing', 'Content planning'],
  },
  {
    id: 'apps',
    short: 'Custom apps',
    title: 'Custom apps & workflows',
    description:
      'A booking flow, a personal tracker or an internal tool. I can connect the apps you already use or build a custom one around the job you need it to do.',
    deliverables: ['App development', 'Tool integration', 'Automation'],
  },
  {
    id: 'growth',
    short: 'Business growth',
    title: 'Business & growth',
    description:
      'We follow the path from first visit to enquiry, find the awkward steps and choose a change worth testing. That might be a clearer offer, a shorter form or a better follow-up.',
    deliverables: ['Journey audits', 'Landing pages', 'Measurement plans'],
  },
] as const

export type ServiceId = (typeof services)[number]['id']

export interface Project {
  slug: string
  name: string
  category: string
  type: string
  summary: string
  imageAlt: string
  screenAlt: string
  headline: string
  context: string
  approach: string
  detail: string
  detailLabel: string
  stack: string[]
  source: string
}

export const projects: Project[] = [
  {
    slug: 'sparkcharge',
    name: 'SparkCharge',
    category: 'EV mobility',
    type: 'Booking platform',
    summary: 'Find a charging station, reserve a slot and pay in one place.',
    imageAlt: 'A charging cable connected to a graphite electric car.',
    screenAlt: 'The original SparkCharge interface with its charging reservation call to action.',
    headline: 'A clearer route to the next charge.',
    context:
      'Finding a charging point answers only half the question. A driver also needs to know when they can plug in. SparkCharge brings discovery and booking into the same journey.',
    approach:
      'Our team connected a map of stations with time-slot reservations and Razorpay payments. Drivers can go from looking for a charger to securing a booking without piecing together separate tools.',
    detailLabel: 'Team & recognition',
    detail:
      'Built by Mandar Joshi, Abhishek Rai and Anand Sarolkar. SparkCharge won first prize at a college project competition.',
    stack: ['React', 'Node.js', 'MongoDB', 'Google Maps API', 'Razorpay'],
    source: 'https://github.com/Riseonelimit/SparkCharge',
  },
  {
    slug: 'life-chronicle',
    name: 'Life Chronicle',
    category: 'Digital journaling',
    type: 'Personal app',
    summary: 'A hundred days of writing, one small memory at a time.',
    imageAlt:
      'An open clothbound notebook with handwriting and a small landscape print in afternoon light.',
    screenAlt: 'The original Life Chronicle welcome screen for its 100-day writing challenge.',
    headline: 'A little room for every day.',
    context:
      'A blank journal can be hard to come back to. Life Chronicle gives writing a simple frame, a 100-day challenge to record the moments that might otherwise slip by.',
    approach:
      'Writers add entries, follow their progress and explore the reflections other people share. Profiles and comments give each entry a place in a wider conversation.',
    detailLabel: 'The daily ritual',
    detail:
      'The editor, day counter and memory cards keep the focus on one entry at a time. Looking back turns a series of small notes into a personal record.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    source: 'https://github.com/Riseonelimit/LifeChronicle',
  },
  {
    slug: 'chatopia',
    name: 'Chatopia',
    category: 'Communication',
    type: 'Real-time app',
    summary: 'A shared space for private conversations and group rooms.',
    imageAlt: 'Two overlapping glass speech bubbles on a deep blue ground.',
    screenAlt: 'The original Chatopia landing page with its invitation to start chatting.',
    headline: 'From a one-to-one to a roomful.',
    context:
      'Private messages and group conversations move at different speeds. Chatopia explores how both can live in a single real-time space.',
    approach:
      'The interface brings contacts, direct messages and group rooms together. Socket.IO carries live updates while authenticated access connects people to their own conversations.',
    detailLabel: 'Project status',
    detail:
      'Chatopia is an ongoing product project. The public source includes the conversation views, participant controls and live messaging interface.',
    stack: ['React', 'TypeScript', 'Socket.IO', 'Supabase', 'Prisma'],
    source: 'https://github.com/Riseonelimit/Chatopia',
  },
]

export const imagePath = (name: string, small = false) =>
  `${import.meta.env.BASE_URL}images/${name}${small ? '-small' : ''}.webp`
