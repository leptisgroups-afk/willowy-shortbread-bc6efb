import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import OurBrands from '@/components/OurBrands'
import HomeAboutSection from '@/components/HomeAboutSection'
import ServicesSection from '@/components/ServicesSection'
import ProjectsPreview from '@/components/ProjectsPreview'
import ConsultSection from '@/components/ConsultSection'
import OurTeam from '@/components/OurTeam'
import TestimonialsSection from '@/components/TestimonialsSection'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <OurBrands />
      <HomeAboutSection />
      <ServicesSection />
      <ProjectsPreview />
      <ConsultSection />
      <OurTeam />
      <TestimonialsSection />
    </main>
  )
}
