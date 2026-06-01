# The7 — Premium Enterprise-Grade React Theme

A ThemeForest-quality, infinitely customizable React theme system built with modern best practices.

## ✨ Features

- **Two Complete Demo Variations**
  - 🎨 **Creative Agency** — Dark, bold, motion-rich with experimental layouts
  - 🏢 **Corporate Business** — Clean, professional, SaaS-inspired enterprise UI

- **20+ Reusable Components**
  - Multiple Hero Variations, Navigation with MegaMenu
  - Portfolio Grid with Masonry layouts & category filtering
  - Animated Statistics with CountUp
  - Testimonials with smooth carousel
  - Pricing Tables (monthly/annual toggle)
  - Team Sections, Blog Layouts, FAQ Accordion
  - Services, Process Timeline, CTA Sections
  - Scrolling Marquee, Showreel Section
  - Full-featured Footer variations

- **Premium Animations**
  - Framer Motion scroll-triggered reveals
  - Parallax effects
  - Smooth page transitions
  - Custom magnetic cursor
  - Staggered animations
  - Mouse-parallax floating elements
  - Animated gradient backgrounds

- **Design System**
  - Full theming via `ThemeContext`
  - Dark (Agency) / Light (Corporate) variants
  - Gradient utilities, glassmorphism, neumorphism
  - Consistent spacing, typography, color system

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🛠 Tech Stack

| Library | Purpose |
|---------|---------|
| React 19 + TypeScript | Core framework |
| Vite 8 | Build tool |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| React Router | Navigation |
| React Icons | Icon library |
| clsx + tailwind-merge | Class utilities |

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout
│   ├── sections/        # All page sections
│   └── ui/              # Reusable UI components
├── context/             # ThemeContext
├── hooks/               # Custom hooks
├── lib/                 # Utilities & theme config
└── pages/               # Route pages
```

## 🎨 Customization

Switch themes via the toggle in the header, or programmatically:

```tsx
import { useTheme } from '@/context/ThemeContext'

const { setVariant } = useTheme()
setVariant('agency')   // Dark creative theme
setVariant('corporate') // Light enterprise theme
```

## 📦 Build

```bash
npm run build    # Production build
npm run preview  # Preview production build
```

---

Built with ❤️ — A premium ThemeForest-level React theme.
