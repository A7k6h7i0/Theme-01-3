import React from 'react'
import { motion } from 'framer-motion'
import { RiArrowRightLine, RiCalendarLine } from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface CTASectionProps {
  variant?: 'agency' | 'corporate'
}

export function CTASection({ variant = 'agency' }: CTASectionProps) {
  const isAgency = variant === 'agency'

  return (
    <section className={cn('py-20 lg:py-28 relative overflow-hidden', isAgency ? 'bg-[#0d0d14]' : 'bg-slate-50')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={cn(
            'relative rounded-[2.5rem] overflow-hidden p-10 lg:p-16 text-center',
            isAgency
              ? 'bg-gradient-to-br from-violet-900/60 via-[#1a0a2e] to-pink-900/40 border border-violet-500/20'
              : 'bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white'
          )}
        >
          {/* Background orbs */}
          {isAgency && (
            <>
              <div className="absolute top-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-3xl" />
              <div className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-pink-600/15 blur-3xl" />
            </>
          )}

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8',
                isAgency
                  ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20'
                  : 'bg-white/10 text-blue-100 border border-white/20'
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {isAgency ? 'Ready to Create Something Extraordinary?' : 'Start Your Free Trial Today'}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className={cn(
                'text-4xl lg:text-6xl font-black mb-6 leading-tight',
                isAgency ? 'text-white' : 'text-white'
              )}
            >
              {isAgency ? (
                <>
                  Let's Build Your
                  <br />
                  <span className="gradient-text-agency">Next Big Thing</span>
                </>
              ) : (
                <>
                  Scale Your Business
                  <br />
                  Starting Today
                </>
              )}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className={cn('text-lg mb-10', isAgency ? 'text-white/50' : 'text-blue-100')}
            >
              {isAgency
                ? 'Join 200+ brands that transformed their digital presence. Your vision, our expertise, extraordinary results.'
                : 'No credit card required. 14-day free trial. Cancel anytime. Trusted by 10,000+ businesses worldwide.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {isAgency ? (
                <>
                  <Button variant="gradient" size="xl" icon={<RiArrowRightLine />}>
                    Start Your Project
                  </Button>
                  <Button variant="glass" size="xl" icon={<RiCalendarLine />} iconPosition="left">
                    Book Discovery Call
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="xl"
                    icon={<RiArrowRightLine />}
                    className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl shadow-black/20"
                  >
                    Start Free Trial
                  </Button>
                  <Button
                    variant="glass"
                    size="xl"
                    icon={<RiCalendarLine />}
                    iconPosition="left"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    Schedule Demo
                  </Button>
                </>
              )}
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-6 mt-10"
            >
              {['No contracts', 'Cancel anytime', 'World-class support'].map((item, i) => (
                <div key={item} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className={cn('text-sm font-medium', isAgency ? 'text-white/40' : 'text-blue-100')}>
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
