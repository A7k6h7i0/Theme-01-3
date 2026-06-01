import React from 'react'
import { motion } from 'framer-motion'
import { RiLinkedinFill, RiTwitterFill, RiDribbbleFill } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const team = [
  {
    name: 'Alex Rivera',
    role: 'Creative Director',
    bio: 'Leading creative vision with 12 years of award-winning design experience.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    skills: ['Brand Strategy', 'Art Direction', 'Design Systems'],
    color: 'from-violet-600 to-pink-600',
  },
  {
    name: 'Mia Thompson',
    role: 'Lead UX Designer',
    bio: 'Human-centered design advocate. Transforming complexity into clarity.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    skills: ['User Research', 'Prototyping', 'Accessibility'],
    color: 'from-cyan-600 to-blue-600',
  },
  {
    name: 'James Kim',
    role: 'Frontend Architect',
    bio: 'Building performant, accessible interfaces with cutting-edge technology.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    skills: ['React', 'TypeScript', 'Performance'],
    color: 'from-amber-600 to-orange-600',
  },
  {
    name: 'Sofia Martinez',
    role: 'Motion Designer',
    bio: 'Bringing interfaces to life through thoughtful animation and interaction.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    skills: ['GSAP', 'After Effects', 'Three.js'],
    color: 'from-emerald-600 to-teal-600',
  },
]

interface TeamSectionProps {
  variant?: 'agency' | 'corporate'
}

export function TeamSection({ variant = 'agency' }: TeamSectionProps) {
  const isAgency = variant === 'agency'

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0d0d14]' : 'bg-slate-50')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <SectionLabel dark={isAgency} className="mb-4 mx-auto">Our Team</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn('text-4xl lg:text-6xl font-black mb-4', isAgency ? 'text-white' : 'text-slate-900')}
          >
            Meet the{' '}
            <span className={isAgency ? 'gradient-text' : 'gradient-text-blue'}>Creators</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={cn('text-lg max-w-xl mx-auto', isAgency ? 'text-white/40' : 'text-slate-500')}
          >
            World-class talent united by a passion for exceptional digital experiences.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={cn(
                'group relative rounded-3xl overflow-hidden cursor-pointer',
                isAgency
                  ? 'bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30'
                  : 'bg-white border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-lg'
              )}
              whileHover={{ y: -8 }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                <div className={cn(
                  'absolute inset-0 bg-gradient-to-t opacity-60',
                  `from-[#0d0d14] to-transparent`
                )} />

                {/* Social links on hover */}
                <motion.div
                  className="absolute top-4 right-4 flex flex-col gap-2"
                  initial={{ opacity: 0, x: 20 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  {[RiLinkedinFill, RiTwitterFill, RiDribbbleFill].map((Icon, j) => (
                    <motion.button
                      key={j}
                      className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.button>
                  ))}
                </motion.div>

                {/* Color dot */}
                <div className={cn('absolute bottom-4 left-4 w-3 h-3 rounded-full bg-gradient-to-br', member.color)} />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className={cn('text-lg font-bold mb-0.5', isAgency ? 'text-white' : 'text-slate-900')}>
                  {member.name}
                </h3>
                <p className={cn('text-sm font-medium mb-3', isAgency ? 'text-violet-400' : 'text-blue-600')}>
                  {member.role}
                </p>
                <p className={cn('text-xs leading-relaxed mb-4', isAgency ? 'text-white/40' : 'text-slate-400')}>
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-1">
                  {member.skills.map(skill => (
                    <span
                      key={skill}
                      className={cn(
                        'px-2 py-0.5 rounded-full text-xs font-medium',
                        isAgency
                          ? 'bg-white/5 text-white/40 border border-white/10'
                          : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
