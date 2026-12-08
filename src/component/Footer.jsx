import TextLink from './TextLink'
import { useLayout } from '../context/LayoutContext'
import { color, gutter, BORDER } from '../theme'
import { profile } from '../data'

export default function Footer({ goTo }) {
  const l = useLayout()

  return (
    <footer
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        padding: '20px 0',
        paddingLeft: l.pad,
        paddingRight: gutter(l),
        borderTop: `${BORDER}px solid ${color.mocha}`,
      }}
    >
      <p style={{ margin: 0 }}>
        © {new Date().getFullYear()} {profile.name}. {profile.location}.
      </p>
      <TextLink href="#home" onClick={goTo('home')}>
        Back to top
      </TextLink>
    </footer>
  )
}