import { useState } from 'react'

import Navbar from './components/layout/Navbar/Navbar'
import ResumeModal from './components/ui/ResumeModal/ResumeModal'
import Contact from './sections/Contact/Contact'
import Hero from './sections/Hero/Hero'
import Resume from './sections/Resume/Resume'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Education from './sections/Education/Education'
import Projects from './sections/Projects/Projects'
import GitHub from './sections/GitHub/GitHub'
import Skills from './sections/Skills/Skills'
import Footer from './components/layout/Footer/Footer'

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  function openResume() {
    setIsResumeOpen(true)
  }

  function closeResume() {
    setIsResumeOpen(false)
  }

  return (
    <>
<a
  href="#main-content"
  className="skip-link"
>
  Skip to main content
</a>

<Navbar onOpenResume={openResume} />

<main id="main-content" tabIndex={-1}>
        <Hero onOpenResume={openResume} />
        <Resume onOpenResume={openResume} />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <GitHub />
        <Contact />
      </main>
      <Footer />
      {isResumeOpen && (
        <ResumeModal onClose={closeResume} />
      )}
    </>
  )
}

export default App
