import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { Layout } from '@/components/layout/Layout'
import { PageLoader } from '@/components/ui/PageLoader'
import { HomePage } from '@/pages/HomePage'
import { AgencyPage } from '@/pages/AgencyPage'
import { CorporatePage } from '@/pages/CorporatePage'
import { ComponentsPage } from '@/pages/ComponentsPage'
import { AboutPage } from '@/pages/AboutPage'
import { PortfolioPage } from '@/pages/PortfolioPage'
import { TeamCulturePage } from '@/pages/TeamCulturePage'
import { CaseStudiesPage } from '@/pages/CaseStudiesPage'
import { BusinessPage } from '@/pages/BusinessPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { PricingPage } from '@/pages/PricingPage'
import { TestimonialsPage } from '@/pages/TestimonialsPage'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <PageLoader />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/agency" element={<AgencyPage />} />
            <Route path="/corporate" element={<CorporatePage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/team" element={<TeamCulturePage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/business" element={<BusinessPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
          </Routes>
        </Layout>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
