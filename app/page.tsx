import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { UniversityLogos } from "@/components/university-logos"
import { StepsSection } from "@/components/steps-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <UniversityLogos />
      <StepsSection />
    </main>
  )
}
