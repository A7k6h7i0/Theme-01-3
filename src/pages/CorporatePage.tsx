import { motion } from 'framer-motion'
import { CorporateHero } from '@/components/sections/CorporateHero'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { TeamSection } from '@/components/sections/TeamSection'
import { BlogSection } from '@/components/sections/BlogSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { CTASection } from '@/components/sections/CTASection'

const companies = [
  'Microsoft', 'Google', 'Stripe', 'Notion', 'Figma',
  'Vercel', 'Linear', 'Supabase', 'PlanetScale', 'Netlify',
]

function TrustedByStrip() {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-6">
        <p className="text-center text-xs text-slate-400 font-medium uppercase tracking-widest">
          Trusted by industry leaders worldwide
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />
        <motion.div
          className="flex gap-16 items-center w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          {[...companies, ...companies].map((company, i) => (
            <span
              key={i}
              className="text-slate-300 font-black text-xl tracking-tight hover:text-slate-500 transition-colors cursor-pointer"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function CorporatePage() {
  return (
    <main>
      <CorporateHero />
      <TrustedByStrip />
      <FeaturesSection variant="corporate" />
      <MarqueeSection variant="corporate" />
      <ServicesSection variant="corporate" />
      <ProcessSection variant="corporate" />
      <StatsSection variant="corporate" />
      <TestimonialsSection variant="corporate" />
      <PricingSection variant="corporate" />
      <TeamSection variant="corporate" />
      <BlogSection variant="corporate" />
      <FAQSection variant="corporate" />
      <CTASection variant="corporate" />
    </main>
  )
}
