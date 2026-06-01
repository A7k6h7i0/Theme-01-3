import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { RiMenuLine, RiCloseLine, RiArrowRightUpLine } from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/ThemeContext'

interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string; description?: string }[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Agency',
    href: '/agency',
    children: [
      { label: 'Agency Demo', href: '/agency', description: 'Full creative agency experience' },
      { label: 'Portfolio Grid', href: '/portfolio', description: 'Masonry & filterable layouts' },
      { label: 'Team & Culture', href: '/team', description: 'Creative team profiles & culture' },
      { label: 'Case Studies', href: '/case-studies', description: 'Story-driven project showcases' },
      { label: 'Services', href: '/services', description: 'Full service interactive explorer' },
      { label: 'About', href: '/about', description: 'Studio story, values & awards' },
    ],
  },
  {
    label: 'Corporate',
    href: '/corporate',
    children: [
      { label: 'Corporate Demo', href: '/corporate', description: 'Full enterprise platform' },
      { label: 'Business Hero', href: '/business', description: 'Enterprise-grade landing page' },
      { label: 'Pricing', href: '/pricing', description: 'Plans with billing toggles' },
      { label: 'Testimonials', href: '/testimonials', description: 'Client stories & reviews' },
    ],
  },
  { label: 'Components', href: '/components' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const { variant, toggleVariant } = useTheme()
  const isAgency = variant === 'agency'
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveMenu(null)
  }, [location.pathname])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-[1000] transition-all duration-500',
          scrolled
            ? isAgency
              ? 'py-3 bg-black/80 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/20'
              : 'py-3 bg-white/90 backdrop-blur-2xl border-b border-slate-200/60 shadow-sm'
            : 'py-5'
        )}
      >
        <div className="max-w-8xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg',
                isAgency
                  ? 'bg-gradient-to-br from-violet-600 to-pink-600 text-white'
                  : 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white'
              )}
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              T
            </motion.div>
            <span className={cn(
              'font-black text-xl tracking-tight',
              isAgency ? 'text-white' : 'text-slate-900'
            )}>
              The<span className={isAgency ? 'text-violet-400' : 'text-blue-600'}>7</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={item.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1',
                    isAgency
                      ? 'text-white/70 hover:text-white hover:bg-white/10'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
                    location.pathname === item.href && (isAgency ? 'text-white bg-white/10' : 'text-slate-900 bg-slate-100')
                  )}
                >
                  {item.label}
                  {item.children && (
                    <motion.svg
                      className="w-3.5 h-3.5 opacity-60"
                      animate={{ rotate: activeMenu === item.label ? 180 : 0 }}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </motion.svg>
                  )}
                </Link>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {item.children && activeMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className={cn(
                        'absolute top-full left-0 mt-2 w-72 rounded-2xl p-3 shadow-2xl',
                        isAgency
                          ? 'bg-black/90 backdrop-blur-2xl border border-white/10'
                          : 'bg-white border border-slate-200 shadow-xl'
                      )}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className={cn(
                            'flex flex-col gap-0.5 p-3 rounded-xl transition-all duration-200 group',
                            isAgency
                              ? 'hover:bg-white/5 text-white/80 hover:text-white'
                              : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900'
                          )}
                        >
                          <span className="font-semibold text-sm flex items-center gap-2">
                            {child.label}
                            <RiArrowRightUpLine className="opacity-0 group-hover:opacity-100 transition-opacity w-3.5 h-3.5" />
                          </span>
                          {child.description && (
                            <span className={cn('text-xs', isAgency ? 'text-white/40' : 'text-slate-400')}>
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleVariant}
              className={cn(
                'hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all',
                isAgency
                  ? 'bg-violet-600/20 text-violet-300 border border-violet-500/20 hover:bg-violet-600/30'
                  : 'bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100'
              )}
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              {isAgency ? 'Agency' : 'Corporate'}
            </motion.button>

            <Button variant={isAgency ? 'gradient' : 'primary'} size="sm" className="hidden sm:inline-flex">
              Get Started
            </Button>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                'lg:hidden p-2 rounded-xl',
                isAgency ? 'text-white hover:bg-white/10' : 'text-slate-800 hover:bg-slate-100'
              )}
            >
              {mobileOpen ? <RiCloseLine className="w-6 h-6" /> : <RiMenuLine className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'fixed top-[72px] inset-x-0 z-[999] overflow-hidden',
              isAgency
                ? 'bg-black/95 backdrop-blur-2xl border-b border-white/10'
                : 'bg-white/95 backdrop-blur-2xl border-b border-slate-200'
            )}
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block px-4 py-3 rounded-xl font-semibold text-base transition-all',
                      isAgency
                        ? 'text-white/80 hover:text-white hover:bg-white/5'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'block px-4 py-2 rounded-lg text-sm transition-all',
                            isAgency
                              ? 'text-white/50 hover:text-white/80'
                              : 'text-slate-500 hover:text-slate-700'
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <Button variant={isAgency ? 'gradient' : 'primary'} size="md" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
