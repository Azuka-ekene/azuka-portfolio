import { useEffect, useState } from 'react'
import Button from './Button'
import { useLayout } from '../context/LayoutContext'
import { color, display, gutter, screenHeight, BORDER } from '../theme'
import { profile } from '../data'

const lines = ['Azuka', 'Ekene']

const clock = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: profile.timeZone,
})

function useLagosTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 20000)
    return () => clearInterval(id)
  }, [])

  return time
}

export default function Hero({ goTo }) {
  const l = useLayout()
  const time = useLagosTime()
  const readout = [
    ['Based in', profile.location],
    ['Local time', time],
  ]

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="home-title"
      style={{
        minHeight: screenHeight(l),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: `calc(${l.section} / 2)`,
        paddingBottom: `calc(${l.section} / 2)`,
        paddingLeft: l.pad,
        paddingRight: gutter(l),
        outline: 'none',
      }}
    >
      <h1 id="home-title" style={{ ...display, fontSize: l.h1, lineHeight: 0.95, margin: 0 }}>
        {lines.map((line, i) => (
          <span key={line} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
            <span
              data-motion
              style={{
                display: 'block',
                animation: 'rise 850ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards',
                animationDelay: `${100 + i * 110}ms`,
              }}
            >
              {line}
            </span>
          </span>
        ))}
      </h1>

      <p
        style={{
          margin: '28px 0 0',
          maxWidth: '28em',
          fontSize: l.bp === 'mobile' ? '1.1rem' : '1.35rem',
          lineHeight: 1.5,
          fontWeight: 500,
        }}
      >
        {profile.lead}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
        <Button href="#work" onClick={goTo('work')}>
          See my work
        </Button>
        <Button href="#contact" variant="outline" onClick={goTo('contact')}>
          Send a message
        </Button>
      </div>

      {/* A small readout, like an instrument panel: where I am and what time it is there. */}
      <dl
        style={{
          margin: '32px 0 0',
          display: 'flex',
          flexDirection: l.bp === 'mobile' ? 'column' : 'row',
          width: 'fit-content',
          maxWidth: '100%',
          border: `${BORDER}px solid ${color.mocha}`,
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        {readout.map(([label, value], i) => (
          <div
            key={label}
            style={{
              display: 'flex',
              borderTop: i && l.bp === 'mobile' ? `${BORDER}px solid ${color.mocha}` : 'none',
              borderLeft: i && l.bp !== 'mobile' ? `${BORDER}px solid ${color.mocha}` : 'none',
            }}
          >
            <dt style={{ padding: '8px 12px', fontWeight: 700 }}>{label}</dt>
            <dd
              style={{
                margin: 0,
                padding: '8px 12px',
                borderLeft: `${BORDER}px solid ${color.mocha}`,
                flex: 1,
              }}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}