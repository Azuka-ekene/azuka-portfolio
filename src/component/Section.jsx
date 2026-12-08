import { useLayout } from '../context/LayoutContext'
import { color, display, gutter, screenHeight, BORDER } from '../theme'

// A full-screen section with a heading. Shares padding, the portrait gutter and the divider line.
export default function Section({ id, title, children }) {
  const l = useLayout()

  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      style={{
        minHeight: `calc(${screenHeight(l)} + ${BORDER}px)`, // the divider scrolls out of sight
        paddingTop: l.section,
        paddingBottom: l.section,
        paddingLeft: l.pad,
        paddingRight: gutter(l),
        borderTop: `${BORDER}px solid ${color.mocha}`,
        outline: 'none', // focused by script after a nav click, never by keyboard Tab
      }}
    >
      <h2 id={`${id}-title`} style={{ ...display, fontSize: l.h2, margin: '0 0 clamp(24px, 5svh, 48px)' }}>
        {title}
      </h2>
      {children}
    </section>
  )
}