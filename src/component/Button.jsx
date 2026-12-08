import useInteractive from '../hooks/useInteractive'
import { color, font, BORDER } from '../theme'

// variant 'primary' is a pink fill; 'outline' is a mocha outline that fills pink on hover.
// Renders a link when `href` is given, otherwise a button.
export default function Button({ href, children, variant = 'primary', disabled = false, ...rest }) {
  const { hovered, focused, bind } = useInteractive()
  const hot = hovered && !disabled

  const fills = {
    primary: {
      background: hot ? color.mocha : color.pink,
      color: hot ? color.sand : color.mocha,
    },
    outline: {
      background: hot ? color.pink : 'transparent',
      color: color.mocha,
    },
  }

  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    padding: '0 24px',
    border: `${BORDER}px solid ${color.mocha}`,
    borderRadius: 10,
    fontFamily: font.body,
    fontWeight: 700,
    fontSize: '1.0625rem',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.7 : 1,
    transition: 'background-color 150ms, color 150ms',
    outline: focused ? `3px solid ${color.mocha}` : 'none',
    outlineOffset: 3,
    ...fills[variant],
  }

  if (href) {
    return (
      <a href={href} {...bind} style={style} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" disabled={disabled} {...bind} style={style} {...rest}>
      {children}
    </button>
  )
}