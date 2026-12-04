import { NextResponse } from 'next/server'

/**
 * Project inquiry form → email to Al, sent through Resend.
 *
 * Needs RESEND_API_KEY in the Vercel environment (Production and Preview), and the
 * effectivepixelproductions.com domain verified in Resend. If the key is missing this
 * returns 503 and the form falls back to Formspree, so no inquiry is lost.
 */
const TO = 'al@effectivepixelproductions.com'
const FROM = 'Effective Pixel Website <website@effectivepixelproductions.com>'

const MAX = { name: 200, company: 200, email: 320, timeline: 200, message: 5000 }

function clean(v: unknown, max: number) {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY
  if (!key) return NextResponse.json({ error: 'not_configured' }, { status: 503 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }

  // Honeypot: real people never see or fill this field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true })

  const name = clean(body.name, MAX.name)
  const company = clean(body.company, MAX.company)
  const email = clean(body.email, MAX.email)
  const timeline = clean(body.timeline, MAX.timeline)
  const message = clean(body.message, MAX.message)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 422 })
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Company', company || '—'],
    ['Email', email],
    ['Timeline', timeline || '—'],
  ]
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nProject details:\n${message}`
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666"><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px"><b>Project details</b><br>${escapeHtml(
    message,
  ).replace(/\n/g, '<br>')}</p>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `New project inquiry: ${name}${company ? ` (${company})` : ''}`,
      text,
      html,
    }),
  })

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''))
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
