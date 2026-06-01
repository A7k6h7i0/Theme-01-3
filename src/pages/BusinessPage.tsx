import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { RiArrowRightLine, RiShieldCheckLine, RiBarChartLine, RiTeamLine,
  RiCloudLine, RiCodeBoxLine, RiGlobalLine, RiCheckLine, RiStarFill,
  RiArrowRightUpLine, RiPlayCircleLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const integrations = [
  { name: 'Salesforce', color: '#00A1E0' }, { name: 'Slack', color: '#4A154B' },
  { name: 'Jira', color: '#0052CC' }, { name: 'GitHub', color: '#24292F' },
  { name: 'Figma', color: '#F24E1E' }, { name: 'Notion', color: '#000000' },
  { name: 'Stripe', color: '#635BFF' }, { name: 'AWS', color: '#FF9900' },
]

const metrics = [
  { label: 'Revenue Growth', value: '+247%', period: 'Avg. client YoY' },
  { label: 'Time to Market', value: '3×', period: 'Faster than before' },
  { label: 'Cost Reduction', value: '40%', period: 'Avg. operational savings' },
  { label: 'Global Uptime', value: '99.99%', period: 'SLA guarantee' },
]

const solutions = [
  {
    icon: <RiCloudLine />,
    title: 'Cloud Infrastructure',
    description: 'Multi-region cloud architecture on AWS, Azure, and GCP. Auto-scaling, disaster recovery, and 99.99% uptime SLA.',
    features: ['Multi-region deployment', 'Auto-scaling groups', '99.99% uptime SLA', 'Disaster recovery'],
    badge: 'Popular',
  },
  {
    icon: <RiBarChartLine />,
    title: 'Business Intelligence',
    description: 'Real-time analytics dashboards and predictive AI models that turn raw data into revenue-generating insights.',
    features: ['Real-time dashboards', 'Predictive AI models', 'Custom KPI tracking', 'Executive reporting'],
    badge: 'New',
  },
  {
    icon: <RiShieldCheckLine />,
    title: 'Security & Compliance',
    description: 'Enterprise-grade security with SOC 2 Type II, ISO 27001, GDPR, and HIPAA compliance frameworks.',
    features: ['SOC 2 Type II certified', 'GDPR compliant', 'Zero-trust architecture', 'Continuous monitoring'],
    badge: null,
  },
  {
    icon: <RiGlobalLine />,
    title: 'Global Integrations',
    description: '200+ pre-built integrations with all major business tools. Connect your entire stack in minutes, not months.',
    features: ['200+ integrations', 'Custom API connectors', 'Webhook management', 'Real-time sync'],
    badge: null,
  },
]

const trustedBy = [
  { name: 'Microsoft', employees: '220,000 employees', logo: 'M' },
  { name: 'Google', employees: '190,000 employees', logo: 'G' },
  { name: 'Stripe', employees: '8,000 employees', logo: 'S' },
  { name: 'Notion', employees: '600 employees', logo: 'N' },
  { name: 'Figma', employees: '1,000 employees', logo: 'F' },
  { name: 'Linear', employees: '50 employees', logo: 'L' },
]

const testimonials = [
  { name: 'David Park', role: 'CTO, FinTech Global', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', quote: 'We moved our entire infrastructure in 6 weeks with zero downtime. Unprecedented.' },
  { name: 'Lisa Chen', role: 'COO, MedTech Corp', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', quote: 'The HIPAA compliance framework alone saved us $2M in consulting fees.' },
  { name: 'James Mueller', role: 'VP Engineering, AutoScale', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', quote: 'Our deployment frequency went from monthly to daily. Game-changing velocity.' },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function BusinessPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-cyan-50/20">
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-cyan-100/40 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
                <Badge variant="default" dot className="bg-blue-50 text-blue-600 border-blue-200 text-sm px-4 py-2">
                  Trusted by 10,000+ businesses worldwide
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.0] tracking-tight mb-6"
              >
                The Enterprise
                <br />
                Platform Built
                <br />
                for <span className="gradient-text-blue">Scale</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-slate-600 text-lg leading-relaxed mb-8 max-w-lg"
              >
                From Series A to Fortune 500, our platform grows with you. Enterprise security,
                global infrastructure, and integrations with every tool your team relies on.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Button variant="primary" size="lg" icon={<RiArrowRightLine />}>
                  Start Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  icon={<RiPlayCircleLine />}
                  iconPosition="left"
                  className="border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  Watch Demo
                </Button>
              </motion.div>

              {/* Trust badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="flex items-center gap-3 flex-wrap">
                {['SOC 2', 'GDPR', 'ISO 27001', 'HIPAA'].map(badge => (
                  <span key={badge} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-500 text-xs font-semibold shadow-sm">
                    <RiShieldCheckLine className="text-emerald-500 w-3.5 h-3.5" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="relative"
            >
              <div className="relative bg-white rounded-3xl shadow-2xl shadow-blue-500/10 border border-slate-200/80 overflow-hidden">
                {/* Browser chrome */}
                <div className="bg-slate-900 px-5 py-3 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {['bg-red-400', 'bg-yellow-400', 'bg-green-400'].map(c => <div key={c} className={`w-3 h-3 rounded-full ${c}`} />)}
                  </div>
                  <div className="flex-1 bg-slate-800 rounded-md h-6 mx-2 flex items-center px-3">
                    <span className="text-slate-500 text-xs">app.the7.io/dashboard</span>
                  </div>
                  <div className="flex gap-2">
                    {['bg-slate-700', 'bg-slate-700'].map((c, i) => <div key={i} className={`w-6 h-6 ${c} rounded-md`} />)}
                  </div>
                </div>

                <div className="p-5">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-slate-900 font-bold">Good morning, David 👋</p>
                      <p className="text-slate-400 text-xs">Your metrics are trending up</p>
                    </div>
                    <Badge variant="default" dot className="bg-emerald-50 text-emerald-600 border-emerald-200">All systems operational</Badge>
                  </div>

                  {/* KPI row */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {[
                      { label: 'MRR', value: '$284K', change: '+12.4%', up: true },
                      { label: 'Active Users', value: '48.2K', change: '+8.1%', up: true },
                      { label: 'Churn Rate', value: '1.2%', change: '-0.3%', up: false },
                    ].map(kpi => (
                      <div key={kpi.label} className="bg-slate-50 rounded-2xl p-3">
                        <p className="text-slate-400 text-xs mb-1">{kpi.label}</p>
                        <p className="text-slate-900 font-black text-lg">{kpi.value}</p>
                        <p className={`text-xs font-semibold ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>{kpi.change}</p>
                      </div>
                    ))}
                  </div>

                  {/* Chart */}
                  <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-slate-700 font-semibold text-sm">Revenue Overview</p>
                      <span className="text-xs text-slate-400">Last 12 months</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-20">
                      {[35, 48, 42, 65, 58, 72, 68, 85, 79, 92, 88, 100].map((h, i) => (
                        <motion.div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-500"
                          style={{ height: `${h}%` }}
                          initial={{ scaleY: 0, originY: 1 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: 0.7 + i * 0.04, duration: 0.4, ease: 'easeOut' }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Recent activity */}
                  <div className="space-y-2">
                    {[
                      { dot: 'bg-emerald-400', msg: 'Enterprise plan activated · Acme Corp', time: '2m ago' },
                      { dot: 'bg-blue-400', msg: 'New integration: Salesforce connected', time: '15m ago' },
                      { dot: 'bg-violet-400', msg: 'Security scan completed · 0 issues', time: '1h ago' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 py-1.5">
                        <div className={`w-2 h-2 rounded-full ${item.dot} shrink-0`} />
                        <p className="text-slate-600 text-xs flex-1">{item.msg}</p>
                        <p className="text-slate-400 text-xs">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              {[
                { label: 'Uptime', value: '99.99%', icon: <RiShieldCheckLine />, top: '10%', left: '-14%', color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Team Members', value: '2,400+', icon: <RiTeamLine />, bottom: '15%', right: '-10%', color: 'text-blue-600 bg-blue-50' },
              ].map((card, i) => (
                <motion.div
                  key={card.label}
                  className="absolute bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3"
                  style={{ top: card.top, left: card.left, bottom: card.bottom, right: card.right }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.2 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  animate-custom={{ y: [0, -6, 0] }}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${card.color}`}>{card.icon}</div>
                  <div>
                    <p className="text-slate-400 text-xs">{card.label}</p>
                    <p className="text-slate-900 font-black text-sm">{card.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Metrics ── */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-black gradient-text-blue mb-1">{m.value}</p>
                <p className="text-white font-semibold">{m.label}</p>
                <p className="text-white/40 text-xs">{m.period}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solutions ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel dark={false} className="mb-4 mx-auto">Solutions</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-5xl font-black text-slate-900">
              Built for <span className="gradient-text-blue">Every Scale</span>
            </motion.h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative p-7 bg-slate-50 border border-slate-200 hover:border-blue-200 hover:shadow-lg rounded-3xl transition-all group"
              >
                {s.badge && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">{s.badge}</span>
                )}
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl mb-5 group-hover:bg-blue-700 transition-colors">{s.icon}</div>
                <h3 className="text-slate-900 font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.description}</p>
                <ul className="space-y-1.5">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                      <RiCheckLine className="text-blue-500 w-3.5 h-3.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <SectionLabel dark={false} className="mb-4 mx-auto">Integrations</SectionLabel>
          <motion.h2 {...fadeUp} className="text-4xl font-black text-slate-900 mb-12">
            Works With Your <span className="gradient-text-blue">Entire Stack</span>
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((intg, i) => (
              <motion.div
                key={intg.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-black text-sm" style={{ background: intg.color }}>{intg.name[0]}</div>
                <span className="text-slate-700 font-semibold text-sm">{intg.name}</span>
                <RiArrowRightUpLine className="text-slate-300 w-3.5 h-3.5" />
              </motion.div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm mt-6"
          >
            + 192 more integrations available
          </motion.p>
        </div>
      </section>

      {/* ── Trusted by ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Trusted by industry leaders</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {trustedBy.map((company, i) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex flex-col items-center p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-100 hover:bg-blue-50/30 transition-all cursor-pointer text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center font-black text-slate-500 text-lg mb-2">{company.logo}</div>
                <p className="text-slate-700 font-bold text-sm">{company.name}</p>
                <p className="text-slate-400 text-xs mt-0.5">{company.employees}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <SectionLabel className="mb-4 mx-auto">Customer Stories</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl font-black text-white">
              Loved by <span className="gradient-text-blue">Engineering Teams</span>
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-7 hover:border-blue-500/30 transition-all"
                whileHover={{ y: -5 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <RiStarFill key={j} className="text-amber-400 w-4 h-4" />)}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Start Your Free 14-Day Trial</h2>
            <p className="text-blue-100 text-lg mb-10">No credit card required. Full access from day one. Cancel anytime.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="xl" icon={<RiArrowRightLine />} className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl shadow-black/20">
                Start Free Trial
              </Button>
              <Button variant="glass" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Talk to Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
