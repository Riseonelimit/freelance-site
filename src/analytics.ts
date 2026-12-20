import { brandStudies } from './branding/studies'
import { projects, services, type ServiceId } from './content'

const containerId = 'GTM-5JQV8V72'
const measurementId = 'G-K7KNQJ90V6'
export const analyticsConfigured = import.meta.env.PROD
export const consentKey = 'anand.analytics-consent'
export type Consent = 'allow' | 'decline' | null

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
const cookiePrefix = 'anand_portfolio'
let started = false
let allowed = false
let lastPage = ''

// Google's tag consumes the standard gtag arguments queue, including calls made while it loads.
function gtag(..._args: unknown[]) {
  const queue = window.dataLayer ??= []
  queue.push(arguments)
}

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(consentKey)
    return value === 'allow' || value === 'decline' ? value : null
  } catch {
    return null
  }
}

export function applyConsent(choice: Consent) {
  const next = analyticsConfigured && choice === 'allow'
  if (next === allowed) return
  allowed = next
  window[`ga-disable-${measurementId}` as const] = !next
  if (started) gtag('consent', 'update', { analytics_storage: next ? 'granted' : 'denied' })
  if (!next) {
    lastPage = ''
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0]
      if (name.startsWith(cookiePrefix + '_')) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + window.location.hostname
        document.cookie = name + '=; Max-Age=0; Path=/'
      }
    }
  }
}

export function trackPage(pathname: string) {
  if (!allowed) return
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
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    gtag('set', {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_prefix: cookiePrefix,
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

export function trackInteraction(event: Interaction, fields: {
  service_id?: ServiceId
  project_id?: typeof projects[number]['slug']
  section_id?: 'services' | 'process' | 'ideas' | 'pricing' | 'work' | 'about'
  enquiry_type?: 'quote' | 'project'
  placement?: 'footer' | 'enquiry_form'
}) {
  if (allowed && started) gtag('event', event, { ...fields, send_to: measurementId })
}
