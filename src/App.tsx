import Navbar from './components/layout/Navbar/Navbar'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Education from './sections/Education/Education'
import Projects from './sections/Projects/Projects'
import GitHub from './sections/GitHub/GitHub'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <GitHub />
      </main>
    </>
  )
}

export default App
