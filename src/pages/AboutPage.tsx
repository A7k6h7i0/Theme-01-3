import { motion } from 'framer-motion'
import { RiAwardLine, RiGlobalLine, RiTeamLine, RiHeartLine,
  RiLinkedinFill, RiTwitterFill, RiArrowRightLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

const values = [
  { icon: <RiHeartLine />, title: 'Craft First', desc: 'We obsess over every detail. Mediocrity is never acceptable — every project gets our full creative energy.', gradient: 'from-pink-600 to-rose-600' },
  { icon: <RiGlobalLine />, title: 'Think Global', desc: 'Our work reaches audiences in 40+ countries. We design with cultural sensitivity and global ambition.', gradient: 'from-cyan-600 to-blue-600' },
  { icon: <RiTeamLine />, title: 'Collaborate Deep', desc: 'Our best work happens in partnership with clients. We treat every project as a shared creative journey.', gradient: 'from-violet-600 to-purple-600' },
  { icon: <RiAwardLine />, title: 'Raise the Bar', desc: 'We set new standards with every project. Award-winning work is our baseline, not our ceiling.', gradient: 'from-amber-500 to-orange-600' },
]

const milestones = [
  { year: '2014', title: 'Founded in Berlin', desc: 'Three designers with a vision: make the web beautiful.' },
  { year: '2016', title: 'First Major Award', desc: 'Awwwards Site of the Year. The world started paying attention.' },
  { year: '2018', title: 'Global Expansion', desc: 'Opened studios in New York, London, and Singapore.' },
  { year: '2020', title: 'Remote-First Culture', desc: 'Hired the world\'s best talent. Location became irrelevant.' },
  { year: '2022', title: 'Motion Studio Launch', desc: 'Dedicated 3D & motion team. Interactions became our signature.' },
  { year: '2026', title: 'Today & Beyond', desc: '200+ projects. 40+ countries. Still obsessed with craft.' },
]

const awards = [
  { name: 'Awwwards', title: 'Site of the Year', year: '2023', icon: '🏆' },
  { name: 'FWA', title: 'Award of Excellence', year: '2023', icon: '⭐' },
  { name: 'CSS Design Awards', title: 'Best Innovation', year: '2024', icon: '🎨' },
  { name: 'Webby Awards', title: 'Agency of the Year', year: '2024', icon: '🌐' },
  { name: 'D&AD', title: 'Wood Pencil — Digital', year: '2025', icon: '✏️' },
  { name: 'The One Show', title: 'Gold — UX Design', year: '2025', icon: '🥇' },
]

const team = [
  { name: 'Marcus Svensson', role: 'Founder & CEO', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80', bio: '15 years shaping digital culture. Former design lead at Figma.' },
  { name: 'Elena Kovács', role: 'Chief Creative Officer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', bio: 'Ex-Google. Believes great design changes how people feel.' },
  { name: 'Hiroshi Tanaka', role: 'CTO', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80', bio: '20 years engineering beautiful interfaces at scale.' },
  { name: 'Amara Osei', role: 'Head of Strategy', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', bio: 'Bridges brand psychology with digital performance.' },
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/15 blur-3xl" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-pink-600/10 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div {...fadeUp} className="mb-4"><SectionLabel className="mx-0">Our Story</SectionLabel></motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl sm:text-7xl lg:text-9xl font-black text-white leading-[0.88] tracking-tight mb-8 max-w-5xl"
          >
            We Build
            <br />
            <span className="gradient-text">Legends.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-white/40 text-xl max-w-2xl leading-relaxed mb-10"
          >
            Founded in 2014, The7 is an award-winning creative studio at the intersection of strategy,
            design, and technology. We transform ambitious brands into unforgettable digital experiences.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-10">
            {[['200+', 'Projects'], ['12', 'Awards'], ['40+', 'Countries'], ['98%', 'Retention']].map(([v, l]) => (
              <div key={l}>
                <div className="text-4xl font-black gradient-text-agency">{v}</div>
                <div className="text-white/30 text-sm uppercase tracking-widest mt-0.5">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Full-width image ── */}
      <section className="relative h-[60vh] overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&q=85"
          alt="Team at work"
          className="w-full h-full object-cover"
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-black/30 to-transparent" />
      </section>

      {/* ── Mission ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <SectionLabel className="mb-6">Our Mission</SectionLabel>
              <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
                Design Is Not
                <br />
                <span className="gradient-text">How It Looks</span>
              </h2>
              <p className="text-white/50 leading-relaxed text-lg mb-4">
                Steve Jobs said it best: design is how it works. We believe every pixel, every animation,
                every micro-interaction is an opportunity to make someone's life better.
              </p>
              <p className="text-white/40 leading-relaxed">
                Our mission is to help brands communicate at a level that transcends language —
                through visceral, emotional, and functional design that makes people stop, stare, and act.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {[
                'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&q=80',
                'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
                'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80',
                'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&q=80',
              ].map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`overflow-hidden rounded-2xl ${i === 1 || i === 2 ? 'mt-6' : ''}`}
                >
                  <motion.img src={src} alt="" className="w-full h-40 object-cover" whileHover={{ scale: 1.06 }} transition={{ duration: 0.4 }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel className="mb-4 mx-auto">Values</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-6xl font-black text-white">
              What We <span className="gradient-text">Stand For</span>
            </motion.h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-7 bg-white/[0.03] border border-white/[0.06] rounded-3xl hover:border-violet-500/30 transition-all group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${v.gradient} flex items-center justify-center text-white text-xl mb-5`}>{v.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel className="mb-4 mx-auto">Timeline</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-6xl font-black text-white">Our <span className="gradient-text">Journey</span></motion.h2>
          </div>
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600/60 via-pink-600/30 to-transparent" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 pl-16 relative"
                >
                  {/* Dot */}
                  <div className="absolute left-[19px] top-1.5 w-3 h-3 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 ring-4 ring-violet-600/20" />
                  <div>
                    <span className="text-violet-400 text-sm font-bold uppercase tracking-widest">{m.year}</span>
                    <h3 className="text-white font-bold text-xl mt-0.5 mb-1">{m.title}</h3>
                    <p className="text-white/40 text-sm">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Awards ── */}
      <section className="py-24 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel className="mb-4 mx-auto">Recognition</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-5xl font-black text-white">
              Award-<span className="gradient-text-agency">Winning</span> Work
            </motion.h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {awards.map((award, i) => (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl text-center hover:border-violet-500/30 transition-all"
              >
                <div className="text-3xl mb-3">{award.icon}</div>
                <p className="text-white font-bold text-sm mb-0.5">{award.name}</p>
                <p className="text-violet-400 text-xs font-medium mb-1">{award.title}</p>
                <p className="text-white/25 text-xs">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel className="mb-4 mx-auto">Leadership</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-5xl font-black text-white">
              The People Behind <span className="gradient-text">The Magic</span>
            </motion.h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30 rounded-3xl overflow-hidden transition-all"
              >
                <div className="relative h-52 overflow-hidden">
                  <motion.img src={member.avatar} alt={member.name} className="w-full h-full object-cover" whileHover={{ scale: 1.07 }} transition={{ duration: 0.5 }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                  <div className="absolute bottom-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    {[RiLinkedinFill, RiTwitterFill].map((Icon, j) => (
                      <button key={j} className="w-7 h-7 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20">
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold text-base mb-0.5">{member.name}</h3>
                  <p className="text-violet-400 text-xs font-semibold mb-2">{member.role}</p>
                  <p className="text-white/35 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 pb-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div {...fadeUp} className="p-12 bg-gradient-to-br from-violet-900/40 via-[#140d26] to-pink-900/30 border border-violet-500/20 rounded-[2.5rem]">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Ready to Create Together?</h2>
            <p className="text-white/40 mb-8">Join the 200+ brands that have trusted us with their digital identity.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="gradient" size="lg" icon={<RiArrowRightLine />}>Start a Project</Button>
              <Button variant="glass" size="lg">See Our Work</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
