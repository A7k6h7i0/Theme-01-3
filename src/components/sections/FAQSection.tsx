import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiAddLine, RiSubtractLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Project timelines vary based on scope and complexity. A brand identity project typically takes 4-6 weeks, while a full website design and development project can take 8-16 weeks. We\'ll provide a detailed timeline during our discovery call.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Absolutely! We work with clients across 40+ countries. Our team operates across multiple time zones, and we use collaborative tools that make remote work seamless and efficient.',
  },
  {
    q: 'What is your design process?',
    a: 'Our process follows five phases: Discovery & Strategy, Concept Development, Design Refinement, Development, and Launch & Support. We involve you at every stage to ensure the final product exceeds your expectations.',
  },
  {
    q: 'Can I customize the designs after delivery?',
    a: 'Yes, we deliver all source files and comprehensive documentation. Our design systems are built to be flexible and easy to modify. We also offer ongoing retainer packages for continuous support and updates.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'Our tech stack includes React, Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, Three.js, and more. We always choose the right technology for your specific needs and performance requirements.',
  },
  {
    q: 'Do you offer post-launch support?',
    a: 'Yes, all projects include a 30-day post-launch support period. We also offer maintenance packages and retainer agreements for ongoing support, updates, and feature development.',
  },
]

interface FAQSectionProps {
  variant?: 'agency' | 'corporate'
}

export function FAQSection({ variant = 'agency' }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(0)
  const isAgency = variant === 'agency'

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0d0d14]' : 'bg-slate-50')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <SectionLabel dark={isAgency} className="mb-4">FAQ</SectionLabel>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cn('text-4xl lg:text-5xl font-black mb-4', isAgency ? 'text-white' : 'text-slate-900')}
            >
              Frequently Asked
              <br />
              <span className={isAgency ? 'gradient-text' : 'gradient-text-blue'}>Questions</span>
            </motion.h2>
            <p className={cn('leading-relaxed text-base', isAgency ? 'text-white/40' : 'text-slate-500')}>
              Everything you need to know before we start working together.
            </p>
          </div>

          {/* Right - Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={cn(
                  'rounded-2xl overflow-hidden transition-all duration-300',
                  isAgency
                    ? 'bg-white/[0.03] border border-white/[0.06] hover:border-white/10'
                    : 'bg-white border border-slate-200 hover:border-slate-300 shadow-sm'
                )}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className={cn('font-semibold text-base', isAgency ? 'text-white' : 'text-slate-900')}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors',
                      open === i
                        ? isAgency ? 'bg-violet-600 text-white' : 'bg-blue-600 text-white'
                        : isAgency ? 'bg-white/5 text-white/50' : 'bg-slate-100 text-slate-400'
                    )}
                  >
                    <RiAddLine className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className={cn(
                        'px-6 pb-6 text-sm leading-relaxed',
                        isAgency ? 'text-white/50' : 'text-slate-500'
                      )}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
