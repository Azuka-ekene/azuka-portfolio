import { useState } from 'react'
import Section from './Section'
import Button from './Button'
import TextLink from './TextLink'
import useInteractive from '../hooks/useInteractive'
import { useLayout } from '../context/LayoutContext'
import { color, display, font, srOnly, BORDER } from '../theme'
import { profile } from '../data'

const formspreeId = import.meta.env.VITE_FORMSPREE_ID
const endpoint = formspreeId ? `https://formspree.io/f/${formspreeId}` : null

function Field({ label, name, type = 'text', multiline = false, autoComplete }) {
  const { focused, bind } = useInteractive()
  const id = `field-${name}`
  const Tag = multiline ? 'textarea' : 'input'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label htmlFor={id} style={{ fontWeight: 700 }}>
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        autoComplete={autoComplete}
        required
        {...bind}
        style={{
          width: '100%',
          background: focused ? color.pink : color.sand,
          color: color.mocha,
          border: `${BORDER}px solid ${color.mocha}`,
          borderRadius: 10,
          padding: '12px 14px',
          fontFamily: font.body,
          fontSize: '1.0625rem',
          lineHeight: 1.5,
          resize: multiline ? 'vertical' : undefined,
          outline: focused ? `3px solid ${color.mocha}` : 'none',
          outlineOffset: 2,
        }}
      />
    </div>
  )
}

const messages = {
  sent: 'Message sent. Thank you, I’ll reply by email.',
  mailto: 'Your email app should open with your message ready to send.',
  error: `Your message didn’t send. Check your connection and try again, or email ${profile.email}.`,
}

export default function Contact() {
  const l = useLayout()
  const wide = l.bp === 'desktop'
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Without a Formspree ID, the form opens the visitor's email app instead.
    if (!endpoint) {
      const subject = encodeURIComponent(`Message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p style={{ margin: '0 0 32px', maxWidth: '30em', fontSize: '1.2rem' }}>
        Tell me what you’re building and when you need it.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: wide ? 'minmax(0, 7fr) minmax(0, 4fr)' : 'minmax(0, 1fr)',
          gap: wide ? 56 : 40,
          maxWidth: 900,
        }}
      >
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 18 }}>
          <Field label="Your name" name="name" autoComplete="name" />
          <Field label="Your email" name="email" type="email" autoComplete="email" />
          <Field label="Your message" name="message" multiline />

          {/* Spam trap: invisible to people, filled in by bots. */}
          <div aria-hidden="true" style={srOnly}>
            <label>
              Leave this empty
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
            <p
              role="status"
              style={{
                margin: 0,
                flex: '1 1 200px',
                fontWeight: status === 'error' ? 700 : 400,
              }}
            >
              {messages[status]}
            </p>
          </div>
        </form>

        <div>
          <h3 style={{ ...display, fontSize: '1.2rem', margin: 0 }}>Or reach me directly</h3>
          <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, display: 'grid', gap: 12 }}>
            <li>
              <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
            </li>
            {profile.links.map((link) => (
              <li key={link.label}>
                <TextLink href={link.href} external>
                  {link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}