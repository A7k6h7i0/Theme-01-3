import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  RiArrowRightLine, RiCheckLine, RiStarFill, RiHeartLine,
  RiDownloadLine, RiShareLine, RiEditLine, RiDeleteBinLine,
  RiSendPlaneLine, RiSearchLine, RiNotificationLine, RiSettings3Line,
} from 'react-icons/ri'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SectionLabel } from '@/components/ui/SectionLabel'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

function ComponentCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div {...fadeUp} className="bg-white/[0.03] border border-white/[0.07] rounded-3xl p-7">
      <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
        <span className="w-1 h-4 bg-violet-500 rounded-full" />
        {title}
      </p>
      {children}
    </motion.div>
  )
}

const avatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
]

export function ComponentsPage() {
  const [toggle1, setToggle1] = useState(true)
  const [toggle2, setToggle2] = useState(false)
  const [progress, setProgress] = useState(68)
  const [inputVal, setInputVal] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [rating, setRating] = useState(4)

  const tabs = ['Overview', 'Analytics', 'Settings', 'Team']

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div {...fadeUp} className="text-center mb-20">
          <SectionLabel className="mb-4 mx-auto">UI Library</SectionLabel>
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-4">
            Component <span className="gradient-text">Showcase</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Every building block of The7 design system. Fully typed, animated, and ready to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* ── BUTTONS ── */}
          <ComponentCard title="Buttons">
            <div className="flex flex-wrap gap-3">
              <Button variant="gradient" size="sm" icon={<RiArrowRightLine />}>Gradient</Button>
              <Button variant="primary" size="sm">Primary</Button>
              <Button variant="glass" size="sm">Glass</Button>
              <Button variant="outline" size="sm">Outline</Button>
              <Button variant="ghost" size="sm" className="text-white/60">Ghost</Button>
              <Button variant="primary" size="sm" loading>Loading</Button>
            </div>
          </ComponentCard>

          {/* ── BADGES ── */}
          <ComponentCard title="Badges & Labels">
            <div className="flex flex-wrap gap-2">
              <Badge variant="gradient" dot>Live Preview</Badge>
              <Badge variant="default" dot>In Progress</Badge>
              <Badge variant="glass">Glass Tag</Badge>
              <Badge variant="outline" className="border-violet-500 text-violet-400">Outline</Badge>
              <Badge variant="gradient" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                Success
              </Badge>
              <Badge variant="gradient" className="bg-red-500/10 text-red-400 border-red-500/20">
                Error
              </Badge>
              <Badge variant="gradient" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
                Warning
              </Badge>
            </div>
          </ComponentCard>

          {/* ── TOGGLE ── */}
          <ComponentCard title="Toggles & Checkboxes">
            <div className="space-y-5">
              {[
                { label: 'Dark mode', state: toggle1, setState: setToggle1 },
                { label: 'Notifications', state: toggle2, setState: setToggle2 },
              ].map(({ label, state, setState }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">{label}</span>
                  <button
                    onClick={() => setState(!state)}
                    className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${state ? 'bg-violet-600' : 'bg-white/10'}`}
                  >
                    <motion.div
                      className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow"
                      animate={{ x: state ? 24 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              ))}
              <div className="flex flex-wrap gap-3 pt-1">
                {['Design', 'Code', 'Motion', 'Brand'].map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-4 h-4 rounded border border-violet-500/40 bg-violet-600/20 flex items-center justify-center group-hover:bg-violet-600/40 transition-colors">
                      <RiCheckLine className="text-violet-400 w-3 h-3" />
                    </div>
                    <span className="text-white/50 text-xs">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </ComponentCard>

          {/* ── PROGRESS ── */}
          <ComponentCard title="Progress & Stats">
            <div className="space-y-5">
              {[
                { label: 'Design', pct: 92, color: 'from-violet-600 to-pink-600' },
                { label: 'Development', pct: 78, color: 'from-cyan-500 to-blue-600' },
                { label: 'Marketing', pct: 55, color: 'from-amber-500 to-orange-500' },
              ].map(({ label, pct, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs text-white/40 mb-1.5">
                    <span>{label}</span><span>{pct}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    />
                  </div>
                </div>
              ))}
              {/* Circular */}
              <div className="flex items-center gap-4 pt-1">
                {[
                  { pct: 72, color: '#7c3aed', label: 'Design' },
                  { pct: 89, color: '#06b6d4', label: 'Dev' },
                  { pct: 61, color: '#f59e0b', label: 'Growth' },
                ].map(({ pct, color, label }) => {
                  const r = 22, circ = 2 * Math.PI * r
                  return (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <svg width="56" height="56">
                        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                        <motion.circle
                          cx="28" cy="28" r={r}
                          fill="none" stroke={color} strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={circ}
                          initial={{ strokeDashoffset: circ }}
                          whileInView={{ strokeDashoffset: circ * (1 - pct / 100) }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                          transform="rotate(-90 28 28)"
                        />
                        <text x="28" y="33" textAnchor="middle" fontSize="10" fill="white" fontWeight="700">{pct}%</text>
                      </svg>
                      <span className="text-white/30 text-[10px]">{label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </ComponentCard>

          {/* ── TABS ── */}
          <ComponentCard title="Tabs & Navigation">
            <div className="p-1 bg-white/5 rounded-xl flex mb-4">
              {tabs.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(i)}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all relative ${
                    activeTab === i ? 'text-white' : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {activeTab === i && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute inset-0 bg-violet-600 rounded-lg"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              ))}
            </div>
            <div className="text-white/40 text-sm bg-white/[0.02] rounded-xl p-4 min-h-[56px] flex items-center">
              Content for <span className="text-violet-400 mx-1 font-semibold">{tabs[activeTab]}</span> tab
            </div>
          </ComponentCard>

          {/* ── INPUTS ── */}
          <ComponentCard title="Form Inputs">
            <div className="space-y-3">
              <div className="relative">
                <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                <input
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Search components..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] transition-all"
                />
              </div>
              <textarea
                placeholder="Write a message..."
                rows={3}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 resize-none transition-all"
              />
              <div className="flex gap-2">
                <select className="flex-1 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm focus:outline-none focus:border-violet-500/50 transition-all">
                  <option>Select category</option>
                  <option>Design</option>
                  <option>Development</option>
                </select>
                <Button variant="gradient" size="sm" icon={<RiSendPlaneLine />}>Send</Button>
              </div>
            </div>
          </ComponentCard>

          {/* ── CARDS ── */}
          <ComponentCard title="Card Variants">
            <div className="space-y-3">
              {/* Glass card */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3 hover:bg-white/[0.07] transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center text-white text-sm font-bold">A</div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold">Glass Card</p>
                  <p className="text-white/40 text-xs">Frosted glass aesthetic</p>
                </div>
                <Badge variant="gradient" dot>Live</Badge>
              </div>
              {/* Gradient border */}
              <div className="relative p-[1px] rounded-2xl" style={{ background: 'linear-gradient(135deg, #7c3aed, #db2777, #f59e0b)' }}>
                <div className="bg-[#0d0d14] rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-sm font-bold">G</div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold">Gradient Border</p>
                    <p className="text-white/40 text-xs">Rainbow outline effect</p>
                  </div>
                </div>
              </div>
              {/* Stat card */}
              <div className="p-4 bg-gradient-to-br from-violet-600/15 to-pink-600/10 border border-violet-500/20 rounded-2xl flex items-center gap-3">
                <div>
                  <p className="text-3xl font-black text-white">$24.8K</p>
                  <p className="text-white/40 text-xs">Monthly Revenue</p>
                </div>
                <div className="ml-auto flex flex-col items-end">
                  <span className="text-emerald-400 text-sm font-bold">+18.2%</span>
                  <span className="text-white/30 text-xs">vs last month</span>
                </div>
              </div>
            </div>
          </ComponentCard>

          {/* ── AVATARS ── */}
          <ComponentCard title="Avatars & User Presence">
            <div className="space-y-5">
              {/* Stacked */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {avatars.map((src, i) => (
                    <img key={i} src={src} className="w-10 h-10 rounded-full border-2 border-[#0d0d14] object-cover" alt="" />
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-[#0d0d14] bg-violet-600 flex items-center justify-center text-white text-xs font-bold">+9</div>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">12 contributors</p>
                  <p className="text-white/30 text-xs">3 online now</p>
                </div>
              </div>
              {/* Sizes */}
              <div className="flex items-end gap-3">
                {['w-7 h-7', 'w-9 h-9', 'w-12 h-12', 'w-16 h-16'].map((size, i) => (
                  <div key={size} className="relative">
                    <img src={avatars[i % 3]} className={`${size} rounded-full object-cover`} alt="" />
                    {i > 1 && <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0d0d14]" />}
                  </div>
                ))}
              </div>
              {/* Profile card */}
              <div className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-2xl">
                <img src={avatars[0]} className="w-11 h-11 rounded-xl object-cover" alt="" />
                <div className="flex-1">
                  <p className="text-white text-sm font-bold">Sarah Chen</p>
                  <p className="text-white/30 text-xs">@sarahchen · Design Lead</p>
                </div>
                <Button variant="glass" size="sm" className="text-xs">Follow</Button>
              </div>
            </div>
          </ComponentCard>

          {/* ── RATING ── */}
          <ComponentCard title="Ratings & Reviews">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-black text-white">4.9</span>
                <div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} onClick={() => setRating(s)}>
                        <RiStarFill className={`w-5 h-5 transition-colors ${s <= rating ? 'text-amber-400' : 'text-white/20'}`} />
                      </button>
                    ))}
                  </div>
                  <p className="text-white/30 text-xs mt-0.5">Based on 1,248 reviews</p>
                </div>
              </div>
              {[
                { stars: 5, pct: 82 },
                { stars: 4, pct: 12 },
                { stars: 3, pct: 4 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 1 },
              ].map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-2 text-xs text-white/40">
                  <span className="w-3">{stars}</span>
                  <RiStarFill className="text-amber-400/60 w-3 h-3" />
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-amber-400 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    />
                  </div>
                  <span className="w-7 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </ComponentCard>

          {/* ── NOTIFICATIONS ── */}
          <ComponentCard title="Notifications & Alerts">
            <div className="space-y-2.5">
              {[
                { type: 'success', icon: <RiCheckLine />, msg: 'Project successfully launched!', color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' },
                { type: 'warning', icon: <RiNotificationLine />, msg: 'Storage limit at 80% capacity', color: 'border-amber-500/30 bg-amber-500/5 text-amber-400' },
                { type: 'error', icon: <RiDeleteBinLine />, msg: 'Deploy failed. Check logs.', color: 'border-red-500/30 bg-red-500/5 text-red-400' },
                { type: 'info', icon: <RiSettings3Line />, msg: '3 team members waiting for review', color: 'border-blue-500/30 bg-blue-500/5 text-blue-400' },
              ].map(({ icon, msg, color }) => (
                <div key={msg} className={`flex items-center gap-3 p-3 rounded-xl border text-sm ${color}`}>
                  <span className="text-base shrink-0">{icon}</span>
                  <span className="flex-1 text-white/70 text-xs">{msg}</span>
                </div>
              ))}
            </div>
          </ComponentCard>

          {/* ── PRICING CARD MINI ── */}
          <ComponentCard title="Pricing Card">
            <div className="relative p-[1px] rounded-2xl" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(219,39,119,0.3))' }}>
              <div className="bg-[#0d0d14] rounded-2xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Growth Plan</p>
                    <p className="text-4xl font-black text-white">$89<span className="text-lg text-white/30">/mo</span></p>
                  </div>
                  <Badge variant="gradient" dot>Popular</Badge>
                </div>
                <ul className="space-y-2 mb-5">
                  {['25 team members', '100GB storage', 'Advanced analytics', 'Priority support'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/50">
                      <RiCheckLine className="text-violet-400 w-4 h-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant="gradient" className="w-full">Get Started</Button>
              </div>
            </div>
          </ComponentCard>

          {/* ── ACTION BUTTONS ── */}
          <ComponentCard title="Icon Actions & FABs">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: <RiHeartLine />, label: 'Like', color: 'text-red-400 hover:bg-red-400/10 border-red-400/20' },
                  { icon: <RiShareLine />, label: 'Share', color: 'text-blue-400 hover:bg-blue-400/10 border-blue-400/20' },
                  { icon: <RiDownloadLine />, label: 'Download', color: 'text-emerald-400 hover:bg-emerald-400/10 border-emerald-400/20' },
                  { icon: <RiEditLine />, label: 'Edit', color: 'text-amber-400 hover:bg-amber-400/10 border-amber-400/20' },
                ].map(({ icon, label, color }) => (
                  <motion.button
                    key={label}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${color}`}
                  >
                    {icon}
                    {label}
                  </motion.button>
                ))}
              </div>
              {/* FAB */}
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  className="w-12 h-12 bg-gradient-to-br from-violet-600 to-pink-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-violet-500/30 text-xl"
                >
                  +
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all"
                >
                  <RiSettings3Line className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="relative w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all"
                >
                  <RiNotificationLine className="w-5 h-5" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">3</span>
                </motion.button>
              </div>
            </div>
          </ComponentCard>

        </div>
      </div>
    </div>
  )
}
