import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { StatsSection } from '@/components/stats-section'
import { BenefitsSection } from '@/components/benefits-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { PartnersSection } from '@/components/partners-section'
import { EnterpriseBenefits } from '@/components/enterprise-benefits'
import CTASection from '@/components/cta-section'
import { Toaster } from 'sonner'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <BenefitsSection />
      <TestimonialsSection />
      <PartnersSection />
      <EnterpriseBenefits />
      <CTASection />
      <Footer />
      <Toaster position="top-center" />
    </main>
  )
}
