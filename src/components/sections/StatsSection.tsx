import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Stat {
  value: number
  suffix: string
  prefix?: string
  label: string
  description: string
}

const agencyStats: Stat[] = [
  { value: 200, suffix: '+', label: 'Projects Delivered', description: 'Across 40+ industries worldwide' },
  { value: 98, suffix: '%', label: 'Client Retention', description: 'Clients stay because results speak' },
  { value: 15, suffix: 'M+', label: 'End Users Reached', description: 'Real people experiencing great design' },
  { value: 12, suffix: '+', label: 'Industry Awards', description: 'Awwwards, FWA, CSS Design Awards' },
]

const corporateStats: Stat[] = [
  { value: 10, suffix: 'K+', label: 'Active Companies', description: 'From startups to Fortune 500' },
  { value: 99.99, suffix: '%', label: 'Uptime SLA', description: 'Guaranteed reliability at scale' },
  { value: 2.4, suffix: 'B+', prefix: '$', label: 'Transactions Processed', description: 'Secure, fast, reliable' },
  { value: 150, suffix: '+', label: 'Integration Partners', description: 'Connect with your entire stack' },
]

function AnimatedCounter({ value, suffix, prefix = '', duration = 2 }: { value: number; suffix: string; prefix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const startTime = Date.now()
    const endValue = value

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * endValue

      setCount(current)

      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  const displayValue = value < 10 ? count.toFixed(2) : Math.round(count)

  return (
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  )
}

interface StatsSectionProps {
  variant?: 'agency' | 'corporate'
}

export function StatsSection({ variant = 'agency' }: StatsSectionProps) {
  const isAgency = variant === 'agency'
  const stats = isAgency ? agencyStats : corporateStats

  return (
    <section className={cn('py-24 relative overflow-hidden', isAgency ? 'bg-[#0a0a0f]' : 'bg-slate-900')}>
      {/* Background */}
      {isAgency ? (
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d14] via-[#0a0a0f] to-[#0d0d14]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-600/10 blur-3xl" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-3">
            {isAgency ? 'Numbers That Matter' : 'Results at Scale'}
          </h2>
          <p className="text-white/40 text-lg">
            {isAgency ? 'Real impact across every project we touch' : 'Proven performance across thousands of businesses'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={cn(
                'relative text-center p-6 rounded-3xl group',
                isAgency
                  ? 'bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30'
                  : 'bg-white/[0.05] border border-white/10 hover:border-blue-500/30'
              )}
              whileHover={{ y: -6 }}
            >
              <div className={cn(
                'text-4xl lg:text-6xl font-black mb-2',
                isAgency ? 'gradient-text-agency' : 'gradient-text-blue'
              )}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </div>
              <div className="text-white font-bold text-lg mb-1">{stat.label}</div>
              <div className="text-white/40 text-sm leading-relaxed">{stat.description}</div>

              {/* Glow on hover */}
              <motion.div
                className={cn(
                  'absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none',
                  isAgency
                    ? 'bg-gradient-to-br from-violet-600/5 to-pink-600/5'
                    : 'bg-gradient-to-br from-blue-600/5 to-cyan-600/5'
                )}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
