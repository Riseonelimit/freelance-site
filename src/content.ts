export const studio = {
  email: 'contact@anandrise.dev',
  portfolio: 'https://portfolio.anandrise.dev/',
  github: 'https://github.com/Riseonelimit',
  linkedin: 'https://www.linkedin.com/in/anand-sarolkar-1298b0239/',
}

export type ServiceId = 'web' | 'brand' | 'content' | 'apps'

export interface Service {
  id: ServiceId
  short: string
  title: string
  intro: string
  enquiry: string
  outputs: [string, string, string]
  scope: [string, string][]
}

export const services: Service[] = [
  {
    id: 'web',
    short: 'Websites',
    title: 'Web design & development',
    intro:
      'I design and build websites where people can see your work, book a visit or buy what you sell.',
    enquiry: 'Discuss a website',
    outputs: ['Site structure', 'Interface design', 'Responsive build'],
    scope: [
      [
        'Launch a first site',
        'A site for your practice, shop or studio. We start with the questions customers ask you, then give each one a clear place on the page.',
      ],
      [
        'Rework an existing site',
        'Keep what already works. I can reorganise the pages, redraw the interface and rebuild the parts that get in the way on a phone.',
      ],
      [
        'Connect the last step',
        'Booking, checkout, enquiries or a content editor for your team. I wire up the part that turns a visit into something useful.',
      ],
    ],
  },
  {
    id: 'brand',
    short: 'Identity',
    title: 'Brand identity',
    intro:
      'I draw the mark, choose the type and put them to work across your site, packaging or next launch.',
    enquiry: 'Discuss an identity',
    outputs: ['Logo & wordmark', 'Type & colour', 'Editable templates'],
    scope: [
      [
        'Find the visual direction',
        'Show me your product, the people who buy it and the places they see it. I develop a visual direction around those details.',
      ],
      [
        'Build the identity',
        'A wordmark or symbol, type choices, a colour palette and examples of how they sit together at different sizes.',
      ],
      [
        'Put it in your hands',
        'Artwork in the formats you need, editable layouts and a short guide for whoever makes the next post, sign or page.',
      ],
    ],
  },
  {
    id: 'content',
    short: 'Content',
    title: 'Content design',
    intro:
      'I turn what you know about your business into launch copy, social posts and campaign layouts you can use again.',
    enquiry: 'Discuss content',
    outputs: ['Story & copy', 'Campaign layouts', 'Social templates'],
    scope: [
      [
        'Shape the story',
        'Turn a product walkthrough, a customer question or a conversation with your team into a clear angle for a piece of content.',
      ],
      [
        'Make the campaign',
        'Launch pages, social carousels, email copy and graphics with a consistent voice and a visual connection to your brand.',
      ],
      [
        'Make the next one easier',
        'Reusable layouts and a publishing plan your team can pick up when there’s something new to share.',
      ],
    ],
  },
  {
    id: 'apps',
    short: 'Custom tools',
    title: 'Apps & integrations',
    intro:
      'I connect the apps you already use or build a tool for the job, from a personal tracker to a team booking system.',
    enquiry: 'Discuss a tool',
    outputs: ['Workflow design', 'Custom software', 'App integrations'],
    scope: [
      [
        'Connect existing apps',
        'Move information between a form, a spreadsheet, an inbox or another service you already rely on.',
      ],
      [
        'Build a tool around the job',
        'A personal tracker, a customer portal or an internal app. We start with one real task and build the shortest useful version.',
      ],
      [
        'Take out the repeat work',
        'Generate documents, send routine updates or collect submissions in one place. I work through the exceptions with you before handover.',
      ],
    ],
  },
]

export const projects = [
  {
    slug: 'physio-durvesh',
    name: 'Physio Durvesh',
    type: 'Physiotherapy website',
    description: 'Home visits and online consultations for Dr. Durvesh Gurap in Pune.',
    href: 'https://physiodurvesh.com/',
  },
  {
    slug: 'sparkcharge',
    name: 'SparkCharge',
    type: 'Booking platform',
    description: 'EV charging reservations and payments. Built with Mandar Joshi and Abhishek Rai.',
    href: 'https://github.com/Riseonelimit/SparkCharge',
  },
  {
    slug: 'life-chronicle',
    name: 'Life Chronicle',
    type: 'Personal app',
    description: 'A daily writing challenge with shared journals.',
    href: 'https://github.com/Riseonelimit/LifeChronicle',
  },
  {
    slug: 'chatopia',
    name: 'Chatopia',
    type: 'Messaging app',
    description: 'Direct messages and live group conversations.',
    href: 'https://github.com/Riseonelimit/Chatopia',
  },
]
