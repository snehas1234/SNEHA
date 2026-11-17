import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Home } from './components/sections/Home'
import { Journey } from './components/sections/Journey'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis()

  return (
    <div className="relative min-h-svh overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <main id="main-content">
        <Home />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
