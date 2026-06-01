import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCheckLine, RiCloseLine, RiArrowRightLine, RiQuestionLine, RiStarFill, RiShieldCheckLine, RiCustomerService2Line } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

type BillingPeriod = 'monthly' | 'annual' | 'project'

const plans = [
  {
    name: 'Starter',
    tagline: 'For small teams getting started',
    price: { monthly: 49, annual: 33, project: null },
    highlight: false,
    gradient: 'from-slate-700 to-slate-600',
    badge: null,
    features: {
      included: [
        '1 active project',
        'Up to 5 team members',
        'Brand identity design',
        'Basic web design (5 pages)',
        '2 revision rounds',
        'Source files delivery',
        'Email support',
        '30-day post-launch support',
      ],
      excluded: [
        'Custom development',
        'Motion design',
        'Strategy workshop',
        'Priority support',
        'Dedicated account manager',
      ],
    },
    cta: 'Start Free Trial',
    ctaVariant: 'glass' as const,
    popular: false,
  },
  {
    name: 'Growth',
    tagline: 'For growing businesses ready to scale',
    price: { monthly: 149, annual: 99, project: null },
    highlight: true,
    gradient: 'from-violet-600 to-pink-600',
    badge: 'Most Popular',
    features: {
      included: [
        '3 concurrent projects',
        'Up to 20 team members',
        'Full brand identity system',
        'Full website design & development',
        'Unlimited revisions',
        'Source files + style guide',
        'Motion & animations included',
        'Priority email & Slack support',
        'Quarterly strategy sessions',
        'Dedicated account manager',
      ],
      excluded: [
        'White-label services',
        'Custom enterprise integrations',
      ],
    },
    cta: 'Get Started',
    ctaVariant: 'gradient' as const,
    popular: true,
  },
  {
    name: 'Enterprise',
    tagline: 'For large organizations with complex needs',
    price: { monthly: 499, annual: 349, project: null },
    highlight: false,
    gradient: 'from-amber-500 to-orange-600',
    badge: 'Best Value',
    features: {
      included: [
        'Unlimited active projects',
        'Unlimited team members',
        'Full service suite',
        'Custom web applications',
        'Dedicated design team',
        'Embedded engineering support',
        'White-label services',
        'Custom enterprise integrations',
        '24/7 dedicated support',
        'SLA guarantees',
        'Weekly executive reports',
        'On-site workshops available',
      ],
      excluded: [],
    },
    cta: 'Contact Sales',
    ctaVariant: 'outline' as const,
    popular: false,
  },
]

const projectPackages = [
  { name: 'Brand Starter', includes: ['Logo + visual identity', 'Brand guidelines', '3 revision rounds'], price: '$4,500', timeline: '3 weeks' },
  { name: 'Website Launch', includes: ['Up to 8 pages', 'React development', 'CMS setup', 'SEO foundations'], price: '$12,000', timeline: '6 weeks' },
  { name: 'Full Brand + Web', includes: ['Complete brand identity', 'Full website design & dev', 'Motion & animations'], price: '$24,000', timeline: '12 weeks', popular: true },
  { name: 'Enterprise Suite', includes: ['Everything in Full Brand + Web', 'Strategy workshop', 'Ongoing support (3mo)'], price: 'From $45,000', timeline: 'Custom' },
]

