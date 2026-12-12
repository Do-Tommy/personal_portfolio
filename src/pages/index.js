import useScrollEntrance from '@/hooks/useScrollEntrance'
import Landing from '@/components/Landing'
import Work from '@/components/Work'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import About from '@/components/About'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  useScrollEntrance()
  return <>
    <main id="main">
      <Landing />
      <Work />
      <Skills />
      <Projects />
      <About />
      <ContactSection />
    </main>
    <Footer />
  </>
}
