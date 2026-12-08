import Section from './Section'
import TextLink from './TextLink'
import { useLayout } from '../context/LayoutContext'
import { color, display, BORDER } from '../theme'
import { projects } from '../data'

function Project({ project, wide }) {
  const { name, summary, stack, live, code } = project

  return (
    <li
      style={{
        borderTop: `${BORDER}px solid ${color.mocha}`,
        padding: '28px 0',
        display: 'grid',
        gridTemplateColumns: wide ? 'minmax(0, 5fr) minmax(0, 7fr)' : 'minmax(0, 1fr)',
        gap: wide ? 40 : 12,
      }}
    >
      <h3 style={{ ...display, fontSize: wide ? '1.7rem' : '1.35rem', margin: 0 }}>{name}</h3>

      <div>
        <p style={{ margin: 0, maxWidth: '34em' }}>{summary}</p>
        <p style={{ margin: '10px 0 0', fontWeight: 700 }}>Built with {stack}</p>

        {(live || code) && (
          <p style={{ margin: '16px 0 0', display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
            {live && (
              <TextLink href={live} external>
                Live site
              </TextLink>
            )}
            {code && (
              <TextLink href={code} external>
                Code
              </TextLink>
            )}
          </p>
        )}
      </div>
    </li>
  )
}

export default function Projects() {
  const l = useLayout()
  const wide = l.bp !== 'mobile'

  return (
    <Section id="work" title="Work">
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          borderBottom: `${BORDER}px solid ${color.mocha}`,
          maxWidth: 900,
        }}
      >
        {projects.map((p) => (
          <Project key={p.name} project={p} wide={wide} />
        ))}
      </ul>
    </Section>
  )
}