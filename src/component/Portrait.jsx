import { useState } from 'react'
import { useLayout } from '../context/LayoutContext'
import { color, display, BORDER } from '../theme'
import { profile } from '../data'

// The fixed portrait. It sits on the viewport, not inside the frame, so it breaks past the frame's
// right and bottom edges and stays in the same spot while every section scrolls past it.
// If public/azuka.png is missing, an AE monogram shows in the same spot instead.
export default function Portrait() {
  const l = useLayout()
  const [failed, setFailed] = useState(false)

  return (
    <div
      data-motion
      style={{
        position: 'fixed',
        right: 0,
        bottom: 0,
        width: l.photo,
        aspectRatio: '4 / 5',
        zIndex: 30,
        pointerEvents: 'none', // clicks and the scrollbar underneath still work
        animation: 'portrait-in 900ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards',
        animationDelay: '450ms',
      }}
    >
      {/* The one signature accent: a watermelon disc behind the portrait. */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '6%',
          bottom: '8%',
          width: '88%',
          aspectRatio: '1',
          borderRadius: '50%',
          background: color.pink,
          border: `${BORDER}px solid ${color.mocha}`,
        }}
      />

      {failed ? (
        <div
          role="img"
          aria-label={profile.photoAlt}
          style={{
            position: 'absolute',
            left: '6%',
            bottom: '8%',
            width: '88%',
            aspectRatio: '1',
            display: 'grid',
            placeItems: 'center',
            ...display,
            fontSize: `calc(${l.photo} * 0.28)`,
            color: color.mocha,
          }}
        >
          AE
        </div>
      ) : (
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          onError={() => setFailed(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center bottom',
          }}
        />
      )}
    </div>
  )
}