const faqs = [
  { q: 'Can I switch plans at any time?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.' },
  { q: 'Do you offer refunds?', a: 'We offer a 14-day money-back guarantee on all plans. For project-based work, we refund if we can\'t start within the agreed timeline.' },
  { q: 'What is included in "unlimited revisions"?', a: 'Unlimited revisions means we iterate until you\'re genuinely thrilled with the result. We don\'t clock-watch on revisions within scope.' },
  { q: 'How do project packages differ from subscriptions?', a: 'Project packages are one-time engagements for specific deliverables. Subscriptions are retainer-based ongoing partnerships.' },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>('annual')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 flex justify-center">
            <SectionLabel>Pricing</SectionLabel>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6">
            Simple, <span className="gradient-text">Honest</span> Pricing
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-white/40 text-xl leading-relaxed mb-10">
            No hidden fees. No surprise invoices. Just straightforward value that grows with you.
          </motion.p>

          {/* Billing toggle */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-xl">
            {(['monthly', 'annual', 'project'] as BillingPeriod[]).map(period => (
              <button
                key={period}
                onClick={() => setBilling(period)}
                className={`relative px-5 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${
                  billing === period ? 'text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {billing === period && (
                  <motion.div layoutId="billing-tab" className="absolute inset-0 bg-violet-600 rounded-lg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
                <span className="relative z-10">{period}</span>
                {period === 'annual' && billing !== 'annual' && (
                  <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold rounded-full">-33%</span>
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Plans ── */}
      <AnimatePresence mode="wait">
        {billing !== 'project' ? (
          <motion.section
            key="plans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pb-16"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan, i) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative rounded-3xl p-8 transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-b from-violet-600/20 to-pink-600/10 border-2 border-violet-500/50 scale-105'
                        : 'bg-white/[0.03] border border-white/[0.07] hover:border-white/20'
                    }`}
                    whileHover={{ y: plan.popular ? -4 : -6 }}
                  >
                    {plan.badge && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white text-xs font-bold flex items-center gap-1.5">
                        <RiStarFill className="w-3 h-3" />
                        {plan.badge}
                      </div>
                    )}

                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r ${plan.gradient} bg-opacity-20 mb-4`}>
                      <span className="text-white font-black text-sm">{plan.name}</span>
                    </div>

                    <p className="text-white/40 text-sm mb-5">{plan.tagline}</p>

                    <div className="flex items-end gap-1 mb-6">
                      <span className="text-6xl font-black text-white">
                        ${billing === 'annual' ? plan.price.annual : plan.price.monthly}
                      </span>
                      <span className="text-white/30 mb-2 text-sm">/mo</span>
                    </div>

                    {billing === 'annual' && (
                      <p className="text-emerald-400 text-xs mb-5 font-medium">
                        Save ${((plan.price.monthly - plan.price.annual) * 12).toLocaleString()}/year
                      </p>
                    )}

                    <Button
                      variant={plan.ctaVariant === 'glass' ? 'glass' : plan.ctaVariant === 'gradient' ? 'gradient' : 'outline'}
                      className="w-full mb-8"
                      icon={<RiArrowRightLine />}
                    >
                      {plan.cta}
                    </Button>

                    <div className="space-y-2.5">
                      {plan.features.included.map(f => (
                        <div key={f} className="flex items-center gap-2.5 text-sm text-white/60">
                          <RiCheckLine className="text-violet-400 w-4 h-4 shrink-0" />
                          {f}
                        </div>
                      ))}
                      {plan.features.excluded.map(f => (
                        <div key={f} className="flex items-center gap-2.5 text-sm text-white/20">
                          <RiCloseLine className="text-white/20 w-4 h-4 shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="projects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pb-16"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {projectPackages.map((pkg, i) => (
                  <motion.div
                    key={pkg.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    className={`relative p-7 rounded-3xl transition-all ${
                      pkg.popular
                        ? 'bg-gradient-to-b from-violet-600/15 to-pink-600/10 border-2 border-violet-500/40'
                        : 'bg-white/[0.03] border border-white/[0.07] hover:border-white/15'
                    }`}
                  >
                    {pkg.popular && (
                      <Badge variant="gradient" dot className="absolute -top-3 left-1/2 -translate-x-1/2">Best Value</Badge>
                    )}
                    <h3 className="text-white font-black text-xl mb-1">{pkg.name}</h3>
                    <p className="text-3xl font-black text-white mb-1">{pkg.price}</p>
                    <p className="text-white/30 text-xs mb-5">{pkg.timeline} timeline</p>
                    <div className="space-y-2 mb-6">
                      {pkg.includes.map(inc => (
                        <div key={inc} className="flex items-start gap-2 text-sm text-white/50">
                          <RiCheckLine className="text-violet-400 w-4 h-4 shrink-0 mt-0.5" />
                          {inc}
                        </div>
                      ))}
                    </div>
                    <Button variant={pkg.popular ? 'gradient' : 'glass'} className="w-full">Get Started</Button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Trust signals ── */}
      <section className="py-16 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: <RiShieldCheckLine />, title: '14-Day Money Back', desc: 'Try risk-free. Not satisfied? Full refund, no questions asked.' },
              { icon: <RiCustomerService2Line />, title: 'Dedicated Support', desc: 'Real humans who know your project. Slack, email, or video — you choose.' },
              { icon: <RiStarFill />, title: '4.9★ Average Rating', desc: '1,248 verified reviews from clients across 40+ countries.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 bg-white/[0.02] border border-white/[0.05] rounded-2xl"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 text-xl shrink-0">{item.icon}</div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-0.5">{item.title}</h4>
                  <p className="text-white/35 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionLabel className="mb-4 mx-auto">FAQ</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl font-black text-white">Pricing <span className="gradient-text">FAQs</span></motion.h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden"
              >
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left">
                  <span className="text-white font-semibold text-sm">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-white/50 shrink-0"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-white/45 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
