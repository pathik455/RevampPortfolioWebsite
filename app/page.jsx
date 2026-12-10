import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Galleries from './components/Galleries'
import Hero from './components/Hero'
import ProjectInvite from './components/ProjectInvite'
import Projects from './components/Projects'
import SiteFrame from './components/SiteFrame'
import TechnicalSkills from './components/TechnicalSkills'
import Testimonials from './components/Testimonials'

export default function Portfolio() {
  return (
    <SiteFrame>
      <main className="main">
        <Hero />
        <About />
        <Experience />
        <TechnicalSkills />
        <Projects />
        <ProjectInvite />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Galleries />
    </SiteFrame>
  )
}
