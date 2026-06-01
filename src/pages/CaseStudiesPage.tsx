import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowRightLine, RiTimeLine, RiBarChartLine, RiCheckLine, RiArrowRightUpLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const caseStudies = [
  {
    id: 1,
    client: 'Nexus AI',
    title: 'From Stealth to Market Leader in 6 Months',
    category: 'Brand Identity + Web',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=85',
    logo: 'N',
    gradient: 'from-violet-600 to-pink-600',
    duration: '14 weeks',
    year: '2026',
    tags: ['Brand', 'Web Design', 'Strategy'],
    metrics: [
      { label: 'Brand Recall', before: '12%', after: '68%', change: '+467%' },
      { label: 'Series A Raised', before: '$2M', after: '$24M', change: '12× funding' },
      { label: 'Website Conversion', before: '1.2%', after: '4.8%', change: '+300%' },
    ],
    challenge: 'Nexus AI was a stealth-mode AI company with breakthrough technology but zero brand presence. They needed to launch publicly and attract both enterprise clients and top-tier investors — simultaneously.',
    solution: 'We crafted a bold, futuristic identity that positioned Nexus as the inevitable choice. The brand communicated trustworthy innovation without the cold sterility of typical tech brands.',
    outcome: 'Within 6 months of launch, Nexus closed a $24M Series A and landed 3 Fortune 500 enterprise contracts.',
    deliverables: ['Full brand identity system', 'Marketing website', 'Investor deck design', 'Motion guidelines', 'Brand documentation'],
    testimonial: { name: 'James Park', role: 'CEO, Nexus AI', quote: 'The7 didn\'t just design our brand — they gave us an unfair advantage in the market.' },
  },
  {
    id: 2,
    client: 'Pulse Retail',
    title: 'Redesigning Luxury E-Commerce for the Next Generation',
    category: 'UI/UX + Development',
    image: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?w=1200&q=85',
    logo: 'P',
    gradient: 'from-cyan-600 to-blue-600',
    duration: '20 weeks',
    year: '2025',
    tags: ['E-Commerce', 'UX Research', 'Development'],
    metrics: [
      { label: 'Conversion Rate', before: '1.8%', after: '5.4%', change: '+200%' },
      { label: 'Avg. Order Value', before: '$180', after: '$340', change: '+89%' },
      { label: 'Cart Abandonment', before: '76%', after: '41%', change: '-46%' },
    ],
    challenge: 'Pulse had an outdated e-commerce experience that frustrated their affluent target audience. High cart abandonment and low mobile conversion were costing millions annually.',
    solution: 'Deep UX research revealed emotional friction points. We reimagined the entire purchase journey — from discovery to post-purchase — with immersive product storytelling at every step.',
    outcome: 'The redesign drove a $12M revenue increase in the first year, with mobile conversion tripling.',
    deliverables: ['User research & journey mapping', 'Full UX/UI redesign', 'Design system', 'React + Next.js development', 'A/B testing framework'],
    testimonial: { name: 'Sofia Chen', role: 'CMO, Pulse Retail', quote: 'The numbers speak for themselves. The7 transformed our digital revenue engine.' },
  },
  {
    id: 3,
    client: 'Synthesis SaaS',
    title: 'Enterprise Dashboard That Reduced Onboarding by 60%',
    category: 'Product Design + Dev',
    image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=1200&q=85',
    logo: 'S',
    gradient: 'from-emerald-600 to-teal-600',
    duration: '18 weeks',
    year: '2025',
    tags: ['Product Design', 'SaaS', 'Dashboard'],
    metrics: [
      { label: 'Onboarding Time', before: '45 min', after: '18 min', change: '-60%' },
      { label: 'User Activation', before: '34%', after: '71%', change: '+109%' },
      { label: 'NPS Score', before: '32', after: '67', change: '+109%' },
    ],
    challenge: 'Synthesis had a powerful product buried under a confusing, overwhelming interface. Enterprise clients were churning in the first 30 days despite the product\'s capability.',
    solution: 'We conducted 40+ user interviews and rebuilt the information architecture from scratch. Progressive disclosure, contextual guidance, and elegant data visualization made power users in days, not weeks.',
    outcome: 'User activation doubled and churn dropped by 45% in the quarter following launch. Synthesis raised their Series B citing improved product metrics.',
    deliverables: ['40 user interviews', 'Full IA restructure', 'Component design system', 'Interactive prototypes', 'React implementation'],
    testimonial: { name: 'David Kim', role: 'CPO, Synthesis SaaS', quote: 'We thought we had a sales problem. The7 showed us it was a design problem — and fixed it.' },
  },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function CaseStudiesPage() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-pink-600/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4">
            <SectionLabel>Case Studies</SectionLabel>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6"
          >
            Real Work,
            <br />
            <span className="gradient-text-agency">Real Results</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-white/40 text-xl max-w-xl leading-relaxed">
            Deep dives into the projects where design met strategy and delivered measurable business outcomes.
          </motion.p>
        </div>
      </section>

      {/* ── Case Studies List ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/[0.03] border border-white/[0.07] rounded-3xl overflow-hidden"
            >
              {/* Header - always visible */}
              <button
                className="w-full text-left"
                onClick={() => setActive(active === cs.id ? null : cs.id)}
              >
                <div className="grid lg:grid-cols-[1fr_auto] gap-0">
                  <div className="relative h-64 lg:h-72 overflow-hidden">
                    <motion.img
                      src={cs.image} alt={cs.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${cs.gradient} opacity-20`} />

                    {/* Client info overlay */}
                    <div className="absolute inset-0 p-7 flex flex-col justify-between">
                      <div className="flex gap-2 flex-wrap">
                        {cs.tags.map(t => (
                          <span key={t} className="px-2.5 py-1 bg-black/30 backdrop-blur-sm text-white/70 text-xs rounded-full border border-white/10">{t}</span>
                        ))}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cs.gradient} flex items-center justify-center text-white font-black text-sm`}>{cs.logo}</div>
                          <span className="text-white/50 text-sm font-medium">{cs.client}</span>
                          <span className="text-white/25 text-xs">· {cs.year} · {cs.duration}</span>
                        </div>
                        <h2 className="text-white font-black text-2xl lg:text-3xl leading-tight">{cs.title}</h2>
                      </div>
                    </div>
                  </div>

                  {/* Metrics preview */}
                  <div className="p-7 flex flex-col justify-between gap-4 lg:w-72">
                    <div>
                      <p className="text-white/25 text-xs uppercase tracking-widest mb-4">Key Results</p>
                      <div className="space-y-4">
                        {cs.metrics.map(m => (
                          <div key={m.label}>
                            <div className="flex justify-between items-baseline mb-0.5">
                              <span className="text-white/40 text-xs">{m.label}</span>
                              <span className="text-emerald-400 text-xs font-bold">{m.change}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-white/25 line-through">{m.before}</span>
                              <RiArrowRightLine className="text-white/20 w-3 h-3" />
                              <span className="text-white font-bold">{m.after}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/30 text-xs">{cs.category}</span>
                      <motion.div
                        animate={{ rotate: active === cs.id ? 45 : 0 }}
                        className={`w-8 h-8 rounded-full bg-gradient-to-br ${cs.gradient} flex items-center justify-center text-white`}
                      >
                        <RiArrowRightLine className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {active === cs.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 border-t border-white/[0.06] grid lg:grid-cols-3 gap-8">
                      {/* Challenge */}
                      <div>
                        <h4 className="text-white/40 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-red-500/60 rounded-full" />
                          The Challenge
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{cs.challenge}</p>
                      </div>
                      {/* Solution */}
                      <div>
                        <h4 className="text-white/40 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-violet-500/60 rounded-full" />
                          Our Solution
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed">{cs.solution}</p>
                      </div>
                      {/* Outcome + Deliverables */}
                      <div>
                        <h4 className="text-white/40 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span className="w-1 h-4 bg-emerald-500/60 rounded-full" />
                          The Outcome
                        </h4>
                        <p className="text-white/60 text-sm leading-relaxed mb-4">{cs.outcome}</p>
                        <div className="space-y-1.5">
                          {cs.deliverables.map(d => (
                            <div key={d} className="flex items-center gap-2 text-xs text-white/40">
                              <RiCheckLine className="text-violet-400 w-3.5 h-3.5 shrink-0" />
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="px-8 pb-8">
                      <div className={`p-6 bg-gradient-to-br ${cs.gradient} bg-opacity-10 rounded-2xl border border-white/[0.08]`}>
                        <p className="text-white/70 text-base italic mb-4">"{cs.testimonial.quote}"</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-bold text-sm">{cs.testimonial.name}</p>
                            <p className="text-white/40 text-xs">{cs.testimonial.role}</p>
                          </div>
                          <Button variant="glass" size="sm" icon={<RiArrowRightUpLine />}>
                            View Project
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 pb-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp} className="p-12 bg-gradient-to-br from-violet-900/40 via-[#140d26] to-pink-900/30 border border-violet-500/20 rounded-[2.5rem]">
            <h2 className="text-4xl font-black text-white mb-4">Your Story Starts Here</h2>
            <p className="text-white/40 mb-8">Let's create a case study worth publishing. What challenge can we solve together?</p>
            <Button variant="gradient" size="xl" icon={<RiArrowRightLine />}>Start a Conversation</Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
