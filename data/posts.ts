export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }

export interface Post {
  slug: string
  title: string
  description: string
  date: string // ISO 8601, used for <time>, JSON-LD and sitemap lastmod
  author: { name: string; role: string }
  category: string
  readingMinutes: number
  cover: { src: string; alt: string }
  body: PostBlock[]
}

export const posts: Post[] = [
  {
    slug: 'why-last-click-attribution-lies',
    title: 'Why last-click attribution lies to you',
    description:
      'Last-click models over-credit the bottom of the funnel. Here is how multi-touch attribution changes where your budget goes.',
    date: '2026-11-18',
    author: { name: 'Juno Marlowe', role: 'Head of Data Science' },
    category: 'Attribution',
    readingMinutes: 6,
    cover: { src: '/images/blog/attribution.jpg', alt: 'Abstract bars of light representing marketing channels' },
    body: [
      { type: 'p', text: 'Every marketing team has had the meeting. Search claims the conversion, social claims the conversion, email claims the conversion — and the spreadsheet says all three are right. Last-click attribution settles the argument by fiat: whoever touched the customer last wins.' },
      { type: 'p', text: 'The problem is that customers rarely buy on the first touch. A typical B2B journey in Lumen workspaces includes six to nine interactions across four channels before a deal closes.' },
      { type: 'h2', text: 'What last-click gets wrong' },
      { type: 'ul', items: [
        'It ignores the awareness channels that started the journey.',
        'It rewards branded search, which mostly captures demand other channels created.',
        'It makes upper-funnel spend look unprofitable, so it gets cut — and pipeline dries up a quarter later.',
      ] },
      { type: 'h2', text: 'A fairer model' },
      { type: 'p', text: 'Multi-touch models distribute credit across every interaction. Lumen uses a data-driven approach that compares converting and non-converting paths to estimate each channel’s marginal contribution.' },
      { type: 'quote', text: 'When we switched models, video went from “nice to have” to our second most efficient channel.' },
      { type: 'p', text: 'You do not need to throw out your existing reports. Start by running both models side by side for a month and look at where they disagree. That gap is where your budget is misallocated.' },
    ],
  },
  {
    slug: 'weekly-report-in-five-minutes',
    title: 'The five-minute weekly marketing report',
    description:
      'A practical template for replacing the Monday spreadsheet scramble with an automated, decision-ready report.',
    date: '2026-10-29',
    author: { name: 'Avery Quill', role: 'Growth Lead' },
    category: 'Reporting',
    readingMinutes: 4,
    cover: { src: '/images/blog/report.jpg', alt: 'Glowing dashboard panels arranged in a grid' },
    body: [
      { type: 'p', text: 'Most weekly reports answer “what happened” and stop there. The useful ones answer three questions: what changed, why it changed, and what we should do about it.' },
      { type: 'h2', text: 'The template' },
      { type: 'ul', items: [
        'One headline metric and its week-over-week change.',
        'The two biggest movers, with a one-sentence cause for each.',
        'One recommended action, with an owner.',
      ] },
      { type: 'p', text: 'That is it. Everything else belongs in a dashboard people can open when they need it.' },
      { type: 'h2', text: 'Automating it' },
      { type: 'p', text: 'Lumen Copilot drafts this report every Monday at 8am from your connected sources. You review, edit a sentence or two, and send. Teams tell us it saves three to four hours a week.' },
    ],
  },
  {
    slug: 'catching-tracking-breaks',
    title: 'Catching tracking breaks before your CFO does',
    description:
      'Broken pixels and UTM drift silently corrupt your data. Anomaly detection turns them into a Slack alert instead of a quarterly surprise.',
    date: '2026-09-12',
    author: { name: 'Dex Okonkwo-Ray', role: 'Solutions Engineer' },
    category: 'Data quality',
    readingMinutes: 5,
    cover: { src: '/images/blog/anomaly.jpg', alt: 'A line chart with a highlighted anomaly spike' },
    body: [
      { type: 'p', text: 'A tag manager change goes out on Thursday. Conversions drop 40% on Friday. Nobody notices until the monthly review, and by then three weeks of optimisation decisions were made on bad data.' },
      { type: 'h2', text: 'Why it happens' },
      { type: 'p', text: 'Tracking is a chain of fragile links: pixels, consent banners, UTMs, server-side events, CRM syncs. Any one can break without throwing an error.' },
      { type: 'h2', text: 'How anomaly alerts help' },
      { type: 'ul', items: [
        'Lumen learns the normal range for each metric, by channel and weekday.',
        'Deviations outside that range trigger an alert with the likely cause.',
        'Alerts land in Slack with a link straight to the affected data.',
      ] },
      { type: 'quote', text: 'Copilot flagged a tracking break before our CFO did. That alone paid for it.' },
      { type: 'p', text: 'Set alerts on your five most important metrics first. You can always add more once the team trusts the signal.' },
    ],
  },
]

export const getPost = (slug: string) => posts.find(p => p.slug === slug)
