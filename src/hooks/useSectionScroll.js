import { useCallback, useEffect, useRef, useState } from 'react'

// Where to scroll for a section. A section's top divider tucks under the navbar line, so the two
// lines never stack into one thick one.
const topOf = (el) => el.offsetTop + parseFloat(getComputedStyle(el).borderTopWidth || 0)

// Tracks which section is in view inside the framed scroll area and scrolls to one on request.
export default function useSectionScroll(ids) {
  const scrollerRef = useRef(null)
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return undefined

    let queued = 0
    const update = () => {
      queued = 0
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4
      let current = ids[0]
      if (atBottom) {
        current = ids[ids.length - 1]
      } else {
        const line = scroller.scrollTop + scroller.clientHeight * 0.35
        ids.forEach((id) => {
          const el = document.getElementById(id)
          if (el && el.offsetTop <= line) current = id
        })
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update)
    }

    // Open at the section named in the address, if there is one.
    const hash = window.location.hash.slice(1)
    const target = hash && document.getElementById(hash)
    if (target) scroller.scrollTo({ top: topOf(target), behavior: 'auto' })

    update()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (queued) cancelAnimationFrame(queued)
    }
  }, [ids])

  // goTo(id) returns a click handler for a link.
  const goTo = useCallback(
    (id) => (e) => {
      const scroller = scrollerRef.current
      const el = document.getElementById(id)
      if (!scroller || !el) return
      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      scroller.scrollTo({ top: topOf(el), behavior: reduce ? 'auto' : 'smooth' })
      window.history.replaceState(null, '', `#${id}`)
      el.focus({ preventScroll: true })
    },
    [],
  )

  return { scrollerRef, active, goTo }
}