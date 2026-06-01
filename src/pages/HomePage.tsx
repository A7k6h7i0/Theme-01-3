import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiPaletteLine, RiBuildingLine } from 'react-icons/ri'
import { useTheme } from '@/context/ThemeContext'

const demos = [
  {
    id: 'agency',
    title: 'Creative Agency',
    subtitle: 'Bold • Immersive • Motion-Rich',
    description: 'Dark aesthetic with electric gradients, large hero sections, portfolio grids, and premium motion design.',
    href: '/agency',
    icon: <RiPaletteLine />,
    gradient: 'from-violet-900 via-[#1a0a2e] to-pink-900',
    accent: 'from-violet-600 to-pink-600',
    tags: ['Dark Theme', 'Motion Design', 'Portfolio', 'Creative'],
    preview: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
  },
  {
    id: 'corporate',
    title: 'Corporate Business',
    subtitle: 'Clean • Professional • Enterprise',
    description: 'Light aesthetic with trust-building layouts, SaaS pricing tables, data-driven sections, and enterprise polish.',
    href: '/corporate',
    icon: <RiBuildingLine />,
    gradient: 'from-blue-50 via-white to-cyan-50',
    accent: 'from-blue-600 to-cyan-600',
    tags: ['Light Theme', 'SaaS', 'Enterprise', 'Data-Driven'],
    preview: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    dark: false,
  },
]

export function HomePage() {
  const { setVariant } = useTheme()

  const allPages = [
    { href: '/components', label: 'Components', icon: '⚡', desc: 'UI component library showcase' },
    { href: '/about', label: 'About', icon: '🏛', desc: 'Studio story, values & awards' },
    { href: '/portfolio', label: 'Portfolio Grid', icon: '🎨', desc: 'Filterable masonry project grid' },
    { href: '/team', label: 'Team & Culture', icon: '👥', desc: 'People, perks & open roles' },
    { href: '/case-studies', label: 'Case Studies', icon: '📊', desc: 'Real results, deep dives' },
    { href: '/business', label: 'Business Hero', icon: '🏢', desc: 'Corporate enterprise landing' },
    { href: '/services', label: 'Services', icon: '🛠', desc: 'Interactive service explorer' },
    { href: '/pricing', label: 'Pricing', icon: '💳', desc: 'Plans with billing toggle' },
    { href: '/testimonials', label: 'Testimonials', icon: '⭐', desc: 'Client stories & ratings' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-6 py-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-16 max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-600/10 text-violet-400 border border-violet-500/20 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
          Premium React Theme
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight mb-6">
          The<span className="gradient-text">7</span> Theme
        </h1>

        <p className="text-lg text-white/40 leading-relaxed">
          An enterprise-grade, infinitely customizable React theme system.
          Choose a demo to experience the power of design-system-driven flexibility.
        </p>
      </motion.div>

      {/* Demo Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-5xl">
        {demos.map((demo, i) => (
          <motion.div
            key={demo.id}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={demo.href}
              onClick={() => setVariant(demo.id as 'agency' | 'corporate')}
              className="block group"
            >
              <motion.div
                className={`relative rounded-3xl overflow-hidden border ${
                  demo.dark === false
                    ? 'border-slate-200 bg-white'
                    : 'border-white/10 bg-white/[0.03]'
                }`}
                whileHover={{ scale: 1.02, y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Preview image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={demo.preview}
                    alt={demo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${
                    demo.dark === false ? 'from-transparent to-white/80' : 'from-transparent to-[#0a0a0f]/80'
                  }`} />

                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${demo.gradient} opacity-60`} />

                  {/* Demo label */}
                  <div className="absolute top-4 left-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${demo.accent} text-white`}>
                      {demo.icon}
                      {demo.title}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h2 className={`text-2xl font-black mb-1 ${demo.dark === false ? 'text-slate-900' : 'text-white'}`}>
                        {demo.title}
                      </h2>
                      <p className={`text-xs font-semibold tracking-widest uppercase ${demo.dark === false ? 'text-blue-500' : 'text-violet-400'}`}>
                        {demo.subtitle}
                      </p>
                    </div>
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${demo.accent} text-white shrink-0`}
                      whileHover={{ rotate: 45 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <RiArrowRightLine className="w-5 h-5" />
                    </motion.div>
                  </div>

                  <p className={`text-sm leading-relaxed mb-5 ${demo.dark === false ? 'text-slate-500' : 'text-white/40'}`}>
                    {demo.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {demo.tags.map(tag => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          demo.dark === false
                            ? 'bg-slate-100 text-slate-500'
                            : 'bg-white/5 text-white/40 border border-white/10'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* All pages grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-5xl mt-12"
      >
        <p className="text-white/25 text-xs uppercase tracking-widest text-center mb-6">All Individual Pages</p>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
          {allPages.map((page, i) => (
            <motion.div
              key={page.href}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.04 }}
            >
              <Link
                to={page.href}
                className="flex flex-col items-center gap-1.5 p-3 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-violet-500/30 rounded-2xl transition-all group text-center"
              >
                <span className="text-2xl">{page.icon}</span>
                <span className="text-white/60 group-hover:text-white text-xs font-semibold leading-tight">{page.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-white/15 text-xs mt-10 text-center"
      >
        React • TypeScript • Tailwind CSS v4 • Framer Motion • React Router
      </motion.p>
    </div>
  )
}
