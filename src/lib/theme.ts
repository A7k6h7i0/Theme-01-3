export type ThemeVariant = 'agency' | 'corporate'

export interface ThemeConfig {
  variant: ThemeVariant
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    surface: string
    text: string
    textMuted: string
  }
  fonts: {
    heading: string
    body: string
    mono: string
  }
  gradients: {
    hero: string
    accent: string
    card: string
  }
  borderRadius: string
  shadows: {
    card: string
    button: string
    glow: string
  }
}

export const agencyTheme: ThemeConfig = {
  variant: 'agency',
  colors: {
    primary: '#7c3aed',
    secondary: '#db2777',
    accent: '#f59e0b',
    background: '#0a0a0f',
    surface: '#12121a',
    text: '#ffffff',
    textMuted: '#a1a1aa',
  },
  fonts: {
    heading: "'Syne', 'Inter', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  gradients: {
    hero: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    accent: 'linear-gradient(135deg, #7c3aed 0%, #db2777 50%, #f59e0b 100%)',
    card: 'linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(219,39,119,0.1) 100%)',
  },
  borderRadius: '1.5rem',
  shadows: {
    card: '0 25px 50px rgba(0,0,0,0.5)',
    button: '0 10px 40px rgba(124,58,237,0.4)',
    glow: '0 0 80px rgba(124,58,237,0.3)',
  },
}

export const corporateTheme: ThemeConfig = {
  variant: 'corporate',
  colors: {
    primary: '#2563eb',
    secondary: '#0891b2',
    accent: '#059669',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    textMuted: '#64748b',
  },
  fonts: {
    heading: "'Plus Jakarta Sans', 'Inter', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  gradients: {
    hero: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0f2fe 100%)',
    accent: 'linear-gradient(135deg, #2563eb 0%, #0891b2 50%, #059669 100%)',
    card: 'linear-gradient(135deg, rgba(37,99,235,0.05) 0%, rgba(8,145,178,0.05) 100%)',
  },
  borderRadius: '0.75rem',
  shadows: {
    card: '0 4px 24px rgba(15,23,42,0.08)',
    button: '0 4px 16px rgba(37,99,235,0.3)',
    glow: '0 0 40px rgba(37,99,235,0.15)',
  },
}
