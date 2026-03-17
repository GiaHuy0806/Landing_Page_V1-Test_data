import { HeroSection } from '@/components/hero-section'
import { PromotionsSection } from '@/components/promotions-section'
import { CoursesSection } from '@/components/courses-section'
import { BenefitsSection } from '@/components/benefits-section'
import { Footer } from '@/components/footer'
import { ProgramsSection } from '@/components/programs-section'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PromotionsSection />
      <ProgramsSection />
      <div id="benefits">
        <BenefitsSection />
      </div>
      <CoursesSection />
      <Footer />
    </main>
  )
}
