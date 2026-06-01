import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiTwitterFill, RiLinkedinFill, RiInstagramFill, RiDribbbleFill, RiGithubFill } from 'react-icons/ri'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/ThemeContext'

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Work', href: '/portfolio' },
    { label: 'Team & Culture', href: '/team' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Testimonials', href: '/testimonials' },
  ],
  Services: [
    { label: 'Brand Identity', href: '/services' },
    { label: 'UI/UX Design', href: '/services' },
    { label: 'Web Development', href: '/services' },
    { label: 'Motion & 3D', href: '/services' },
    { label: 'Digital Strategy', href: '/services' },
  ],
  Demos: [
    { label: 'Agency Demo', href: '/agency' },
    { label: 'Corporate Demo', href: '/corporate' },
    { label: 'Business Hero', href: '/business' },
    { label: 'Pricing Page', href: '/pricing' },
    { label: 'Components', href: '/components' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'GDPR', href: '#' },
  ],
}

const socials = [
  { icon: <RiTwitterFill />, href: '#', label: 'Twitter' },
  { icon: <RiLinkedinFill />, href: '#', label: 'LinkedIn' },
  { icon: <RiInstagramFill />, href: '#', label: 'Instagram' },
  { icon: <RiDribbbleFill />, href: '#', label: 'Dribbble' },
  { icon: <RiGithubFill />, href: '#', label: 'GitHub' },
]

export function Footer() {
  const { variant } = useTheme()
  const isAgency = variant === 'agency'

  return (
    <footer className={cn(
      'relative overflow-hidden pt-20 pb-10',
      isAgency ? 'bg-[#070710]' : 'bg-slate-900'
    )}>
      {/* Top gradient line */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-px',
        isAgency
          ? 'bg-gradient-to-r from-transparent via-violet-500/40 to-transparent'
          : 'bg-gradient-to-r from-transparent via-blue-500/40 to-transparent'
      )} />

      {/* Background glow */}
      <div className={cn(
        'absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full blur-3xl opacity-10',
        isAgency ? 'bg-violet-600' : 'bg-blue-600'
      )} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg',
                isAgency
                  ? 'bg-gradient-to-br from-violet-600 to-pink-600 text-white'
                  : 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white'
              )}>
                T
              </div>
              <span className="font-black text-xl text-white tracking-tight">
                The<span className={isAgency ? 'text-violet-400' : 'text-blue-400'}>7</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              {isAgency
                ? 'Award-winning creative agency crafting digital experiences that transform brands into legends.'
                : 'Enterprise-grade platform helping businesses scale with confidence and precision.'}
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={cn(
                    'w-9 h-9 rounded-lg flex items-center justify-center text-white/40 transition-all duration-200',
                    isAgency ? 'hover:bg-violet-600/20 hover:text-violet-400' : 'hover:bg-blue-600/20 hover:text-blue-400',
                    'bg-white/5 border border-white/10'
                  )}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">{category}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/40 text-sm hover:text-white/70 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.06] mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            © 2026 The7 Theme. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="text-white/25 text-xs hover:text-white/50 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
