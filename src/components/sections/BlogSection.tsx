import { motion } from 'framer-motion'
import { RiArrowRightLine, RiTimeLine, RiUserLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const posts = [
  {
    title: 'The Future of Motion Design in Web Experiences',
    excerpt: 'How emerging animation techniques are reshaping the way users interact with digital products.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
    category: 'Design',
    author: 'Alex Rivera',
    readTime: '6 min read',
    date: 'May 28, 2026',
    featured: true,
    gradient: 'from-violet-600/80 to-pink-600/60',
  },
  {
    title: 'Building Scalable Design Systems for Enterprise Teams',
    excerpt: 'Key principles for creating component libraries that scale across large organizations.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    category: 'Development',
    author: 'James Kim',
    readTime: '8 min read',
    date: 'May 22, 2026',
    featured: false,
    gradient: 'from-cyan-600/80 to-blue-600/60',
  },
  {
    title: 'Why Brand Identity Matters More Than Ever in 2026',
    excerpt: 'In an AI-saturated market, authentic human brand identity becomes your most valuable differentiator.',
    image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&q=80',
    category: 'Brand',
    author: 'Mia Thompson',
    readTime: '5 min read',
    date: 'May 15, 2026',
    featured: false,
    gradient: 'from-amber-600/80 to-orange-600/60',
  },
]

interface BlogSectionProps {
  variant?: 'agency' | 'corporate'
}

export function BlogSection({ variant = 'agency' }: BlogSectionProps) {
  const isAgency = variant === 'agency'
  const [featured, ...rest] = posts

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0d0d14]' : 'bg-slate-50')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel dark={isAgency} className="mb-4">Latest Insights</SectionLabel>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cn('text-4xl lg:text-5xl font-black', isAgency ? 'text-white' : 'text-slate-900')}
            >
              From Our{' '}
              <span className={isAgency ? 'gradient-text' : 'gradient-text-blue'}>Blog</span>
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#"
            className={cn(
              'flex items-center gap-2 text-sm font-semibold transition-colors group shrink-0',
              isAgency ? 'text-white/40 hover:text-violet-400' : 'text-slate-500 hover:text-blue-600'
            )}
          >
            View All Articles
            <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
          {/* Featured post */}
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
              'group relative rounded-3xl overflow-hidden cursor-pointer',
              'row-span-2'
            )}
            whileHover={{ scale: 1.01 }}
          >
            <div className="relative h-full min-h-[420px]">
              <motion.img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${featured.gradient} opacity-70`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <span className={cn(
                    'px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm',
                    isAgency
                      ? 'bg-violet-600/30 text-violet-200 border border-violet-500/30'
                      : 'bg-blue-600/30 text-blue-100 border border-blue-400/30'
                  )}>
                    {featured.category}
                  </span>
                  <span className="text-white/50 text-xs">{featured.date}</span>
                </div>

                <div>
                  <h3 className="text-2xl lg:text-3xl font-black text-white mb-3 leading-tight">
                    {featured.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-white/50 text-xs">
                        <RiUserLine className="w-3.5 h-3.5" />
                        {featured.author}
                      </div>
                      <div className="flex items-center gap-1.5 text-white/50 text-xs">
                        <RiTimeLine className="w-3.5 h-3.5" />
                        {featured.readTime}
                      </div>
                    </div>
                    <motion.div
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <RiArrowRightLine className="text-slate-900 w-5 h-5" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Side posts */}
          <div className="flex flex-col gap-6">
            {rest.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className={cn(
                  'group rounded-3xl overflow-hidden cursor-pointer flex flex-col',
                  isAgency
                    ? 'bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30'
                    : 'bg-white border border-slate-200 hover:border-blue-200 hover:shadow-lg'
                )}
                whileHover={{ y: -4 }}
              >
                <div className="relative h-40 overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${post.gradient} opacity-40`} />
                  <div className="absolute top-3 left-3">
                    <span className={cn(
                      'px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-sm text-white',
                      isAgency ? 'bg-black/40' : 'bg-black/30'
                    )}>
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className={cn('font-bold text-base mb-2 leading-snug flex-1', isAgency ? 'text-white' : 'text-slate-900')}>
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3">
                      <span className={cn('text-xs', isAgency ? 'text-white/40' : 'text-slate-400')}>
                        {post.readTime}
                      </span>
                      <span className={cn('text-xs', isAgency ? 'text-white/40' : 'text-slate-400')}>
                        {post.date}
                      </span>
                    </div>
                    <RiArrowRightLine className={cn(
                      'w-4 h-4 group-hover:translate-x-1 transition-transform',
                      isAgency ? 'text-white/30 group-hover:text-violet-400' : 'text-slate-300 group-hover:text-blue-500'
                    )} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
