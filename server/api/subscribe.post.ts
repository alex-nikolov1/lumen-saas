/**
 * POST /api/subscribe — Nitro server route (deployed as a Vercel Function).
 *
 * Validates input server-side (never trust the client), silently accepts
 * honeypot hits so bots get no signal, and returns a small JSON payload.
 * Swap the TODO for your ESP (Resend, Mailchimp, HubSpot…) in production.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface SubscribeBody {
  email?: unknown
  company?: unknown // honeypot
}

export default defineEventHandler(async (event) => {
  const body = await readBody<SubscribeBody>(event).catch(() => null)

  if (!body || typeof body !== 'object') {
    throw createError({ statusCode: 400, statusMessage: 'Bad Request', message: 'Invalid request body.' })
  }

  // Bot filled the hidden field: pretend success, store nothing.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return { ok: true }
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    throw createError({ statusCode: 422, statusMessage: 'Unprocessable Entity', message: 'Please enter a valid email address.' })
  }

  // TODO: forward to your email service provider here.
  console.info(`[subscribe] ${email.replace(/^(.).*(@.*)$/, '$1***$2')}`)

  return { ok: true }
})
