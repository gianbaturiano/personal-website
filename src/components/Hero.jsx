import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

const Hero = () => {
  const jobTitles = [
    "Materials Engineer",
    "Sustainable Innovator", 
    "Product Manager",
    "Data Analyst"
  ]
  
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % jobTitles.length)
    }, 3000) // Change every 3 seconds

    return () => clearInterval(interval)
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <section id="home" className="w-full min-h-screen relative overflow-hidden">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 w-full h-full">
        <spline-viewer 
          url="https://prod.spline.design/OYLHWAPt2e2OZPf0/scene.splinecode"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none'
          }}
        ></spline-viewer>
      </div>

      <div className="relative z-10 w-full min-h-screen flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white mb-4 sm:mb-6 font-apple leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-gray-100">Hi, I'm</span>{' '}
              <span className="bg-brand-gradient bg-clip-text text-transparent font-light">
                Gian Baturiano
              </span>
            </motion.h1>

            {/* Animated Job Title Carousel */}
            <motion.div 
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 sm:mb-8 font-light h-10 sm:h-12 flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentTitleIndex}
                  initial={{ 
                    opacity: 0, 
                    y: 20,
                    filter: "blur(4px)"
                  }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    filter: "blur(0px)"
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: -20,
                    filter: "blur(4px)"
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                  className="absolute bg-brand-gradient bg-clip-text text-transparent font-light tracking-wide"
                >
                  {jobTitles[currentTitleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p 
              className="text-base sm:text-lg text-gray-200 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              I'm a Materials Engineer passionate about materials science, data analysis, and AI-driven solutions. 
              My work blends engineering fundamentals with emerging technologies to create sustainable and innovative systems.
            </motion.p>

            {/* CTA Button */}
            <motion.div 
              className="flex justify-center items-center mb-12 sm:mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a href="#projects" className="bg-brand-gradient text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-light hover:bg-brand-gradient-hover hover:shadow-lg hover:shadow-brand-purple/25 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm text-base sm:text-lg">
                View My Work
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex justify-center space-x-6 mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a href="#" className="text-gray-300 hover:text-brand-purple transition-colors duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-full hover:bg-white/10">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-brand-purple transition-colors duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-full hover:bg-white/10">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-brand-purple transition-colors duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-full hover:bg-white/10">
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-gray-300 cursor-pointer hover:text-brand-purple transition-colors backdrop-blur-sm bg-white/5 p-3 rounded-full hover:bg-white/10"
                onClick={scrollToAbout}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowDown className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
