import useInteractive from '../hooks/useInteractive'
import { color, srOnly } from '../theme'

// An underlined mocha link that fills pink on hover and shows a mocha outline on keyboard focus.
export default function TextLink({ href, children, external = false, ...rest }) {
  const { hovered, focused, bind } = useInteractive()
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a
      href={href}
      {...externalProps}
      {...bind}
      {...rest}
      style={{
        color: color.mocha,
        fontWeight: 700,
        textDecoration: 'underline',
        textDecorationThickness: 2,
        textUnderlineOffset: 4,
        background: hovered ? color.pink : 'transparent',
        padding: '2px 4px',
        margin: '-2px -4px',
        borderRadius: 4,
        outline: focused ? `3px solid ${color.mocha}` : 'none',
        outlineOffset: 3,
      }}
    >
      {children}
      {external && <span style={srOnly}> (opens in a new tab)</span>}
    </a>
  )
}