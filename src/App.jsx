import Hero from './components/sections/Hero'
import Banner from './components/sections/Banner'
import Projects from './components/sections/Projects'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import Footer from './components/sections/Footer'

function App() {
  return (
    <main style={{ backgroundColor: '#000' }}>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Footer />
    </main>
  )
}

export default App
