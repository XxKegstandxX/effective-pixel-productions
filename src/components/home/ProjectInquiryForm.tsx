'use client'

import { useState } from 'react'

// Primary: our own /api/inquiry route (emails al@ through Resend).
// Fallback: the old Formspree form, used only if the site's Resend key isn't set up yet.
const FORMSPREE_URL = 'https://formspree.io/f/xzdvpdbj'

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', required: true, autoComplete: 'name' },
  { name: 'company', label: 'Company', type: 'text', required: false, autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'timeline', label: 'Timeline', type: 'text', required: false, autoComplete: 'off' },
] as const

const inputClass =
  'h-12 w-full border-0 border-b border-ep-line-strong bg-transparent p-0 text-lg font-medium normal-case tracking-normal text-ep-white focus:border-deliver focus:outline-none focus:ring-0'

export default function ProjectInquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    const payload = JSON.stringify(Object.fromEntries(new FormData(form)))
    const headers = { Accept: 'application/json', 'Content-Type': 'application/json' }
    try {
      let res = await fetch('/api/inquiry', { method: 'POST', headers, body: payload })
      if (res.status === 503) {
        res = await fetch(FORMSPREE_URL, { method: 'POST', headers, body: payload })
      }
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3" role="status">
        <p className="m-0 text-3xl font-extrabold tracking-[-0.02em]">Got it, thank you.</p>
        <p className="m-0 text-lg text-ep-silver">We&apos;ll be in touch within a business day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative grid min-w-0 flex-[1_1_520px] grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
      {/* Spam trap: hidden from people, bots tend to fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {FIELDS.map((f) => (
        <label key={f.name} className="flex flex-col gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-ep-silver">
          {f.label}
          {f.required ? '' : ' (optional)'}
          <input name={f.name} type={f.type} required={f.required} autoComplete={f.autoComplete} className={inputClass} />
        </label>
      ))}
      <label className="flex flex-col gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-ep-silver sm:col-span-2">
        Project details
        <textarea
          name="message"
          rows={3}
          required
          placeholder="Products, timeline, where the images will live, budget range"
          className={`${inputClass} h-auto resize-y py-2 placeholder:text-ep-gray`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-14 items-center gap-3 rounded-ep bg-deliver px-7 text-base font-extrabold text-ep-black transition-colors hover:bg-ep-accent-light disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send it over'} <span aria-hidden="true">→</span>
        </button>
        {status === 'error' && (
          <p className="m-0 text-[15px] text-consult-text" role="alert">
            That didn&apos;t send. Please try again, or email al@effectivepixelproductions.com.
          </p>
        )}
      </div>
    </form>
  )
}
