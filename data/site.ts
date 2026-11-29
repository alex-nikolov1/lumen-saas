// Static marketing content. Kept out of components so copy changes never touch markup.

export const nav = [
  { label: 'Features', to: '/#features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
]

export const logos = [
  { name: 'Orbitly', shape: 'rounded-full' },
  { name: 'Fernway', shape: 'rounded-md' },
  { name: 'Kestrel', shape: 'rounded-[50%_0]' },
  { name: 'Halcyon', shape: 'rounded-[4px_50%]' },
  { name: 'Quillo', shape: 'rounded-full' },
  { name: 'Brightpath', shape: 'rounded-lg' },
]

export const features = [
  { title: 'Unified data', body: 'Every ad platform, CRM and store in one model.', icon: 'M4 6c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2zm0 0v12c0 1.1 3.6 2 8 2s8-.9 8-2V6M4 12c0 1.1 3.6 2 8 2s8-.9 8-2' },
  { title: 'AI insights', body: 'Plain-English explanations of what changed and why.', icon: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z' },
  { title: 'Attribution', body: 'Multi-touch models that credit every channel fairly.', icon: 'M6 18a2 2 0 100-4 2 2 0 000 4zm12-8a2 2 0 100-4 2 2 0 000 4zM8 16l8-8M18 18a2 2 0 100-4 2 2 0 000 4zM8 16h8' },
  { title: 'Forecasting', body: 'Predict pipeline and spend weeks before quarter end.', icon: 'M3 17l6-6 4 4 8-8M15 7h6v6' },
  { title: 'Anomaly alerts', body: 'Get pinged in Slack the moment a metric drifts.', icon: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0' },
  { title: 'Auto reports', body: 'Board-ready reports, built and sent on schedule.', icon: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5' },
]

export const benefits = [
  { t: 'Answers, not just charts', d: 'Ask a question in plain language and get the number, the reason and the next step.' },
  { t: 'Hours back every week', d: 'Automated reporting replaces the Monday spreadsheet scramble.' },
  { t: 'Spend where it works', d: 'Budget recommendations grounded in your own attribution data.' },
]

export const attributionBars = [
  { h: 38, l: 'Search' },
  { h: 62, l: 'Social' },
  { h: 48, l: 'Email' },
  { h: 84, l: 'Video' },
  { h: 56, l: 'Display' },
  { h: 70, l: 'Affiliate' },
  { h: 44, l: 'Organic' },
]

export interface Plan {
  name: string
  blurb: string
  monthly: number
  yearly: number // per-month price when billed yearly
  cta: { label: string; to: string }
  features: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  { name: 'Starter', blurb: 'For small teams getting started.', monthly: 29, yearly: 23, cta: { label: 'Start free', to: '/#start' }, features: ['3 seats', '5 data sources', 'Weekly AI digest', 'Email support'] },
  { name: 'Growth', blurb: 'For teams running multi-channel campaigns.', monthly: 79, yearly: 63, cta: { label: 'Start free trial', to: '/#start' }, features: ['10 seats', 'Unlimited data sources', 'Lumen Copilot', 'Multi-touch attribution', 'Priority support'], featured: true },
  { name: 'Scale', blurb: 'For larger orgs with custom needs.', monthly: 199, yearly: 159, cta: { label: 'Talk to sales', to: '/#start' }, features: ['Unlimited seats', 'SSO & audit logs', 'Custom models', 'Dedicated CSM'] },
]

export const testimonials = [
  { text: 'Lumen turned our weekly reporting from a half-day chore into a five-minute read.', name: 'Avery Quill', role: 'Head of Growth, Orbitly', avatar: '/images/avatars/aq.jpg' },
  { text: 'The attribution view finally ended the “which channel gets credit” debate.', name: 'Juno Marlowe', role: 'Performance Lead, Fernway', avatar: '/images/avatars/jm.jpg' },
  { text: 'Copilot flagged a tracking break before our CFO did. That alone paid for it.', name: 'Dex Okonkwo-Ray', role: 'VP Marketing, Halcyon', avatar: '/images/avatars/do.jpg' },
]

export const faqs = [
  { q: 'Which data sources does Lumen connect to?', a: 'Google Ads, Meta, LinkedIn, TikTok, GA4, HubSpot, Salesforce, Shopify and 60+ more, plus CSV and warehouse imports.' },
  { q: 'How does the AI generate insights?', a: 'Lumen models your historical performance, flags meaningful changes, and explains likely causes in plain language with links to the underlying data.' },
  { q: 'Is my data secure?', a: 'Data is encrypted in transit and at rest, never used to train shared models, and access is controlled per workspace.' },
  { q: 'Can I change plans later?', a: 'Yes. Upgrade, downgrade or switch billing period anytime; changes are prorated.' },
  { q: 'Do you offer a free trial?', a: 'Every plan starts with a 14-day free trial. No credit card required.' },
]
