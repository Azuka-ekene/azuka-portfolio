import Section from './Section'
import { useLayout } from '../context/LayoutContext'
import { color, display, BORDER } from '../theme'
import { profile } from '../data'

export default function About() {
  const l = useLayout()
  const wide = l.bp !== 'mobile'

  return (
    <Section id="about" title="About">
      <div style={{ maxWidth: 900 }}>
        {profile.about.map((text) => (
          <p
            key={text}
            style={{ margin: '0 0 18px', maxWidth: '34em', fontSize: wide ? '1.25rem' : '1.125rem' }}
          >
            {text}
          </p>
        ))}

        <dl
          style={{
            margin: '32px 0 0',
            border: `${BORDER}px solid ${color.mocha}`,
            borderRadius: 12,
            overflow: 'hidden',
          }}
        >
          {profile.skills.map((s, i) => (
            <div
              key={s.group}
              style={{
                display: 'grid',
                gridTemplateColumns: wide ? 'minmax(90px, 1fr) minmax(0, 4fr)' : 'minmax(0, 1fr)',
                gap: wide ? 24 : 4,
                padding: '16px 20px',
                borderTop: i ? `${BORDER}px solid ${color.mocha}` : 'none',
              }}
            >
              <dt style={{ ...display, fontSize: '1rem' }}>{s.group}</dt>
              <dd style={{ margin: 0 }}>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}