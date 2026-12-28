import Hero from '@/v3/components/Hero'
import About from '@/v3/components/About'
import Skills from '@/v3/components/Skills'
import Projects from '@/v3/components/Projects'
import Contact from '@/v3/components/Contact'
import Footer from '@/v3/components/Footer'
import ScrollProgress from '@/v3/components/ScrollProgress'

import StickyContact from '@/v3/components/StickyContact'

const Home = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />

      <StickyContact />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
