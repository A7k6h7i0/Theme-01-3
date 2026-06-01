import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowRightUpLine, RiEyeLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const categories = ['All', 'Branding', 'Web Design', 'Motion', 'Digital']

const projects = [
  {
    id: 1,
    title: 'Nexus Brand Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
    tags: ['Brand', 'Visual Identity'],
    color: 'from-violet-600 to-pink-600',
    size: 'large',
  },
  {
    id: 2,
    title: 'Pulse E-commerce',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?w=600&q=80',
    tags: ['UX', 'E-commerce'],
    color: 'from-cyan-600 to-blue-600',
    size: 'medium',
  },
  {
    id: 3,
    title: 'Aurora Motion Film',
    category: 'Motion',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
    tags: ['Animation', 'Film'],
    color: 'from-amber-500 to-orange-600',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Synthesis Digital Platform',
    category: 'Digital',
    image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=800&q=80',
    tags: ['Platform', 'SaaS'],
    color: 'from-emerald-600 to-teal-600',
    size: 'large',
  },
  {
    id: 5,
    title: 'Lumina App Design',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    tags: ['Mobile', 'UI Design'],
    color: 'from-rose-500 to-pink-600',
    size: 'small',
  },
  {
    id: 6,
    title: 'Void Creative Campaign',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&q=80',
    tags: ['Campaign', 'Creative'],
    color: 'from-indigo-600 to-violet-600',
    size: 'small',
  },
]

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section className="py-24 lg:py-32 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <SectionLabel className="mb-4">Our Work</SectionLabel>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black text-white leading-tight"
            >
              Selected
              <br />
              <span className="gradient-text-agency">Projects</span>
            </motion.h2>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300',
                  activeCategory === cat
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
                )}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[280px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={cn(
                  'relative group cursor-pointer rounded-3xl overflow-hidden',
                  project.size === 'large' && 'md:col-span-2',
                  project.size === 'small' && ''
                )}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ scale: 1.02 }}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    animate={{ scale: hovered === project.id ? 1.08 : 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {/* Gradient overlay */}
                <div className={cn(
                  'absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-400'
                )} />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <motion.div
                    animate={{ y: hovered === project.id ? 0 : 10, opacity: hovered === project.id ? 1 : 0.8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex gap-2 mb-3">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full text-white/70 text-xs font-medium border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-black text-white mb-1">{project.title}</h3>
                    <p className="text-white/50 text-sm">{project.category}</p>
                  </motion.div>
                </div>

                {/* Hover action */}
                <motion.div
                  className="absolute top-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: hovered === project.id ? 1 : 0,
                    opacity: hovered === project.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <RiArrowRightUpLine className="text-slate-900 w-5 h-5" />
                </motion.div>

                {/* Category dot */}
                <div className={cn(
                  'absolute top-5 left-5 w-2 h-2 rounded-full bg-gradient-to-r',
                  project.color
                )} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-violet-500/50 transition-all font-semibold group"
          >
            <RiEyeLine className="w-5 h-5 group-hover:text-violet-400 transition-colors" />
            View All Projects
            <RiArrowRightUpLine className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
