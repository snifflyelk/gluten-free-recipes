'use client'

import { useState, useRef } from 'react'
import Button from '@/components/Button'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  website: string
  formStartedAt: string
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
    formStartedAt: String(Date.now()),
  })
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const body = await response.json().catch(() => ({ error: 'Failed to send message.' }))
        setStatus('error')
        setErrorMessage(body.error || 'Failed to send message.')
        return
      }

      setStatus('sent')
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
        formStartedAt: String(Date.now()),
      })
    } catch {
      setStatus('error')
      setErrorMessage('Could not send your message. Please try again.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-3xl bg-green-50 dark:bg-dark-surface border border-green-200 dark:border-dark-border">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-brown-700 dark:text-dark-text mb-2">Message received!</h3>
        <p className="text-warm-gray-500 dark:text-dark-muted mb-6">
          Thank you for reaching out. I&apos;ll get back to you within a day or two.
        </p>
        <Button variant="outline" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    )
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-beige-300 dark:border-dark-border bg-white dark:bg-dark-card text-brown-700 dark:text-dark-text placeholder:text-warm-gray-400 dark:placeholder:text-dark-muted focus:outline-none focus:ring-2 focus:ring-terracotta-400 focus:border-transparent transition-shadow duration-200'

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field: should stay empty for real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update('website')}
        />
      </div>

      <input
        type="hidden"
        name="formStartedAt"
        value={form.formStartedAt}
        onChange={update('formStartedAt')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brown-600 dark:text-dark-text mb-1.5">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            placeholder="Astrid Hansen"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brown-600 dark:text-dark-text mb-1.5">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
            placeholder="astrid@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-brown-600 dark:text-dark-text mb-1.5">
          Subject
        </label>
        <select
          id="subject"
          required
          value={form.subject}
          onChange={update('subject')}
          className={inputClass}
        >
          <option value="" disabled>Select a topic…</option>
          <option value="recipe-request">Recipe Request</option>
          <option value="collaboration">Collaboration</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brown-600 dark:text-dark-text mb-1.5">
          Your Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={update('message')}
          placeholder="Tell me what's on your mind…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending…
          </>
        ) : (
          'Send Message'
        )}
      </Button>

      {status === 'error' && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      )}

      <p className="text-xs text-center text-warm-gray-400 dark:text-dark-muted">
        I typically reply within 1–2 business days.
      </p>
    </form>
  )
}
