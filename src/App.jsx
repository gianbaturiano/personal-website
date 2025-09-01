import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="w-full min-h-screen bg-black font-apple overflow-x-hidden relative">
      {/* Glassmorphism Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Floating Glass Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-glass-gradient backdrop-blur-xs rounded-full animate-float opacity-30"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-glass-gradient backdrop-blur-xs rounded-full animate-drift opacity-20"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-glass-gradient backdrop-blur-xs rounded-full animate-pulse-soft opacity-25"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-glass-gradient backdrop-blur-xs rounded-full animate-float opacity-30" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-glass-gradient backdrop-blur-xs rounded-full animate-drift opacity-20" style={{animationDelay: '4s'}}></div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-apple-red/5 via-apple-purple/5 to-apple-violet/5"></div>
      </div>
      
      <Navbar />
      <main className="w-full relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
