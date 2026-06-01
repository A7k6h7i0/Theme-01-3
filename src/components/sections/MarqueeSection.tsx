import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const agencyItems = [
  'Brand Identity', 'UI/UX Design', 'Web Development', 'Motion Graphics',
  'Digital Strategy', '3D Design', 'Mobile Apps', 'Creative Direction',
  'Design Systems', 'Art Direction', 'Visual Storytelling', 'Interaction Design',
]

const corporateItems = [
  'Cloud Solutions', 'Enterprise Analytics', 'Security Compliance', 'API Integration',
  'Digital Transformation', 'Data Engineering', 'AI/ML Platform', 'DevOps Automation',
  'Business Intelligence', 'SaaS Architecture', 'Microservices', 'Global Scaling',
]

interface MarqueeSectionProps {
  variant?: 'agency' | 'corporate'
}

function MarqueeRow({ items, reverse = false, speed = 30, dark = true }: {
  items: string[]
  reverse?: boolean
  speed?: number
  dark?: boolean
}) {
  const duplicated = [...items, ...items, ...items]

  return (
    <div className="relative overflow-hidden py-3">
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: reverse ? ['-33.33%', '0%'] : ['0%', '-33.33%'] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicated.map((item, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center gap-3 px-6 py-3 rounded-full whitespace-nowrap text-sm font-semibold border',
              dark
                ? 'bg-white/[0.03] border-white/[0.06] text-white/50 hover:bg-white/[0.06] hover:text-white/80'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-blue-50 hover:text-blue-600'
            )}
          >
            <span className={cn(
              'w-1.5 h-1.5 rounded-full',
              dark ? 'bg-violet-500/60' : 'bg-blue-500/60'
            )} />
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function MarqueeSection({ variant = 'agency' }: MarqueeSectionProps) {
  const isAgency = variant === 'agency'
  const items = isAgency ? agencyItems : corporateItems

  return (
    <section className={cn('py-16 overflow-hidden relative', isAgency ? 'bg-[#0a0a0f]' : 'bg-white')}>
      {/* Fade edges */}
      <div className={cn(
        'absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none',
        isAgency
          ? 'bg-gradient-to-r from-[#0a0a0f] to-transparent'
          : 'bg-gradient-to-r from-white to-transparent'
      )} />
      <div className={cn(
        'absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none',
        isAgency
          ? 'bg-gradient-to-l from-[#0a0a0f] to-transparent'
          : 'bg-gradient-to-l from-white to-transparent'
      )} />

      <MarqueeRow items={items} speed={35} dark={isAgency} />
      <MarqueeRow items={items} reverse speed={28} dark={isAgency} />
    </section>
  )
}
