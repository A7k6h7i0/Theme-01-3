import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiStarFill, RiDoubleQuotesL, RiArrowRightLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const categories = ['All', 'Branding', 'Web Design', 'Development', 'Strategy', 'Enterprise']

const testimonials = [
  { id: 1, name: 'Sarah Chen', role: 'Chief Product Officer', company: 'Nexus Technologies', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', rating: 5, category: 'Branding', quote: 'The7 transformed our digital presence completely. The attention to detail, the motion design, and the overall quality exceeded everything we imagined. Our conversion rate increased by 340% in the first quarter post-launch.', metric: '+340% Conversion Rate', project: 'Full Brand Identity & Website', year: '2026', featured: true, gradient: 'from-violet-600 to-pink-600' },
  { id: 2, name: 'Marcus Wright', role: 'CEO & Founder', company: 'Stellar Ventures', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80', rating: 5, category: 'Web Design', quote: 'Working with this team was a revelation. They don\'t just build websites — they craft experiences that emotionally connect with your audience. The ROI has been extraordinary. We 8× our investment within 6 months.', metric: '8× ROI in 6 months', project: 'E-Commerce Redesign', year: '2025', featured: true, gradient: 'from-cyan-600 to-blue-600' },
  { id: 3, name: 'Priya Sharma', role: 'VP Marketing', company: 'CloudBase AI', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', rating: 5, category: 'Strategy', quote: 'The design system they built for us is a masterpiece. It scales perfectly across all our products, the documentation is comprehensive, and our engineering team\'s velocity improved by 60%. That\'s real business value.', metric: '60% faster development', project: 'Design System', year: '2026', featured: false, gradient: 'from-emerald-600 to-teal-600' },
  { id: 4, name: 'David Park', role: 'Director of Engineering', company: 'FinTech Global', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80', rating: 5, category: 'Development', quote: 'Enterprise-grade quality at a level we\'ve never seen before. The performance metrics, accessibility compliance, and clean code architecture set a new standard for our entire technical team.', metric: '99.99% uptime achieved', project: 'Enterprise Platform', year: '2025', featured: true, gradient: 'from-amber-500 to-orange-600' },
  { id: 5, name: 'Aiko Watanabe', role: 'Brand Director', company: 'Kyoto Creative', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80', rating: 5, category: 'Branding', quote: 'Our rebrand exceeded every expectation. The strategic thinking behind every visual decision was remarkable — it\'s not just beautiful, it\'s purposeful. We\'ve received more inbound press coverage in 3 months than in the past 3 years.', metric: '3× press coverage', project: 'Brand Transformation', year: '2026', featured: false, gradient: 'from-rose-500 to-pink-600' },
  { id: 6, name: 'Thomas Mueller', role: 'COO', company: 'Munich Innovations', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80', rating: 5, category: 'Enterprise', quote: 'We ran a global RFP with 12 agencies. The7 was not the cheapest option, but they were the only team that genuinely understood our enterprise complexity. They delivered 3 weeks early and $40K under budget.', metric: '$40K under budget', project: 'Global Enterprise Platform', year: '2025', featured: false, gradient: 'from-indigo-600 to-violet-600' },
  { id: 7, name: 'Fatima Al-Rashid', role: 'Head of Growth', company: 'Velocity SaaS', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80', rating: 5, category: 'Web Design', quote: 'Our Series A deck now closes meetings in 15 minutes. The7 understood that investor-facing materials are a product in themselves. The visual storytelling they brought to our pitch was genuinely world-class.', metric: '$18M Series A closed', project: 'Pitch Deck + Brand', year: '2026', featured: false, gradient: 'from-cyan-500 to-blue-600' },
  { id: 8, name: 'Rafael Santos', role: 'Creative Director', company: 'São Paulo Studio', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80', rating: 5, category: 'Development', quote: 'As a creative director, I\'m extremely critical of technical implementations. The7\'s developers actually understand design intent — the finished product looks exactly like my comps. That\'s rare and incredibly valuable.', metric: 'Pixel-perfect delivery', project: 'Interactive Portfolio', year: '2026', featured: false, gradient: 'from-amber-500 to-red-500' },
  { id: 9, name: 'Lisa Johansson', role: 'CEO', company: 'Nordic Health Tech', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80', rating: 5, category: 'Strategy', quote: 'The strategic thinking The7 brought to our positioning was game-changing. They helped us find our niche in a crowded market and the clarity of communication that followed led directly to our fastest-ever sales quarter.', metric: 'Fastest ever sales quarter', project: 'Brand Strategy + Website', year: '2025', featured: false, gradient: 'from-teal-600 to-cyan-600' },
]

const overallStats = [
  { label: 'Client Satisfaction', value: '4.9★', sub: 'Average rating' },
  { label: 'Reviews', value: '1,248', sub: 'Verified clients' },
  { label: 'Recommend Us', value: '99%', sub: 'Would refer a friend' },
  { label: 'Retention Rate', value: '98%', sub: 'Clients return' },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function TestimonialsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? testimonials : testimonials.filter(t => t.category === activeCategory)
  const featured = filtered.filter(t => t.featured)
  const rest = filtered.filter(t => !t.featured)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4">
            <SectionLabel>Client Stories</SectionLabel>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6 max-w-4xl"
          >
            Trusted by
            <br />
            <span className="gradient-text-agency">World-Class</span>
            <br />
            Brands
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-white/40 text-xl max-w-xl leading-relaxed">
            Don't take our word for it. Hear from the 200+ brands we've had the privilege to work with.
          </motion.p>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="py-12 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {overallStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-black gradient-text-agency mb-1">{s.value}</p>
                <p className="text-white font-semibold text-sm">{s.label}</p>
                <p className="text-white/30 text-xs">{s.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filter ── */}
      <section className="py-8 sticky top-[72px] z-40 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex gap-2 overflow-x-auto scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat ? 'bg-violet-600 text-white' : 'bg-white/5 text-white/40 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured testimonials ── */}
      {featured.length > 0 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`relative bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.08] rounded-3xl p-8 overflow-hidden group ${
                    i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {/* Gradient accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br ${t.gradient} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />

                  <RiDoubleQuotesL className="text-white/5 text-7xl absolute -top-2 -left-2" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => <RiStarFill key={j} className="text-amber-400 w-4 h-4" />)}
                  </div>

                  <blockquote className="text-white/75 text-base leading-relaxed mb-6 relative z-10">
                    "{t.quote}"
                  </blockquote>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-2xl object-cover" />
                      <div>
                        <p className="text-white font-bold text-sm">{t.name}</p>
                        <p className="text-white/40 text-xs">{t.role}</p>
                        <p className="text-white/30 text-xs">{t.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-xl bg-gradient-to-r ${t.gradient} text-white text-xs font-bold`}>
                        {t.metric}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-white/25 text-xs">{t.project} · {t.year}</span>
                    <Badge variant="glass">{t.category}</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Remaining testimonials ── */}
      {rest.length > 0 && (
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 rounded-2xl p-6 transition-all"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(t.rating)].map((_, j) => <RiStarFill key={j} className="text-amber-400 w-3.5 h-3.5" />)}
                  </div>
                  <blockquote className="text-white/60 text-sm leading-relaxed mb-5">
                    "{t.quote.slice(0, 180)}..."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm truncate">{t.name}</p>
                      <p className="text-white/35 text-xs truncate">{t.role} · {t.company}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-gradient-to-r ${t.gradient} text-white whitespace-nowrap`}>
                      {t.metric.split(' ').slice(0, 2).join(' ')}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 pb-28 bg-[#0d0d14]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div {...fadeUp} className="p-12 bg-gradient-to-br from-violet-900/40 to-pink-900/30 border border-violet-500/20 rounded-[2.5rem]">
            <h2 className="text-4xl font-black text-white mb-3">Become Our Next Success Story</h2>
            <p className="text-white/40 mb-8">Join 200+ brands that have transformed their digital presence with The7.</p>
            <Button variant="gradient" size="xl" icon={<RiArrowRightLine />}>Start Your Journey</Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
