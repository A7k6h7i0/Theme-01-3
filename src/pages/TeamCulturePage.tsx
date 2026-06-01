import { useState } from 'react'
import { motion } from 'framer-motion'
import { RiLinkedinFill, RiTwitterFill, RiDribbbleFill, RiGithubFill,
  RiMapPinLine, RiTeamLine, RiHeartLine, RiCupLine, RiPlantLine, RiMusicLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const departments = ['All', 'Design', 'Engineering', 'Strategy', 'Motion', 'Leadership']

const members = [
  { name: 'Marcus Svensson', role: 'Founder & CEO', dept: 'Leadership', location: 'Berlin, DE', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80', skills: ['Strategy', 'Vision', 'Culture'], bio: 'Former design lead at Figma. Built The7 from a 3-person studio to a 60-person global agency.', gradient: 'from-violet-600 to-pink-600', open: true },
  { name: 'Elena Kovács', role: 'Chief Creative Officer', dept: 'Leadership', location: 'London, UK', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80', skills: ['Brand', 'Art Direction', 'Systems'], bio: 'Ex-Google. 3x Awwwards winner. Transforms brands through obsessive visual storytelling.', gradient: 'from-pink-600 to-amber-500', open: false },
  { name: 'Hiroshi Tanaka', role: 'CTO', dept: 'Engineering', location: 'Tokyo, JP', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80', skills: ['React', 'Three.js', 'Performance'], bio: '20 years engineering experiences that defy what\'s technically possible.', gradient: 'from-cyan-600 to-blue-600', open: false },
  { name: 'Amara Osei', role: 'Head of Strategy', dept: 'Strategy', location: 'New York, US', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80', skills: ['Brand Strategy', 'Research', 'GTM'], bio: 'Bridges deep human insight with digital strategy to create brands that last.', gradient: 'from-emerald-600 to-teal-600', open: true },
  { name: 'Kai Larsson', role: 'Lead Motion Designer', dept: 'Motion', location: 'Stockholm, SE', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80', skills: ['GSAP', 'After Effects', '3D'], bio: 'Makes interfaces breathe. Every animation is a micro-story waiting to be told.', gradient: 'from-amber-500 to-orange-600', open: false },
  { name: 'Yuki Nakamura', role: 'Senior Designer', dept: 'Design', location: 'Osaka, JP', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80', skills: ['Product Design', 'Figma', 'Prototyping'], bio: 'Obsessed with the perfect type scale and the pixel nobody else notices.', gradient: 'from-rose-500 to-pink-600', open: true },
  { name: 'Carlos Mendez', role: 'Full-Stack Engineer', dept: 'Engineering', location: 'Mexico City, MX', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80', skills: ['Next.js', 'Node.js', 'AWS'], bio: 'Writes code like poetry. Fast, readable, and elegant by default.', gradient: 'from-indigo-600 to-violet-600', open: false },
  { name: 'Sophie Laurent', role: 'Brand Strategist', dept: 'Strategy', location: 'Paris, FR', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80', skills: ['Naming', 'Positioning', 'Narrative'], bio: 'Helps brands find their true voice — then amplify it to the world.', gradient: 'from-violet-600 to-cyan-500', open: true },
]

const perks = [
  { icon: <RiHeartLine />, title: 'Health & Wellbeing', desc: 'Premium health insurance, mental wellness support, and meditation app subscriptions.' },
  { icon: <RiCupLine />, title: 'Remote-First', desc: 'Work from anywhere. Quarterly team retreats to connect in-person around the world.' },
  { icon: <RiPlantLine />, title: 'Growth Budget', desc: '$3,000/year for learning — courses, books, conferences, anything that helps you grow.' },
  { icon: <RiTeamLine />, title: 'Small Teams', desc: 'No corporate politics. Small, empowered teams where your work visibly shapes outcomes.' },
  { icon: <RiMusicLine />, title: 'Creative Freedom', desc: '20% time for passion projects and exploring ideas that excite you.' },
  { icon: <RiMapPinLine />, title: '40+ Countries', desc: 'A genuinely global team — different perspectives that make our work richer.' },
]

const cultureImages = [
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&q=80',
]

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } }

export function TeamCulturePage() {
  const [dept, setDept] = useState('All')
  const [hoveredMember, setHoveredMember] = useState<string | null>(null)

  const filtered = dept === 'All' ? members : members.filter(m => m.dept === dept)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-violet-600/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <SectionLabel>People & Culture</SectionLabel>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6 max-w-4xl"
          >
            Built by the
            <br />
            World's Best
            <br />
            <span className="gradient-text">Creatives</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-white/40 text-xl max-w-xl leading-relaxed">
            60+ talented humans across 40+ countries. Remote-first, ambition-driven, obsessed with craft.
          </motion.p>
        </div>
      </section>

      {/* ── Culture images ── */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cultureImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`overflow-hidden rounded-2xl ${i === 0 || i === 3 ? 'row-span-1 h-52' : 'h-52'}`}
                whileHover={{ scale: 1.02 }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-16 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div>
              <SectionLabel className="mb-3">Meet the Team</SectionLabel>
              <h2 className="text-4xl font-black text-white">Our <span className="gradient-text">People</span></h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map(d => (
                <button
                  key={d}
                  onClick={() => setDept(d)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    dept === d ? 'bg-violet-600 text-white' : 'bg-white/5 text-white/40 hover:text-white border border-white/10'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onHoverStart={() => setHoveredMember(member.name)}
                onHoverEnd={() => setHoveredMember(null)}
                whileHover={{ y: -8 }}
                className="group bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30 rounded-3xl overflow-hidden transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={member.avatar} alt={member.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: hoveredMember === member.name ? 1.07 : 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent" />

                  {/* Availability */}
                  {member.open && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="gradient" dot className="text-[10px] bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                        Open to work
                      </Badge>
                    </div>
                  )}

                  {/* Socials */}
                  <motion.div
                    className="absolute top-3 right-3 flex gap-1.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredMember === member.name ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {[RiLinkedinFill, RiTwitterFill, RiDribbbleFill].map((Icon, j) => (
                      <button key={j} className="w-7 h-7 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 transition-all">
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-white font-bold">{member.name}</h3>
                  </div>
                  <p className="text-violet-400 text-xs font-semibold mb-0.5">{member.role}</p>
                  <p className="text-white/25 text-xs mb-3 flex items-center gap-1">
                    <RiMapPinLine className="w-3 h-3" />
                    {member.location}
                  </p>
                  <p className="text-white/35 text-xs leading-relaxed mb-3">{member.bio}</p>
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map(s => (
                      <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-white/30 text-[10px]">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Perks ── */}
      <section className="py-24 bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <SectionLabel className="mb-4 mx-auto">Why Join Us</SectionLabel>
            <motion.h2 {...fadeUp} className="text-4xl lg:text-5xl font-black text-white">
              Life at <span className="gradient-text">The7</span>
            </motion.h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="p-7 bg-white/[0.03] border border-white/[0.06] rounded-3xl hover:border-violet-500/30 transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center text-white text-xl mb-4">{perk.icon}</div>
                <h3 className="text-white font-bold mb-2">{perk.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Open positions CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 p-10 bg-gradient-to-br from-violet-900/40 to-pink-900/30 border border-violet-500/20 rounded-3xl text-center"
          >
            <h3 className="text-3xl font-black text-white mb-3">We're Hiring</h3>
            <p className="text-white/40 mb-6">12 open roles across design, engineering, and strategy. Come build the future of digital with us.</p>
            <Button variant="gradient" size="lg">View Open Positions</Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
