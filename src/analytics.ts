import { brandStudies } from './branding/studies'
import { projects, services, type ServiceId } from './content'

const containerId = 'GTM-5JQV8V72'
const measurementId = 'G-K7KNQJ90V6'
const disableFlag = `ga-disable-${measurementId}` as const
const cookielessRegions = [
  'AT', 'BE', 'BG', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GB', 'GR',
  'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT',
  'RO', 'SE', 'SI', 'SK',
]

declare global {
  interface Window {
    dataLayer?: (IArguments | { 'gtm.start': number; event: 'gtm.js' })[]
    gtag?: typeof gtag
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

const pagePaths = new Set([
  '/',
  ...services.map(({ id }) => '/services/' + id),
  ...projects.map(({ slug }) => '/work/' + slug),
  ...brandStudies.map(({ slug }) => '/services/brand/' + slug),
])
let started = false
let lastPage = ''

// Google's tag consumes the standard gtag arguments queue, including calls made while it loads.
function gtag(..._args: unknown[]) {
  const queue = window.dataLayer ??= []
  queue.push(arguments)
}

function hasSavedOptOut() {
  try {
    return localStorage.getItem('anand.analytics-consent') === 'decline'
  } catch {
    return false
  }
}

export function trackPage(pathname = '/') {
  if (!import.meta.env.PROD || window[disableFlag] || (!started && hasSavedOptOut())) return
  const path = pathname.replace(/\/+$/, '') || '/'
  const siteRoot = new URL('./', location.href)
  const page = new URL(pagePaths.has(path) ? path.slice(1) : 'not-found', siteRoot).href
  if (page === lastPage) return
  const context = {
    page_location: page,
    page_title: document.title,
    page_referrer: lastPage || (document.referrer ? new URL(document.referrer).origin : ''),
  }
  if (!started) {
    window.gtag ??= gtag
    gtag('consent', 'default', {
      region: cookielessRegions,
      analytics_storage: 'denied',
    })
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    gtag('set', {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_prefix: 'anand_portfolio',
      cookie_domain: window.location.hostname,
    })
    const campaign = new URLSearchParams(location.search)
    for (const [tag, field] of [
      ['utm_source', 'campaign_source'],
      ['utm_medium', 'campaign_medium'],
      ['utm_campaign', 'campaign_name'],
    ]) {
      const value = campaign.get(tag)
      if (value && /^[\w-]{1,100}$/.test(value)) gtag('set', field, value)
    }
  }
  gtag('set', context)
  if (!started) {
    // The published container configures the GA4 destination on its startup event.
    window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId
    document.head.append(script)
    started = true
  }
  lastPage = page
  gtag('event', 'page_view', { ...context, send_to: measurementId })
}

type Interaction =
  | 'section_select'
  | 'service_details_view'
  | 'project_preview_open'
  | 'enquiry_open'
  | 'email_draft_requested'
  | 'brief_copied'
  | 'email_link_click'
  | 'contact_save'
  | 'card_open'
  | 'card_contact_view'
  | 'card_link_click'

export function trackInteraction(event: Interaction, fields: {
  service_id?: ServiceId
  project_id?: typeof projects[number]['slug']
  section_id?: 'services' | 'process' | 'ideas' | 'pricing' | 'work' | 'about'
  enquiry_type?: 'quote' | 'project'
  placement?: 'footer' | 'enquiry_form' | 'digital_card'
  link_type?: 'service' | 'portfolio' | 'linkedin'
}) {
  if (started && !window[disableFlag]) gtag('event', event, { ...fields, send_to: measurementId })
}
