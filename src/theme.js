// Design tokens. Three colors only: sand ground, mocha structure and text, watermelon highlights.
// Pink is always a fill with mocha text on top, never small text on sand.
// Contrast (WCAG): mocha on sand 9.46:1, mocha on pink 4.71:1.
// The brief's #36422F and #FF4F7B gave only 3.37:1 on pink, so mocha is a touch deeper and pink a touch lighter.

export const color = {
  sand: '#EADFCB',
  mocha: '#2C3727',
  pink: '#FF6F91',
}

export const font = {
  display: "'Unbounded', 'Arial Black', 'Helvetica Neue', sans-serif",
  body: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif",
}

export const BORDER = 2
export const RADIUS = 16

// One entry per screen size. Mobile first.
// inset: gap between the viewport and the frame. photo: width of the fixed portrait.
// The content on every screen keeps a right gutter as wide as the portrait, so text never goes under it.
export const layouts = {
  mobile: {
    inset: 8,
    navH: 60,
    pad: 16,
    gap: 8,
    photo: 'min(clamp(96px, 28vw, 150px), calc((100svh - 140px) * 0.8))',
    h1: 'clamp(2.5rem, 14.5vw, 4.5rem)',
    h2: 'clamp(1.9rem, 9vw, 2.75rem)',
    section: 'clamp(32px, 6svh, 56px)',
  },
  tablet: {
    inset: 12,
    navH: 68,
    pad: 32,
    gap: 16,
    photo: 'min(clamp(200px, 28vw, 290px), calc((100svh - 150px) * 0.8))',
    h1: 'clamp(4rem, min(12vw, 12svh), 7rem)',
    h2: 'clamp(2.5rem, 6vw, 3.5rem)',
    section: 'clamp(40px, 8svh, 80px)',
  },
  desktop: {
    inset: 14,
    navH: 72,
    pad: 56,
    gap: 24,
    photo: 'min(clamp(300px, 30vw, 480px), calc((100svh - 150px) * 0.8))',
    h1: 'clamp(6rem, min(11.5vw, 16svh), 9.5rem)',
    h2: 'clamp(3rem, 4.5vw, 4rem)',
    section: 'clamp(48px, 10svh, 112px)',
  },
}

export const display = {
  fontFamily: font.display,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: 1.05,
}

// Right padding that keeps content clear of the fixed portrait.
export const gutter = (l) => `calc(${l.photo} - ${l.inset + BORDER}px + ${l.gap}px)`

// Height of the scroll area, so each section fills one screen.
export const screenHeight = (l) => `calc(100svh - ${2 * (l.inset + BORDER) + l.navH}px)`

// Hides text visually but keeps it for screen readers.
export const srOnly = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
}