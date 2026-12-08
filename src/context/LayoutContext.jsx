import { createContext, useContext } from 'react'
import useMediaQuery from '../hooks/useMediaQuery'
import { layouts } from '../theme'

const LayoutContext = createContext(null)

// Picks mobile, tablet or desktop sizes once and shares them with every component.
export function LayoutProvider({ children }) {
  const desktop = useMediaQuery('(min-width: 1100px)')
  const tablet = useMediaQuery('(min-width: 700px)')
  const bp = desktop ? 'desktop' : tablet ? 'tablet' : 'mobile'

  return <LayoutContext.Provider value={{ bp, ...layouts[bp] }}>{children}</LayoutContext.Provider>
}

export function useLayout() {
  return useContext(LayoutContext)
}