import { AgencyHero } from '@/components/sections/AgencyHero'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ShowreelSection } from '@/components/sections/ShowreelSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { TeamSection } from '@/components/sections/TeamSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { BlogSection } from '@/components/sections/BlogSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { CTASection } from '@/components/sections/CTASection'

export function AgencyPage() {
  return (
    <main>
      <AgencyHero />
      <MarqueeSection variant="agency" />
      <FeaturesSection variant="agency" />
      <ServicesSection variant="agency" />
      <ShowreelSection />
      <ProcessSection variant="agency" />
      <PortfolioSection />
      <StatsSection variant="agency" />
      <TeamSection variant="agency" />
      <TestimonialsSection variant="agency" />
      <BlogSection variant="agency" />
      <FAQSection variant="agency" />
      <CTASection variant="agency" />
    </main>
  )
}
