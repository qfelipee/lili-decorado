import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Cursor } from '@/components/Cursor'
import { FloatingActions, Grain, RouteScroll, ScrollProgress } from '@/components/Chrome'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { MobileDock } from "@/components/MobileDock"
import { Preloader } from '@/components/Preloader'
import { SmoothScroll } from '@/components/SmoothScroll'
import { easeInOut } from '@/lib/motion'
import Home from '@/pages/Home'
import KitsPage from '@/pages/KitsPage'
import NotFound from '@/pages/NotFound'
import ProductPage from '@/pages/ProductPage'

/** Cortina colorida de transição entre páginas. */
function Page({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        className="curtain"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease: easeInOut }}
        style={{ originY: 1 }}
      />
      <motion.div
        className="curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.7, ease: easeInOut, delay: 0.05 }}
        style={{ originY: 0 }}
      />
      {children}
    </>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a href="#conteudo" className="skip">Pular para o conteúdo</a>
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <RouteScroll />
        <AnimatePresence mode="wait">
          <motion.main key={location.pathname} id="conteudo">
            <Page>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/produtos/:slug" element={<ProductPage />} />
                <Route path="/kits" element={<KitsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Page>
          </motion.main>
        </AnimatePresence>
        <Footer />
        <FloatingActions />
        <MobileDock />
        <Cursor />
        <Grain />
      </SmoothScroll>
    </MotionConfig>
  )
}
