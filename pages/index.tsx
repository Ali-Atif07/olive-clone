import Navbar from '@/pages/components/Navbar'
import Ticker from '@/pages/components/Ticker'
import Hero from '@/pages/components/Hero'
import Features from '@/pages/components/Features';
import Stats from '@/pages/components/Stats'
import HowItWorks from '@/pages/components/HowItWorks'
import CtaSection from '@/pages/components/CtaSection'
import Footer from '@/pages/components/Footer'

export default function Home() {
  return (
    <>
      <Ticker />
      <Navbar />
      <Hero />
      <Ticker reverse />
      <Features />
      <Stats />
      <HowItWorks />
      <CtaSection />
      <Footer />
    </>
  )
}