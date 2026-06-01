import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowRightUpLine, RiEyeLine, RiTimeLine, RiExternalLinkLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'

const categories = ['All', 'Branding', 'Web Design', 'Motion', 'Digital', 'Mobile']

const projects = [
  { id: 1, title: 'Nexus Brand Identity', category: 'Branding', year: '2026', client: 'Nexus AI', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&q=85', tags: ['Brand', 'Visual Identity', 'Guidelines'], color: 'from-violet-600 to-pink-600', span: 'col-span-2 row-span-2', description: 'Complete brand overhaul for a leading AI company — logo, identity system, and global rollout.' },
  { id: 2, title: 'Pulse E-commerce', category: 'Web Design', year: '2025', client: 'Pulse Retail', image: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?w=600&q=85', tags: ['UX', 'E-commerce'], color: 'from-cyan-600 to-blue-600', span: '', description: 'Conversion-optimized luxury e-commerce platform with immersive product experiences.' },
  { id: 3, title: 'Aurora Motion Film', category: 'Motion', year: '2025', client: 'Aurora Studios', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=85', tags: ['3D', 'Motion'], color: 'from-amber-500 to-orange-600', span: '', description: '90-second brand film combining 3D animation with live action.' },
  { id: 4, title: 'Synthesis Platform', category: 'Digital', year: '2025', client: 'Synthesis SaaS', image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=900&q=85', tags: ['Platform', 'SaaS', 'Dashboard'], color: 'from-emerald-600 to-teal-600', span: 'col-span-2', description: 'Enterprise SaaS dashboard redesign that increased user activation by 180%.' },
  { id: 5, title: 'Lumina Mobile App', category: 'Mobile', year: '2026', client: 'Lumina Health', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=85', tags: ['iOS', 'Android', 'UI Design'], color: 'from-rose-500 to-pink-600', span: '', description: 'Wellness app with 4.9★ rating and 2M+ downloads in first quarter.' },
  { id: 6, title: 'Void Creative Campaign', category: 'Branding', year: '2026', client: 'Void Records', image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&q=85', tags: ['Campaign', 'Art Direction'], color: 'from-indigo-600 to-violet-600', span: '', description: 'Global music label campaign spanning digital, print, and live event branding.' },
  { id: 7, title: 'Stellar Finance Portal', category: 'Web Design', year: '2026', client: 'Stellar FinTech', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85', tags: ['FinTech', 'Web App'], color: 'from-blue-600 to-cyan-500', span: 'col-span-2', description: 'Trusted financial management portal serving 500K+ investors worldwide.' },
  { id: 8, title: 'Kyoto Motion Series', category: 'Motion', year: '2025', client: 'Kyoto Tourism', image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&q=85', tags: ['Video', 'Motion Graphics'], color: 'from-red-500 to-orange-500', span: '', description: 'Award-winning motion graphics series for Japan Tourism Board.' },
  { id: 9, title: 'Helio Brand System', category: 'Branding', year: '2026', client: 'Helio Energy', image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&q=85', tags: ['Brand System', 'Sustainability'], color: 'from-yellow-500 to-green-500', span: '', description: 'Future-forward identity for Europe\'s fastest growing clean energy company.' },
]

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <SectionLabel>Portfolio</SectionLabel>
          </motion.div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}>
              <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4">
                Selected<br /><span className="gradient-text-agency">Works</span>
              </h1>
              <p className="text-white/40 text-lg max-w-xl">
                A curated collection of projects that demonstrate our approach to brand, design, and digital experience.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 shrink-0"
            >
              <div className="text-right">
                <p className="text-3xl font-black text-white">200+</p>
                <p className="text-white/30 text-xs uppercase tracking-widest">Projects Delivered</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="sticky top-[72px] z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/[0.05] py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {cat}
                {cat === 'All' && <span className="ml-1.5 text-xs opacity-60">({projects.length})</span>}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[260px]">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className={`relative group cursor-pointer rounded-3xl overflow-hidden ${project.span}`}
                  onHoverStart={() => setHovered(project.id)}
                  onHoverEnd={() => setHovered(null)}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0">
                    <motion.img
                      src={project.image} alt={project.title}
                      className="w-full h-full object-cover"
                      animate={{ scale: hovered === project.id ? 1.07 : 1 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                    />
                  </div>
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    {/* Top */}
                    <div className="flex items-start justify-between">
                      <div className="flex gap-2 flex-wrap">
                        {project.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="px-2.5 py-1 bg-black/30 backdrop-blur-sm rounded-full text-white/70 text-xs border border-white/10">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <motion.div
                        className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: hovered === project.id ? 1 : 0, opacity: hovered === project.id ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <RiArrowRightUpLine className="text-slate-900 w-4 h-4" />
                      </motion.div>
                    </div>

                    {/* Bottom */}
                    <div>
                      <motion.p
                        className="text-white/40 text-xs mb-1"
                        animate={{ opacity: hovered === project.id ? 1 : 0.5 }}
                      >
                        {project.client} · {project.year}
                      </motion.p>
                      <h3 className="text-white font-black text-xl leading-tight mb-1">{project.title}</h3>
                      <motion.p
                        className="text-white/50 text-xs leading-relaxed max-w-sm"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: hovered === project.id ? 1 : 0, y: hovered === project.id ? 0 : 8 }}
                        transition={{ duration: 0.25 }}
                      >
                        {project.description}
                      </motion.p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Load more */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-violet-500/50 transition-all font-semibold group"
            >
              <RiEyeLine className="w-5 h-5 group-hover:text-violet-400 transition-colors" />
              Load More Projects
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── Clients strip ── */}
      <section className="py-16 bg-[#0d0d14] border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <p className="text-white/20 text-xs uppercase tracking-widest mb-8">Clients we've had the privilege to work with</p>
          <div className="flex flex-wrap justify-center gap-8">
            {['Nexus AI', 'Pulse Retail', 'Aurora Studios', 'Synthesis SaaS', 'Lumina Health', 'Void Records', 'Stellar FinTech', 'Helio Energy'].map((c) => (
              <span key={c} className="text-white/20 font-bold text-sm hover:text-white/50 transition-colors cursor-pointer">{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
