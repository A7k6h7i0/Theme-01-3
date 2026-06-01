import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiStarFill, RiArrowLeftLine, RiArrowRightLine, RiDoubleQuotesL } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Chief Product Officer',
    company: 'Nexus Technologies',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
    rating: 5,
    quote: 'The7 transformed our digital presence completely. The attention to detail, the motion design, and the overall quality exceeded everything we imagined possible. Our conversion rate increased by 340%.',
    metric: '+340% Conversion',
  },
  {
    id: 2,
    name: 'Marcus Wright',
    role: 'CEO & Founder',
    company: 'Stellar Ventures',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
    rating: 5,
    quote: 'Working with this team was a revelation. They don\'t just build websites—they craft experiences that emotionally connect with your audience. The ROI has been extraordinary.',
    metric: '8x ROI in 6 months',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'VP Marketing',
    company: 'CloudBase AI',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
    rating: 5,
    quote: 'The design system they built for us is a masterpiece. It scales perfectly across all our products and the documentation is comprehensive. Our dev team loves working with it.',
    metric: '60% faster development',
  },
  {
    id: 4,
    name: 'David Park',
    role: 'Director of Engineering',
    company: 'FinTech Global',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    rating: 5,
    quote: 'Enterprise-grade quality at a level we\'ve never seen before. The performance, accessibility, and code quality are outstanding. This is what modern web development should look like.',
    metric: '99.99% uptime achieved',
  },
]

interface TestimonialsSectionProps {
  variant?: 'agency' | 'corporate'
}

export function TestimonialsSection({ variant = 'agency' }: TestimonialsSectionProps) {
  const [current, setCurrent] = useState(0)
  const isAgency = variant === 'agency'

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0a0a0f]' : 'bg-white')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <SectionLabel dark={isAgency} className="mb-4 mx-auto">
            Testimonials
          </SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn('text-4xl lg:text-6xl font-black', isAgency ? 'text-white' : 'text-slate-900')}
          >
            Loved by{' '}
            <span className={isAgency ? 'gradient-text-agency' : 'gradient-text-blue'}>Clients</span>
          </motion.h2>
        </div>

        {/* Featured testimonial */}
        <div className="relative max-w-4xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'rounded-3xl p-8 lg:p-12 relative overflow-hidden',
                isAgency
                  ? 'bg-white/[0.03] border border-white/[0.07]'
                  : 'bg-slate-50 border border-slate-200'
              )}
            >
              {/* Quote icon */}
              <RiDoubleQuotesL className={cn(
                'absolute top-8 right-8 text-6xl opacity-10',
                isAgency ? 'text-violet-400' : 'text-blue-400'
              )} />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <RiStarFill key={i} className="text-amber-400 w-5 h-5" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className={cn(
                'text-xl lg:text-2xl leading-relaxed font-medium mb-8',
                isAgency ? 'text-white/80' : 'text-slate-700'
              )}>
                "{testimonials[current].quote}"
              </blockquote>

              {/* Author + metric */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />
                  <div>
                    <div className={cn('font-bold text-lg', isAgency ? 'text-white' : 'text-slate-900')}>
                      {testimonials[current].name}
                    </div>
                    <div className={cn('text-sm', isAgency ? 'text-white/40' : 'text-slate-500')}>
                      {testimonials[current].role} · {testimonials[current].company}
                    </div>
                  </div>
                </div>

                <div className={cn(
                  'px-5 py-3 rounded-2xl text-sm font-bold',
                  isAgency
                    ? 'bg-violet-600/20 text-violet-300 border border-violet-500/20'
                    : 'bg-blue-50 text-blue-700 border border-blue-100'
                )}>
                  {testimonials[current].metric}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center transition-all',
                isAgency
                  ? 'border border-white/20 text-white/50 hover:bg-white/10 hover:text-white'
                  : 'border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700'
              )}
            >
              <RiArrowLeftLine className="w-5 h-5" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    'rounded-full transition-all duration-300',
                    i === current
                      ? isAgency ? 'w-8 h-2 bg-violet-500' : 'w-8 h-2 bg-blue-500'
                      : isAgency ? 'w-2 h-2 bg-white/20' : 'w-2 h-2 bg-slate-300'
                  )}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center transition-all',
                isAgency
                  ? 'border border-white/20 text-white/50 hover:bg-white/10 hover:text-white'
                  : 'border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700'
              )}
            >
              <RiArrowRightLine className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Thumbnail grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => setCurrent(i)}
              className={cn(
                'flex items-center gap-3 p-4 rounded-2xl text-left transition-all duration-300',
                i === current
                  ? isAgency
                    ? 'bg-violet-600/10 border border-violet-500/30'
                    : 'bg-blue-50 border border-blue-200'
                  : isAgency
                    ? 'bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04]'
                    : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
              )}
              whileHover={{ scale: 1.02 }}
            >
              <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
              <div className="min-w-0">
                <div className={cn('text-sm font-bold truncate', isAgency ? 'text-white' : 'text-slate-900')}>
                  {t.name}
                </div>
                <div className={cn('text-xs truncate', isAgency ? 'text-white/40' : 'text-slate-400')}>
                  {t.company}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
