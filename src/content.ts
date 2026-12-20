import physioScreen from './assets/work/physio-durvesh.webp'
import physioThumb from './assets/work/physio-durvesh-small.webp'
import chargingScreen from './assets/work/sparkcharge.webp'
import chargingThumb from './assets/work/sparkcharge-small.webp'
import journalScreen from './assets/work/life-chronicle.webp'
import journalThumb from './assets/work/life-chronicle-small.webp'
import chatScreen from './assets/work/chatopia.webp'
import chatThumb from './assets/work/chatopia-small.webp'

export const studio = {
  email: 'contact@anandrise.dev',
  portfolio: 'https://portfolio.anandrise.dev/',
  linkedin: 'https://www.linkedin.com/in/anand-sarolkar-1298b0239/',
}

export type ServiceId = 'web' | 'brand' | 'content' | 'apps'

export const processStages = ['Bring the problem', 'Try a first version', 'Take it over'] as const

interface ProcessExample {
  item: string
  example: string
}

export interface Service {
  id: ServiceId
  short: string
  title: string
  intro: string
  enquiry: string
  outputs: [string, string, string]
  process: [ProcessExample, ProcessExample, ProcessExample]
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
    process: [
      {
        item: 'Your current booking page',
        example:
          '“People call my clinic just to book a visit.” You send the current link, and we agree on what the new site needs to do.',
      },
      {
        item: 'A booking flow to try',
        example:
          'You tap through a booking flow on your own phone and give feedback while it’s easy to change.',
      },
      {
        item: 'Your site and walkthrough',
        example:
          'You get the finished site and a walkthrough showing how to update your hours and booking link yourself.',
      },
    ],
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
      'I design logos and show you how to use them on your website, packaging and signs.',
    enquiry: 'Discuss an identity',
    outputs: ['Logo & wordmark', 'Type & colour', 'Editable templates'],
    process: [
      {
        item: 'Your current label',
        example:
          '“Our coffee bags look like they come from three different roasters.” Send a photo of the shelf so we can see what customers see.',
      },
      {
        item: 'A label at actual size',
        example:
          'Print a first label and wrap it around a bag. We check whether the name and roast are easy to pick out from a few steps away.',
      },
      {
        item: 'Editable packaging files',
        example:
          'Your printer gets the finished artwork. You get an editable label and a type guide so you can add the next roast yourself.',
      },
    ],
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
    process: [
      {
        item: 'A workshop announcement',
        example:
          '“I’m running a pottery class and keep getting the same questions.” Send the details and a studio photo so we can shape the invitation.',
      },
      {
        item: 'A first post and caption',
        example:
          'Read a draft on your phone. Can someone see what they’ll make, when to come and how to book? We edit it together.',
      },
      {
        item: 'A reusable post layout',
        example:
          'You get the ready-to-post artwork, caption and editable layout. Swap in the next date and photo when another class opens.',
      },
    ],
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
    process: [
      {
        item: 'The order you copy twice',
        example:
          '“Every order lands in a form, then I type it into a packing list.” Walk me through one order using the tools you already have.',
      },
      {
        item: 'One connected order',
        example:
          'Send a test order and watch it appear on the packing list. Then change the quantity to check how the update reaches your team.',
      },
      {
        item: 'A working order flow',
        example:
          'You get the connection in your own accounts and a walkthrough of how to change a field or retry an order that didn’t go through.',
      },
    ],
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
    website: 'https://physiodurvesh.com/',
    type: 'Book a home visit',
    description: 'A website for people in Pune who want to see a physiotherapist at home.',
    service: 'web',
    steps: [
      'Check whether Dr. Durvesh visits your area and what a session costs.',
      'Message him on WhatsApp to arrange a home visit or an online appointment.',
    ],
    credit: null,
    preview: {
      screen: physioScreen,
      thumb: physioThumb,
      alt: 'Dr. Durvesh’s homepage with a runner and buttons to book a home visit or open WhatsApp.',
      caption: 'Clinic homepage',
    },
    idea: {
      question: 'How can patients book a home visit?',
      answer: 'They can check the fee and message the physio on WhatsApp.',
    },
  },
  {
    slug: 'sparkcharge',
    name: 'SparkCharge',
    website: null,
    type: 'Book a car charger',
    description: 'An app for booking an electric car charger before you drive there.',
    service: 'apps',
    steps: [
      'Find a charging station and choose a time that fits your day.',
      'Pay for the slot and find it again in your bookings.',
    ],
    credit: 'Built with Mandar Joshi and Abhishek Rai.',
    preview: {
      screen: chargingScreen,
      thumb: chargingThumb,
      alt: 'SparkCharge station booking screen with a date, charger type and available times.',
      caption: 'Sample charging reservation',
    },
    idea: {
      question: 'Can I book a charger before I leave?',
      answer: 'Pick a station and reserve a time for your electric car.',
    },
  },
  {
    slug: 'life-chronicle',
    name: 'Life Chronicle',
    website: null,
    type: 'Keep a daily journal',
    description: 'A journal that invites you to write a little about your day for 100 days.',
    service: 'apps',
    steps: [
      'Give today’s entry a title, write a few lines and add a photo if you like.',
      'Read other people’s entries and leave a comment.',
    ],
    credit: null,
    preview: {
      screen: journalScreen,
      thumb: journalThumb,
      alt: 'Life Chronicle’s journal editor showing a title, a short entry and an option to add a photo.',
      caption: 'Sample journal entry',
    },
    idea: {
      question: 'How can I remember the little things?',
      answer: 'Write a few lines about today and add a photo to remember it by.',
    },
  },
  {
    slug: 'chatopia',
    name: 'Chatopia',
    website: null,
    type: 'Chat with friends',
    description: 'A chat app for talking to one friend or a whole group.',
    service: 'apps',
    steps: [
      'Pick a friend to send a private message, or start a group chat.',
      'See who’s online and read replies as they arrive.',
    ],
    credit: null,
    preview: {
      screen: chatScreen,
      thumb: chatThumb,
      alt: 'Chatopia showing a list of contacts beside a sample book club conversation.',
      caption: 'Sample group conversation',
    },
    idea: null,
  },
] as const
