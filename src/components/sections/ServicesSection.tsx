import React from 'react'
import { motion } from 'framer-motion'
import { RiArrowRightLine } from 'react-icons/ri'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

const agencyServices = [
  {
    number: '01',
    title: 'Brand Strategy & Identity',
    description: 'We uncover your brand\'s essence and translate it into powerful visual systems that resonate across every touchpoint.',
    tags: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Naming'],
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80',
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description: 'User-centered design that blends beauty with function. Every pixel serves a purpose, every interaction tells a story.',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
  },
  {
    number: '03',
    title: 'Web & App Development',
    description: 'Cutting-edge development that brings designs to life with precision, performance, and pixel-perfect accuracy.',
    tags: ['React', 'Next.js', 'TypeScript', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1629752187687-3d3c7ea3a21b?w=600&q=80',
  },
  {
    number: '04',
    title: 'Motion & 3D Design',
    description: 'Captivating animations and immersive 3D experiences that elevate your brand above the competition.',
    tags: ['After Effects', 'Three.js', 'GSAP', 'Lottie'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
  },
]

const corporateServices = [
  {
    number: '01',
    title: 'Enterprise Cloud Platform',
    description: 'Scalable cloud infrastructure designed for enterprises that demand reliability, security, and performance at any scale.',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
    image: 'https://images.unsplash.com/photo-1614267861476-0d129972a0f4?w=600&q=80',
  },
  {
    number: '02',
    title: 'Data Analytics & BI',
    description: 'Transform raw data into actionable intelligence. Real-time dashboards and predictive analytics for confident decision-making.',
    tags: ['Business Intelligence', 'ML/AI', 'Real-time', 'Reporting'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  },
  {
    number: '03',
    title: 'Security & Compliance',
    description: 'End-to-end security solutions that keep your data protected and your business compliant with global regulations.',
    tags: ['SOC 2', 'GDPR', 'HIPAA', 'ISO 27001'],
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&q=80',
  },
  {
    number: '04',
    title: 'Enterprise Integrations',
    description: 'Seamlessly connect your entire technology ecosystem. 150+ pre-built integrations with all major business tools.',
    tags: ['Salesforce', 'SAP', 'Workday', 'Custom API'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
  },
]

interface ServicesSectionProps {
  variant?: 'agency' | 'corporate'
}

export function ServicesSection({ variant = 'agency' }: ServicesSectionProps) {
  const isAgency = variant === 'agency'
  const services = isAgency ? agencyServices : corporateServices

  return (
    <section className={cn('py-24 lg:py-32', isAgency ? 'bg-[#0d0d14]' : 'bg-slate-50')}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <SectionLabel dark={isAgency} className="mb-4">
            {isAgency ? 'What We Do' : 'Our Solutions'}
          </SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
              'text-4xl lg:text-6xl font-black leading-tight',
              isAgency ? 'text-white' : 'text-slate-900'
            )}
          >
            {isAgency ? (
              <>Services That<br /><span className="gradient-text">Move Brands Forward</span></>
            ) : (
              <>Solutions That<br /><span className="gradient-text-blue">Drive Growth</span></>
            )}
          </motion.h2>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'group grid lg:grid-cols-[1fr_auto] gap-8 items-center py-10 border-b cursor-pointer',
                isAgency
                  ? 'border-white/[0.06] hover:bg-white/[0.02]'
                  : 'border-slate-200 hover:bg-white',
                'px-0 lg:px-6 -mx-0 lg:-mx-6 rounded-2xl transition-all duration-300'
              )}
            >
              <div className="flex gap-8 items-start lg:items-center">
                {/* Number */}
                <span className={cn(
                  'text-6xl font-black leading-none shrink-0 transition-colors duration-300',
                  isAgency
                    ? 'text-white/[0.06] group-hover:text-violet-500/30'
                    : 'text-slate-100 group-hover:text-blue-100'
                )}>
                  {service.number}
                </span>

                <div className="flex-1">
                  <h3 className={cn(
                    'text-2xl font-bold mb-2 transition-colors duration-300',
                    isAgency
                      ? 'text-white group-hover:text-violet-300'
                      : 'text-slate-900 group-hover:text-blue-700'
                  )}>
                    {service.title}
                  </h3>
                  <p className={cn(
                    'text-sm leading-relaxed mb-4 max-w-xl',
                    isAgency ? 'text-white/40' : 'text-slate-500'
                  )}>
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map(tag => (
                      <span
                        key={tag}
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-medium',
                          isAgency
                            ? 'bg-white/5 text-white/40 border border-white/10'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Image + Arrow */}
              <div className="flex items-center gap-6">
                <motion.div
                  className="w-20 h-20 rounded-2xl overflow-hidden hidden lg:block"
                  whileHover={{ scale: 1.1 }}
                >
                  <img src={service.image} alt="" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shrink-0',
                    isAgency
                      ? 'border border-white/20 text-white/30 group-hover:bg-violet-600 group-hover:border-violet-600 group-hover:text-white'
                      : 'border border-slate-200 text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white'
                  )}
                  whileHover={{ x: 4 }}
                >
                  <RiArrowRightLine className="w-5 h-5" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
