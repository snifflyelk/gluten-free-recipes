import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const CONTACT_TO_EMAIL = 'olavborl10@gmail.com'

interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
  formStartedAt?: string
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const MIN_FORM_FILL_MS = 4000
const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function validatePayload(payload: ContactPayload): string | null {
  if (!payload.name.trim()) return 'Name is required.'
  if (!payload.email.trim()) return 'Email is required.'
  if (!payload.subject.trim()) return 'Subject is required.'
  if (!payload.message.trim()) return 'Message is required.'
  return null
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown'
  }

  const realIp = request.headers.get('x-real-ip')
  return realIp?.trim() || 'unknown'
}

function checkRateLimit(clientIp: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const current = rateLimitStore.get(clientIp)

  if (!current || now > current.resetAt) {
    rateLimitStore.set(clientIp, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return { limited: false, retryAfterSeconds: 0 }
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    }
  }

  rateLimitStore.set(clientIp, { ...current, count: current.count + 1 })
  return { limited: false, retryAfterSeconds: 0 }
}

function validateFormTiming(payload: ContactPayload): string | null {
  const startedAt = Number(payload.formStartedAt || 0)
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return 'Invalid form timing.'
  }

  const elapsed = Date.now() - startedAt
  if (elapsed < MIN_FORM_FILL_MS) {
    return 'Please wait a moment before sending your message.'
  }

  if (elapsed > MAX_FORM_AGE_MS) {
    return 'This form session is too old. Please refresh and try again.'
  }

  return null
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload

    // Silent success for bots that fill the honeypot field.
    if ((payload.website || '').trim() !== '') {
      return NextResponse.json({ ok: true })
    }

    const timingError = validateFormTiming(payload)
    if (timingError) {
      return NextResponse.json({ error: timingError }, { status: 400 })
    }

    const clientIp = getClientIp(request)
    const rateLimit = checkRateLimit(clientIp)
    if (rateLimit.limited) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfterSeconds),
          },
        }
      )
    }

    const validationError = validatePayload(payload)

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 })
    }

    const smtpHost = process.env.SMTP_HOST
    const smtpPort = Number(process.env.SMTP_PORT || '587')
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: 'Email service is not configured on the server.' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const safeName = escapeHtml(payload.name.trim())
    const safeEmail = escapeHtml(payload.email.trim())
    const safeSubject = escapeHtml(payload.subject.trim())
    const safeMessage = escapeHtml(payload.message.trim()).replace(/\n/g, '<br />')

    await transporter.sendMail({
      from: `GF MealMap Contact <${smtpUser}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: payload.email.trim(),
      subject: `Contact form: ${payload.subject.trim()}`,
      text: [
        `Name: ${payload.name.trim()}`,
        `Email: ${payload.email.trim()}`,
        `Subject: ${payload.subject.trim()}`,
        '',
        'Message:',
        payload.message.trim(),
      ].join('\n'),
      html: `
        <h2>New contact form message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong><br />${safeMessage}</p>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
