import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Hero } from '@/sections/Hero'
import { Ticker } from '@/sections/Ticker'
import { About } from '@/sections/About'
import { Collection } from '@/sections/Collection'
import { Statement } from '@/sections/Statement'
import { Process } from '@/sections/Process'
import { Testimonials } from '@/sections/Testimonials'
import { QuoteSection } from '@/sections/QuoteSection'
import { Faq } from '@/sections/Faq'
import { Showcase } from '@/sections/Showcase'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Ticker />
      <Collection />
      <About />
      <Statement />
      <Showcase />
      <Process />
      <Testimonials />
      <QuoteSection />
      <Faq />
    </>
  )
}
