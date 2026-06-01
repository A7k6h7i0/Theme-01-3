import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiPaletteLine, RiCodeBoxLine, RiBrushLine, RiRocketLine, RiMagicLine,
  RiGlobalLine, RiArrowRightLine, RiCheckLine, RiStarFill } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const services = [
  {
    id: 'brand',
    icon: <RiPaletteLine />,
    title: 'Brand Identity',
    tagline: 'Your brand is your most powerful asset.',
    gradient: 'from-violet-600 to-pink-600',
    description: 'We craft distinctive brand systems that communicate who you are before you say a word. From naming and logo design to comprehensive visual guidelines, we build brands that stand the test of time.',
    offerings: [
      'Brand strategy & positioning',
      'Logo & visual identity design',
      'Typography & color systems',
      'Brand guidelines & documentation',
      'Brand voice & tone',
      'Brand activation & rollout',
    ],
    process: ['Discovery Workshop', 'Competitive Analysis', 'Concept Development', 'Refinement', 'Final Delivery'],
    timeline: '4–8 weeks',
    startingAt: '$15,000',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=85',
    caseStudy: 'Nexus AI',
    results: '12× funding raised post-rebrand',
  },
  {
    id: 'ux',
    icon: <RiBrushLine />,
    title: 'UI/UX Design',
    tagline: 'Great design is invisible. Great UX is unforgettable.',
    gradient: 'from-pink-600 to-amber-500',
    description: 'Human-centered design that converts. We research, wireframe, prototype, and test until every interaction feels inevitable. Our design systems scale from MVP to enterprise without losing quality.',
    offerings: [
      'User research & interviews',
      'Information architecture',
      'Wireframing & prototyping',
      'Visual design & UI systems',
      'Usability testing & iteration',
      'Design system creation',
    ],
    process: ['Research', 'IA & Wireframes', 'Visual Design', 'Prototyping', 'Testing & Launch'],
    timeline: '6–16 weeks',
    startingAt: '$20,000',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=85',
    caseStudy: 'Synthesis SaaS',
    results: '109% increase in user activation',
  },
  {
    id: 'web',
    icon: <RiCodeBoxLine />,
    title: 'Web Development',
    tagline: 'Pixel-perfect, blazing fast, built to scale.',
    gradient: 'from-cyan-600 to-blue-600',
    description: 'We build production-ready web experiences with cutting-edge technology. React, Next.js, TypeScript — every line of code is clean, performant, and maintainable. We sweat the details so you don\'t have to.',
    offerings: [
      'React & Next.js development',
      'TypeScript & modern tooling',
      'Animation & interaction design',
      'CMS integration (Sanity, Contentful)',
      'Performance optimization',
      'Accessibility (WCAG 2.2)',
    ],
    process: ['Tech Planning', 'Component Architecture', 'Development', 'QA & Testing', 'Launch'],
    timeline: '6–20 weeks',
    startingAt: '$25,000',
    image: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?w=800&q=85',
    caseStudy: 'Pulse Retail',
    results: '+200% conversion rate',
  },
  {
    id: 'motion',
    icon: <RiMagicLine />,
    title: 'Motion & 3D',
    tagline: 'Make people stop scrolling. Make them feel something.',
    gradient: 'from-amber-500 to-orange-600',
    description: 'Motion design that transforms static interfaces into living experiences. From subtle micro-interactions to full 3D product renders, we use animation as a communication tool, not just decoration.',
    offerings: [
      'Interaction & micro-animation design',
      'GSAP & Framer Motion implementation',
      'Three.js 3D web experiences',
      'Brand motion guidelines',
      'Video & title animations',
      'Lottie animation creation',
    ],
    process: ['Motion Brief', 'Storyboarding', 'Animation Development', 'Integration', 'Optimization'],
    timeline: '3–10 weeks',
    startingAt: '$8,000',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=85',
    caseStudy: 'Aurora Studios',
    results: 'Awwwards Site of the Day',
  },
  {
    id: 'strategy',
    icon: <RiRocketLine />,
    title: 'Digital Strategy',
    tagline: 'Data-informed creativity. Purpose-driven growth.',
    gradient: 'from-emerald-600 to-teal-600',
    description: 'Strategy is the compass. We align your digital efforts with business goals through rigorous analysis, competitive intelligence, and proven frameworks that have driven results for 200+ brands.',
    offerings: [
      'Digital audit & opportunity mapping',
      'Competitive landscape analysis',
      'Growth strategy & roadmapping',
      'Content strategy & SEO architecture',
      'Analytics setup & tracking',
      'Performance reporting',
    ],
    process: ['Audit', 'Research', 'Strategy Dev', 'Roadmap', 'Activation'],
    timeline: '2–4 weeks',
    startingAt: '$5,000',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=85',
    caseStudy: 'Helio Energy',
    results: '3× organic traffic in 90 days',
  },
  {
    id: 'global',
    icon: <RiGlobalLine />,
    title: 'Enterprise Solutions',
    tagline: 'At scale, quality matters more than ever.',
    gradient: 'from-indigo-600 to-violet-600',
    description: 'For complex, multi-stakeholder engagements. We operate as an extension of your team — embedded creative and engineering support that scales up or down based on your needs.',
    offerings: [
      'Dedicated team model',
      'Multi-market localization',
      'Design ops & process consulting',
      'Long-term retainer agreements',
      'White-label services',
      'Executive creative direction',
    ],
    process: ['Onboarding', 'Team Integration', 'Sprint Planning', 'Delivery', 'Continuous Improvement'],
    timeline: '3–12+ months',
    startingAt: 'Custom',
    image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=800&q=85',
    caseStudy: 'Multiple Fortune 500',
    results: '$50M+ in combined client value',
  },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function ServicesPage() {
  const [active, setActive] = useState<string | null>('brand')

  const activeService = services.find(s => s.id === active)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4"><SectionLabel>Services</SectionLabel></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6">
            What We<br /><span className="gradient-text">Create</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-white/40 text-xl max-w-xl leading-relaxed">
            From initial spark to global launch — we cover every dimension of the digital experience.
          </motion.p>
        </div>
      </section>

      {/* ── Interactive Service Selector ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-6 items-start">

            {/* Left: Service list */}
            <div className="space-y-2 lg:sticky lg:top-28">
              {services.map((s, i) => (
                <motion.button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl text-left transition-all duration-300 group ${
                    active === s.id
                      ? 'bg-white/[0.06] border border-violet-500/30'
                      : 'bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white text-lg shrink-0 transition-all ${active === s.id ? 'scale-110' : 'scale-100 opacity-60 group-hover:opacity-80'}`}>
                    {s.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-sm transition-colors ${active === s.id ? 'text-white' : 'text-white/50 group-hover:text-white/70'}`}>{s.title}</p>
                    <p className="text-white/25 text-xs truncate">{s.tagline}</p>
                  </div>
                  <div className={`text-xs font-semibold shrink-0 transition-opacity ${active === s.id ? 'text-white/40 opacity-100' : 'opacity-0'}`}>
                    {s.startingAt === 'Custom' ? 'Custom' : `From ${s.startingAt}`}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Right: Detail panel */}
            <div>
              <AnimatePresence mode="wait">
                {activeService && (
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                    className="bg-white/[0.03] border border-white/[0.07] rounded-3xl overflow-hidden"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img src={activeService.image} alt="" className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${activeService.gradient} opacity-30`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-6 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeService.gradient} flex items-center justify-center text-white text-xl`}>
                          {activeService.icon}
                        </div>
                        <div>
                          <h2 className="text-white font-black text-2xl">{activeService.title}</h2>
                          <p className="text-white/40 text-sm">{activeService.tagline}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-7 space-y-7">
                      {/* Description */}
                      <p className="text-white/60 leading-relaxed">{activeService.description}</p>

                      {/* What's included */}
                      <div>
                        <h4 className="text-white/30 text-xs uppercase tracking-widest mb-4">What's Included</h4>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {activeService.offerings.map(o => (
                            <div key={o} className="flex items-center gap-2 text-sm text-white/60">
                              <RiCheckLine className="text-violet-400 w-4 h-4 shrink-0" />
                              {o}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Process */}
                      <div>
                        <h4 className="text-white/30 text-xs uppercase tracking-widest mb-4">Our Process</h4>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                          {activeService.process.map((step, i) => (
                            <div key={step} className="flex items-center gap-2 shrink-0">
                              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/50 whitespace-nowrap">
                                <span className="w-4 h-4 rounded-full bg-violet-600/30 text-violet-400 text-[10px] flex items-center justify-center font-bold">{i + 1}</span>
                                {step}
                              </div>
                              {i < activeService.process.length - 1 && <div className="w-4 h-px bg-white/10 shrink-0" />}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Meta + CTA */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-white/[0.06]">
                        <div className="flex gap-6">
                          <div>
                            <p className="text-white/25 text-xs uppercase tracking-widest">Timeline</p>
                            <p className="text-white font-bold">{activeService.timeline}</p>
                          </div>
                          <div>
                            <p className="text-white/25 text-xs uppercase tracking-widest">Starting At</p>
                            <p className="text-white font-bold">{activeService.startingAt}</p>
                          </div>
                          <div>
                            <p className="text-white/25 text-xs uppercase tracking-widest">Case Study</p>
                            <p className="text-emerald-400 font-bold text-sm">{activeService.results}</p>
                          </div>
                        </div>
                        <Button variant="gradient" size="md" icon={<RiArrowRightLine />}>Get a Quote</Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why us ── */}
      <section className="py-24 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <SectionLabel className="mb-4 mx-auto">Why The7</SectionLabel>
          <motion.h2 {...fadeUp} className="text-4xl lg:text-5xl font-black text-white mb-14">
            What Sets Us <span className="gradient-text">Apart</span>
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { stars: 5, title: 'Strategy-Led Creativity', desc: 'Every design decision is anchored in business objectives. Beautiful and effective.' },
              { stars: 5, title: 'End-to-End Capability', desc: 'Strategy, design, and development under one roof. No hand-offs, no communication gaps.' },
              { stars: 5, title: 'Proven Track Record', desc: '200+ projects. 12+ awards. 98% client retention. Results speak louder than promises.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7 bg-white/[0.03] border border-white/[0.06] rounded-3xl hover:border-violet-500/20 transition-all"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(item.stars)].map((_, j) => <RiStarFill key={j} className="text-amber-400 w-4 h-4" />)}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
