import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Calendar, MapPin, Building, ChevronLeft, ChevronRight, Cpu, FlaskConical, Package, Users } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const Experience = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const constraintsRef = useRef(null)
  
  // Auto-play functionality
  useEffect(() => {
    if (isPaused) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % experiences.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [isPaused])
  
  const experiences = [
    {
      title: 'BPI DataWave Hackathon',
      role: 'Product Manager',
      company: 'Banco de Oro (BDO)',
      location: 'Philippines',
      period: '2024',
      icon: Cpu,
      type: 'AI & Product',
      description: 'Led a 4-member team in building Sow Sure AI, an AI-powered risk scoring tool for agricultural lending under the ESG+E² track, applying product vision, prompt engineering, and solution architecture for a scalable MVP.',
      highlights: ['AI Product Development', 'Team Leadership', 'ESG Innovation', 'MVP Architecture']
    },
    {
      title: 'Marinducrete 3D Project',
      role: 'R&D Intern',
      company: 'Research Laboratory',
      location: 'Philippines',
      period: '2023 - 2024',
      icon: FlaskConical,
      type: 'Research & Development',
      description: 'Produced technical reports, data visualizations, and experimental timelines for 3D-printable concrete research, while supporting procurement planning and lab coordination.',
      highlights: ['3D Printing Research', 'Data Visualization', 'Technical Documentation', 'Lab Coordination']
    },
    {
      title: 'Swinnerton Staten Solutions',
      role: 'Assistant Buyer',
      company: 'Procurement Solutions',
      location: 'Remote',
      period: '2023',
      icon: Package,
      type: 'Procurement & Data',
      description: 'Managed supplier coordination, procurement planning, and digitalization of spatial data for geospatial computing and surveying hardware.',
      highlights: ['Supplier Management', 'Geospatial Computing', 'Data Digitalization', 'Procurement Planning']
    },
    {
      title: 'EMC² Fraternity',
      role: 'Vice President for External Affairs',
      company: 'Student Organization',
      location: 'University',
      period: '2022 - 2023',
      icon: Users,
      type: 'Leadership & Networks',
      description: 'Strengthened external partnerships and organizational visibility through academic, corporate, and student network engagement.',
      highlights: ['Partnership Development', 'Network Building', 'Organizational Leadership', 'Strategic Planning']
    }
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % experiences.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
  }

  return (
    <section id="experience" className="w-full py-16 sm:py-20 bg-slate-900 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 relative inline-block"
          >
            Work <span className="bg-brand-gradient bg-clip-text text-transparent">Experience</span>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute -bottom-2 left-0 h-1 bg-brand-gradient rounded-full"
            />
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4 leading-relaxed"
          >
            A showcase of my professional journey across AI innovation, research, procurement, and leadership roles.
          </motion.p>
        </motion.div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons - Closer to Cards */}
          <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 w-full justify-between pointer-events-none px-16">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "rgba(139, 92, 246, 0.3)" }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/20 text-white p-3 rounded-full hover:border-brand-purple/60 transition-all duration-300 shadow-lg shadow-black/20"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "rgba(139, 92, 246, 0.3)" }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/20 text-white p-3 rounded-full hover:border-brand-purple/60 transition-all duration-300 shadow-lg shadow-black/20"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Cards Container with Continuous Loop */}
          <div className="overflow-visible rounded-3xl flex justify-center" ref={constraintsRef}>
            <div className="relative w-80 h-[520px]">
              {[...experiences, ...experiences, ...experiences].map((exp, globalIndex) => {
                const IconComponent = exp.icon
                const actualIndex = globalIndex % experiences.length
                const position = globalIndex - experiences.length - currentIndex
                const isActive = position === 0
                const isVisible = Math.abs(position) <= 2
                
                if (!isVisible) return null
                
                return (
                  <motion.div
                    key={`${actualIndex}-${Math.floor(globalIndex / experiences.length)}`}
                    initial={{ opacity: 0, y: 50, rotateY: -15 }}
                    animate={{ 
                      x: position * 120,
                      scale: isActive ? 1 : 0.85,
                      opacity: isActive ? 1 : 0.4,
                      zIndex: isActive ? 10 : 5 - Math.abs(position),
                      rotateY: position * 15,
                      filter: isActive ? 'blur(0px)' : 'blur(2px)'
                    }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 200, 
                      damping: 25,
                      duration: 0.8
                    }}
                    whileHover={isActive ? { 
                      y: -15,
                      scale: 1.05,
                      transition: { duration: 0.3, ease: "easeOut" }
                    } : {}}
                    className="absolute top-0 left-0 w-80 h-[520px] cursor-pointer"
                    style={{ perspective: '1000px' }}
                    onClick={() => {
                      if (position > 0) {
                        setCurrentIndex((prev) => (prev + position) % experiences.length)
                      } else if (position < 0) {
                        setCurrentIndex((prev) => (prev + position + experiences.length) % experiences.length)
                      }
                    }}
                  >
                    {/* Compact Portrait Experience Card */}
                    <div className={`bg-slate-800/60 backdrop-blur-xl rounded-2xl p-6 border transition-all duration-500 h-full group relative overflow-hidden ${
                      isActive 
                        ? 'border-brand-purple/50 shadow-2xl shadow-brand-purple/20' 
                        : 'border-gray-700/30 hover:border-gray-600/50'
                    }`}>
                      {/* Background Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br from-brand-purple/5 via-transparent to-brand-pink/5 transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`} />
                      
                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2.5 rounded-xl shadow-lg transition-all duration-500 ${
                              isActive 
                                ? 'bg-brand-gradient shadow-brand-purple/20' 
                                : 'bg-gray-600/50 shadow-gray-900/20'
                            }`}>
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full border transition-all duration-500 ${
                              isActive 
                                ? 'text-brand-purple bg-brand-purple/10 border-brand-purple/20' 
                                : 'text-gray-400 bg-gray-700/20 border-gray-600/20'
                            }`}>
                              {exp.type}
                            </span>
                          </div>
                        </div>

                        {/* Title Section */}
                        <div className="mb-4">
                          <h3 className={`text-lg font-bold mb-1 leading-tight transition-all duration-500 ${
                            isActive 
                              ? 'bg-brand-gradient bg-clip-text text-transparent' 
                              : 'text-gray-300'
                          }`}>
                            {exp.title}
                          </h3>
                          <p className={`font-medium text-base mb-2 transition-colors duration-500 ${
                            isActive ? 'text-white' : 'text-gray-400'
                          }`}>
                            {exp.role}
                          </p>
                        </div>

                        {/* Company Info */}
                        <div className="flex flex-col gap-2 mb-4">
                          <div className="flex items-center text-gray-400 text-sm">
                            <Building className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span className="truncate">{exp.company}</span>
                          </div>
                          <div className="flex items-center justify-between text-gray-400 text-sm">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="flex-1 mb-4">
                          <p className={`leading-relaxed text-sm overflow-hidden transition-colors duration-500 ${
                            isActive ? 'text-gray-300' : 'text-gray-500'
                          }`} style={{ 
                            display: '-webkit-box', 
                            WebkitLineClamp: 6, 
                            WebkitBoxOrient: 'vertical' 
                          }}>
                            {exp.description}
                          </p>
                        </div>

                        {/* Highlights */}
                        <div className="mt-auto">
                          <h4 className={`font-medium text-sm mb-2 transition-colors duration-500 ${
                            isActive ? 'text-white' : 'text-gray-400'
                          }`}>Key Highlights:</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.highlights.slice(0, 4).map((highlight, i) => (
                              <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: isActive ? 1 : 0.6, scale: 1 }}
                                transition={{ duration: 0.3, delay: (actualIndex * 0.1) + (i * 0.05) }}
                                className={`text-xs px-2 py-1 rounded-full border transition-all duration-500 ${
                                  isActive 
                                    ? 'bg-slate-700/50 text-gray-300 border-gray-600/50 hover:border-brand-purple/30 hover:text-brand-purple' 
                                    : 'bg-gray-800/30 text-gray-500 border-gray-700/30'
                                }`}
                              >
                                {highlight}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Active Card Glow Effect */}
                      {isActive && (
                        <div className="absolute inset-0 opacity-100 transition-opacity duration-500 pointer-events-none">
                          <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 via-brand-pink/10 to-brand-blue/10 rounded-2xl blur-xl" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Enhanced Dot Indicators - Moved Lower */}
          <div className="flex justify-center mt-16 gap-3">
            {experiences.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`rounded-full transition-all duration-500 ${
                  index === currentIndex 
                    ? 'w-10 h-3 bg-brand-gradient shadow-lg shadow-brand-purple/30' 
                    : 'w-3 h-3 bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Simplified Mobile Navigation - Also Moved Lower */}
          <div className="flex md:hidden justify-center mt-8 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevSlide}
              className="bg-slate-800 border border-gray-600 text-white p-3 rounded-full hover:border-brand-purple/50 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextSlide}
              className="bg-slate-800 border border-gray-600 text-white p-3 rounded-full hover:border-brand-purple/50 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
