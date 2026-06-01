import { motion } from 'framer-motion'
import { RiLightbulbLine, RiDraftLine, RiCodeBoxLine, RiRocketLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const agencyProcess = [
  {
    step: '01',
    icon: <RiLightbulbLine />,
    title: 'Discovery & Strategy',
    description: 'Deep-dive into your brand, audience, and goals. We map the competitive landscape and define a winning strategy before a single pixel is placed.',
    duration: '1-2 weeks',
    color: 'from-violet-600 to-pink-600',
  },
  {
    step: '02',
    icon: <RiDraftLine />,
    title: 'Concept & Design',
    description: 'Transform insights into stunning visual concepts. We explore multiple creative directions and refine until the design achieves true excellence.',
    duration: '2-4 weeks',
    color: 'from-pink-600 to-amber-500',
  },
  {
    step: '03',
    icon: <RiCodeBoxLine />,
    title: 'Development',
    description: 'Pixel-perfect development with clean, scalable code. We bring your design to life with smooth animations and optimal performance.',
    duration: '3-6 weeks',
    color: 'from-amber-500 to-emerald-500',
  },
  {
    step: '04',
    icon: <RiRocketLine />,
    title: 'Launch & Growth',
    description: 'Strategic launch with comprehensive QA testing. Post-launch support and data-driven optimization to maximize your investment.',
    duration: 'Ongoing',
    color: 'from-emerald-500 to-cyan-500',
  },
]

interface ProcessSectionProps {
  variant?: 'agency' | 'corporate'
}

export function ProcessSection({ variant = 'agency' }: ProcessSectionProps) {
  const isAgency = variant === 'agency'
  const process = agencyProcess

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0a0a0f]' : 'bg-white')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <SectionLabel dark={isAgency} className="mb-4 mx-auto">Our Process</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn('text-4xl lg:text-6xl font-black', isAgency ? 'text-white' : 'text-slate-900')}
          >
            How We{' '}
            <span className={isAgency ? 'gradient-text' : 'gradient-text-blue'}>Work</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={cn(
                  'relative p-7 rounded-3xl group cursor-default',
                  isAgency
                    ? 'bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30'
                    : 'bg-slate-50 border border-slate-200 hover:border-blue-200 hover:shadow-lg'
                )}
                whileHover={{ y: -6 }}
              >
                {/* Step number */}
                <span className={cn(
                  'text-6xl font-black leading-none absolute top-5 right-5 transition-opacity',
                  isAgency ? 'text-white/[0.04] group-hover:text-white/[0.08]' : 'text-slate-100 group-hover:text-slate-200'
                )}>
                  {item.step}
                </span>

                {/* Icon */}
                <div className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5 bg-gradient-to-br text-white',
                  item.color
                )}>
                  {item.icon}
                </div>

                <h3 className={cn('text-lg font-bold mb-2', isAgency ? 'text-white' : 'text-slate-900')}>
                  {item.title}
                </h3>
                <p className={cn('text-sm leading-relaxed mb-4', isAgency ? 'text-white/40' : 'text-slate-500')}>
                  {item.description}
                </p>

                <div className={cn(
                  'inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full',
                  isAgency
                    ? 'bg-white/5 text-white/40 border border-white/10'
                    : 'bg-slate-100 text-slate-500'
                )}>
                  <span className="w-1 h-1 rounded-full bg-current" />
                  {item.duration}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
