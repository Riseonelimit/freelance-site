import type { ServiceId } from '../content'

export const editions = {
  web: {
    tab: 'Web',
    title: ['Web', 'design'],
    note: 'From a visit to a booking.',
    link: 'Explore website services',
  },
  brand: {
    tab: 'Brand',
    title: ['Brand', 'identity'],
    note: 'One look, from sign to screen.',
    link: 'Explore brand identity',
  },
  content: {
    tab: 'Content',
    title: ['Content', 'design'],
    note: 'A story worth stopping for.',
    link: 'Explore content design',
  },
  apps: {
    tab: 'Apps',
    title: ['Custom', 'tools'],
    note: 'One place for every enquiry.',
    link: 'Explore apps and integrations',
  },
} satisfies Record<ServiceId, { tab: string; title: [string, string]; note: string; link: string }>
