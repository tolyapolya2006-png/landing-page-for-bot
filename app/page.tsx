import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Audience } from '@/components/audience'
import { Categories } from '@/components/categories'
import { HowItWorks } from '@/components/how-it-works'
import { Features } from '@/components/features'
import { Roadmap } from '@/components/roadmap'
import { Safety } from '@/components/safety'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Audience />
        <Categories />
        <HowItWorks />
        <Features />
        <Roadmap />
        <Safety />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
