import React from 'react'
import { motion } from 'framer-motion'
import {
  RiPaletteLine, RiCodeBoxLine, RiBrushLine, RiRocketLine,
  RiMagicLine, RiShieldLine, RiSpeedLine, RiGlobalLine
} from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
  gradient: string
  span?: string
}

const agencyFeatures: Feature[] = [
  {
    icon: <RiPaletteLine />,
    title: 'Pixel-Perfect Design',
    description: 'Every pixel matters. We craft experiences with obsessive attention to visual detail and aesthetic harmony.',
    gradient: 'from-violet-600/20 to-pink-600/20',
    span: 'col-span-2',
  },
  {
    icon: <RiMagicLine />,
    title: 'Motion Design',
    description: 'Animations that breathe life into interfaces.',
    gradient: 'from-amber-600/20 to-orange-600/20',
  },
  {
    icon: <RiCodeBoxLine />,
    title: 'Clean Code',
    description: 'Scalable, maintainable architecture.',
    gradient: 'from-cyan-600/20 to-blue-600/20',
  },
  {
    icon: <RiRocketLine />,
    title: 'Launch Fast',
    description: 'From concept to live product in weeks, not months.',
    gradient: 'from-green-600/20 to-emerald-600/20',
  },
  {
    icon: <RiBrushLine />,
    title: 'Brand Identity',
    description: 'Distinctive visual identities that stand out from the crowd.',
    gradient: 'from-pink-600/20 to-rose-600/20',
    span: 'col-span-2',
  },
  {
    icon: <RiGlobalLine />,
    title: 'Global Reach',
    description: 'Multi-language, multi-market solutions.',
    gradient: 'from-indigo-600/20 to-violet-600/20',
  },
]

const corporateFeatures: Feature[] = [
  {
    icon: <RiShieldLine />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, SOC 2 Type II certified, GDPR compliant. Your data security is our highest priority.',
    gradient: 'from-blue-600/10 to-cyan-600/10',
    span: 'col-span-2',
  },
  {
    icon: <RiSpeedLine />,
    title: 'High Performance',
    description: 'Sub-second response times at any scale.',
    gradient: 'from-emerald-600/10 to-teal-600/10',
  },
  {
    icon: <RiGlobalLine />,
    title: 'Global Infrastructure',
    description: '50+ edge locations worldwide.',
    gradient: 'from-blue-600/10 to-indigo-600/10',
  },
  {
    icon: <RiCodeBoxLine />,
    title: 'API-First',
    description: 'Integrate with any tool in your stack.',
    gradient: 'from-violet-600/10 to-purple-600/10',
  },
  {
    icon: <RiRocketLine />,
    title: 'Rapid Deployment',
    description: 'CI/CD pipelines and zero-downtime deployments.',
    gradient: 'from-amber-600/10 to-yellow-600/10',
    span: 'col-span-2',
  },
  {
    icon: <RiShieldLine />,
    title: 'Compliance',
    description: 'HIPAA, SOC2, ISO 27001 ready.',
    gradient: 'from-cyan-600/10 to-sky-600/10',
  },
]

interface FeaturesSectionProps {
  variant?: 'agency' | 'corporate'
}

export function FeaturesSection({ variant = 'agency' }: FeaturesSectionProps) {
  const isAgency = variant === 'agency'
  const features = isAgency ? agencyFeatures : corporateFeatures

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0d0d14]' : 'bg-white')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel dark={isAgency} className="mb-4 mx-auto">
            {isAgency ? 'Our Capabilities' : 'Platform Features'}
          </SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={cn(
              'text-4xl lg:text-6xl font-black leading-tight mb-4',
              isAgency ? 'text-white' : 'text-slate-900'
            )}
          >
            {isAgency ? (
              <>Everything You Need<br /><span className="gradient-text-agency">To Dominate</span></>
            ) : (
              <>Built for the<br /><span className="gradient-text-blue">Modern Enterprise</span></>
            )}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={cn('text-lg max-w-2xl mx-auto', isAgency ? 'text-white/50' : 'text-slate-500')}
          >
            {isAgency
              ? 'A complete creative toolkit to bring any digital vision to life.'
              : 'Everything your team needs to move faster, work smarter, and scale confidently.'}
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={cn(
                'relative group rounded-3xl p-7 overflow-hidden cursor-pointer transition-all duration-300',
                feature.span === 'col-span-2' ? 'sm:col-span-2' : '',
                isAgency
                  ? 'bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30 hover:bg-white/[0.05]'
                  : 'bg-slate-50 border border-slate-200 hover:border-blue-200 hover:bg-blue-50/30 shadow-sm hover:shadow-md'
              )}
            >
              {/* Gradient background */}
              <div className={cn(
                'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500',
                feature.gradient
              )} />

              {/* Icon */}
              <motion.div
                className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5 relative z-10',
                  isAgency
                    ? 'bg-white/10 text-violet-400 group-hover:bg-violet-600/20 group-hover:text-violet-300'
                    : 'bg-white text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white'
                )}
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {feature.icon}
              </motion.div>

              <h3 className={cn(
                'text-xl font-bold mb-2 relative z-10',
                isAgency ? 'text-white' : 'text-slate-900'
              )}>
                {feature.title}
              </h3>
              <p className={cn(
                'text-sm leading-relaxed relative z-10',
                isAgency ? 'text-white/50 group-hover:text-white/70' : 'text-slate-500 group-hover:text-slate-600'
              )}>
                {feature.description}
              </p>

              {/* Hover arrow */}
              <motion.div
                className={cn(
                  'absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity',
                  isAgency ? 'text-violet-400' : 'text-blue-500'
                )}
                initial={{ x: -5 }}
                whileHover={{ x: 0 }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
