import useInteractive from '../hooks/useInteractive'
import { useLayout } from '../context/LayoutContext'
import { color, display, font, BORDER } from '../theme'

const items = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function NavItem({ id, label, active, goTo }) {
  const { hovered, focused, bind } = useInteractive()

  return (
    <a
      href={`#${id}`}
      onClick={goTo(id)}
      aria-current={active ? 'location' : undefined}
      {...bind}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 44,
        padding: '0 6px',
        background: active ? color.pink : 'transparent',
        color: color.mocha,
        fontFamily: font.body,
        fontWeight: 700,
        fontSize: '0.95rem',
        textDecoration: hovered && !active ? 'underline' : 'none',
        textDecorationThickness: 2,
        textUnderlineOffset: 5,
        outline: focused ? `3px solid ${color.mocha}` : 'none',
        outlineOffset: -7,
      }}
    >
      {label}
    </a>
  )
}

export default function NavBar({ active, goTo }) {
  const l = useLayout()
  const wide = l.bp !== 'mobile'

  return (
    <header
      style={{
        flex: 'none',
        height: l.navH,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        padding: `0 ${l.pad - 4}px`,
        borderBottom: `${BORDER}px solid ${color.mocha}`,
        background: color.sand,
      }}
    >
      {wide && (
        <a
          href="#home"
          onClick={goTo('home')}
          style={{ ...display, fontSize: '1.05rem', color: color.mocha, textDecoration: 'none' }}
        >
          Azuka Ekene
        </a>
      )}

      <nav aria-label="Main" style={{ flex: wide ? '0 1 480px' : '1 1 auto', minWidth: 0 }}>
        <ul
          style={{
            display: 'flex',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            border: `${BORDER}px solid ${color.mocha}`,
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
          {items.map((item, i) => (
            <li
              key={item.id}
              style={{ flex: 1, borderLeft: i ? `${BORDER}px solid ${color.mocha}` : 'none' }}
            >
              <NavItem {...item} active={active === item.id} goTo={goTo} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}