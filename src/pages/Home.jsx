import Keyframes from '../component/Keyframes'
import NavBar from '../component/NavBar'
import Hero from '../component/Hero'
import Projects from '../component/Projects'
import About from '../component/About'
import Contact from '../component/Contact'
import Footer from '../component/Footer'
import Portrait from '../component/Portrait'
import useSectionScroll from '../hooks/useSectionScroll'
import { LayoutProvider, useLayout } from '../context/LayoutContext'
import { color, BORDER, RADIUS } from '../theme'

const ids = ['home', 'work', 'about', 'contact']

function Page() {
  const l = useLayout()
  const { scrollerRef, active, goTo } = useSectionScroll(ids)

  return (
    <>
      <Keyframes />

      {/* The frame: one fixed rectangle with a navbar on top and a scroll area below. */}
      <div
        style={{
          position: 'fixed',
          inset: l.inset,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: color.sand,
          border: `${BORDER}px solid ${color.mocha}`,
          borderRadius: RADIUS,
        }}
      >
        <NavBar active={active} goTo={goTo} />

        <div
          ref={scrollerRef}
          style={{
            flex: 1,
            minHeight: 0,
            position: 'relative', // sections measure their offset from this box
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            scrollbarWidth: 'thin',
            scrollbarColor: `${color.mocha} ${color.sand}`,
          }}
        >
          <main>
            <Hero goTo={goTo} />
            <Projects />
            <About />
            <Contact />
          </main>
          <Footer goTo={goTo} />
        </div>
      </div>

      <Portrait />
    </>
  )
}

export default function Home() {
  return (
    <LayoutProvider>
      <Page />
    </LayoutProvider>
  )
}