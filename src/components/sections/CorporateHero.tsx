import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { RiArrowRightLine, RiShieldCheckLine, RiBarChartLine, RiTeamLine } from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const trustedBy = [
  { name: 'Microsoft', logo: 'M' },
  { name: 'Google', logo: 'G' },
  { name: 'Stripe', logo: 'S' },
  { name: 'Notion', logo: 'N' },
  { name: 'Figma', logo: 'F' },
  { name: 'Vercel', logo: 'V' },
]

const highlights = [
  { icon: <RiShieldCheckLine />, label: 'Enterprise Security', value: 'SOC 2 Certified' },
  { icon: <RiBarChartLine />, label: 'Performance', value: '99.99% Uptime' },
  { icon: <RiTeamLine />, label: 'Global Team', value: '40+ Countries' },
]

export function CorporateHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-cyan-100/30 blur-3xl" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full border border-blue-200/40"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/3 left-1/3 w-[200px] h-[200px] rounded-full border border-blue-200/20"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle, #94a3b8 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <Badge variant="default" dot className="bg-blue-50 text-blue-600 border-blue-200">
                Trusted by 10,000+ Businesses Worldwide
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.05] tracking-tight mb-6"
            >
              Scale Your Business
              <br />
              with{' '}
              <span className="relative">
                <span className="gradient-text-blue">Confidence</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  <path
                    d="M2 10 Q75 2 150 6 Q225 10 298 4"
                    stroke="url(#grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl"
            >
              Enterprise-grade solutions that drive measurable growth. Streamline operations,
              unlock insights, and accelerate your path to market leadership.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button variant="primary" size="lg" icon={<RiArrowRightLine />}>
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Schedule Demo
              </Button>
            </motion.div>

            {/* Trusted by logos */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-4 font-medium">Trusted by leading companies</p>
              <div className="flex items-center gap-5 flex-wrap">
                {trustedBy.map((brand, i) => (
                  <motion.div
                    key={brand.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                    title={brand.name}
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-500">
                      {brand.logo}
                    </div>
                    <span className="text-sm font-semibold hidden sm:block">{brand.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main dashboard mockup */}
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-blue-500/10 border border-slate-200/60 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4 flex items-center gap-3">
                <div className="flex gap-1.5">
                  {['bg-red-400', 'bg-yellow-400', 'bg-green-400'].map(c => (
                    <div key={c} className={`w-3 h-3 rounded-full ${c}`} />
                  ))}
                </div>
                <div className="flex-1 bg-white/20 rounded-lg h-6 mx-4" />
              </div>
              <div className="p-6">
                {/* Chart area */}
                <div className="mb-4">
                  <div className="flex items-end gap-2 h-32">
                    {[40, 65, 45, 80, 60, 90, 70, 95, 75, 85, 65, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-500"
                        style={{ height: `${h}%` }}
                        initial={{ scaleY: 0, originY: 1 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: 0.5 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                      />
                    ))}
                  </div>
                </div>
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Revenue', value: '$2.4M', up: true },
                    { label: 'Users', value: '48.2K', up: true },
                    { label: 'Churn', value: '1.2%', up: false },
                  ].map((s) => (
                    <div key={s.label} className="bg-slate-50 rounded-xl p-3">
                      <div className="text-xs text-slate-500 mb-1">{s.label}</div>
                      <div className="font-bold text-slate-900">{s.value}</div>
                      <div className={`text-xs mt-1 font-medium ${s.up ? 'text-emerald-600' : 'text-red-500'}`}>
                        {s.up ? '↑' : '↓'} {s.up ? '12.5%' : '0.8%'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating highlight cards */}
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                className="absolute bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-3 flex items-center gap-3"
                style={{
                  ...(i === 0 ? { top: '15%', left: '-12%' } : {}),
                  ...(i === 1 ? { bottom: '20%', left: '-8%' } : {}),
                  ...(i === 2 ? { top: '5%', right: '-5%' } : {}),
                }}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, scale: 1.03 }}
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-lg">
                  {h.icon}
                </div>
                <div>
                  <div className="text-xs text-slate-500">{h.label}</div>
                  <div className="text-sm font-bold text-slate-800">{h.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
