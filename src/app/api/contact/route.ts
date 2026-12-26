import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { resend } from '@/lib/resend'
import { logger } from '@/lib/logger'

const CONTACT_TO = 'hello@aifinanceops.app'
const FROM = process.env.RESEND_FROM_EMAIL ?? 'noreply@aifinanceops.app'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(4000),
})

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c] ?? c))
}

export async function POST(req: NextRequest) {
  try {
    const parsed = schema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please enter your name, a valid email and a message (at least 10 characters).' }, { status: 400 })
    }
    const { name, email, message } = parsed.data

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'Email delivery is not configured yet. Please email hello@aifinanceops.app directly.' },
        { status: 503 }
      )
    }

    const { error } = await resend.emails.send({
      from: FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Contact form: ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px">
        <h2 style="color:#111">New contact message</h2>
        <p style="color:#555"><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="color:#333;white-space:pre-wrap;line-height:1.6">${escapeHtml(message)}</p>
      </div>`,
    })

    if (error) {
      logger.error({ error }, 'Failed to send contact email')
      return NextResponse.json({ error: 'Could not send your message. Please email hello@aifinanceops.app directly.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Invalid request. Please email hello@aifinanceops.app directly.' }, { status: 400 })
  }
}
