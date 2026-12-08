import { useState } from 'react'

// Hover and keyboard-focus state for elements styled with inline styles.
// `focused` is true only for keyboard focus (:focus-visible), never for mouse clicks.
export default function useInteractive() {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const bind = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: (e) => setFocused(e.currentTarget.matches(':focus-visible')),
    onBlur: () => setFocused(false),
  }

  return { hovered, focused, bind }
}