import React, { createContext, useContext, useState } from 'react'
import { type ThemeVariant, type ThemeConfig, agencyTheme, corporateTheme } from '@/lib/theme'

interface ThemeContextType {
  theme: ThemeConfig
  variant: ThemeVariant
  setVariant: (v: ThemeVariant) => void
  toggleVariant: () => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = useState<ThemeVariant>('agency')

  const theme = variant === 'agency' ? agencyTheme : corporateTheme

  const toggleVariant = () => {
    setVariant(v => v === 'agency' ? 'corporate' : 'agency')
  }

  return (
    <ThemeContext.Provider value={{ theme, variant, setVariant, toggleVariant }}>
      <div className={variant === 'agency' ? 'theme-agency' : 'theme-corporate'}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
