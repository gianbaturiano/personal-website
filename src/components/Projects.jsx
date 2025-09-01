import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye } from 'lucide-react'
import { useState } from 'react'

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)
  
  const projects = [
    {
      title: 'Sow Sure AI',
      description: 'An innovative AI-powered risk scoring platform specifically designed for agricultural lending with integrated ESG+E² compliance framework. This comprehensive solution leverages advanced machine learning algorithms to assess creditworthiness of agricultural borrowers while incorporating environmental, social, and governance factors.',
      defaultImage: '/images/sow-sure-default.jpg',
      hoverImage: '/images/sow-sure-hover.jpg',
      technologies: ['AI/ML', 'Risk Analytics', 'ESG Compliance', 'Agricultural Data', 'Python', 'TensorFlow'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
      category: 'AI & Product Development'
    },
    {
      title: 'Undergraduate Thesis',
      description: 'Comprehensive research study on "Corrosion Resistance of Hydrophobic Plasma Electrolytic Oxidation on AZ31B for Biliary Stent Applications" focusing on advanced surface engineering techniques for biomedical applications.',
      defaultImage: '/images/thesis-default.png',
      hoverImage: '/images/thesis-hover.png',
      technologies: ['Materials Science', 'Surface Engineering', 'Electrochemistry', 'Biomedical Materials', 'PEO', 'Corrosion Analysis'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
      category: 'Research & Development'
    }
  ]

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <section id="projects" className="w-full py-16 sm:py-20 bg-slate-800">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Featured <span className="bg-brand-gradient bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4 leading-relaxed">
            A showcase of my key projects spanning AI product development, materials research, and innovative solutions in technology and science.
          </p>
        </motion.div>

        {/* Featured Projects - Enhanced with Dynamic Images */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ 
                y: -12,
                transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
              }}
              className="group relative bg-slate-800/60 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-700/50 hover:border-brand-purple/40 transition-all duration-700 cursor-pointer"
              style={{
                boxShadow: hoveredProject === index 
                  ? "0 25px 60px rgba(139, 92, 246, 0.25), 0 0 50px rgba(236, 72, 153, 0.1)" 
                  : "0 4px 20px rgba(0, 0, 0, 0.1)"
              }}
            >
              {/* Enhanced Dynamic Image Container */}
              <div className="aspect-[16/9] relative overflow-hidden">
                {/* Background Gradient Layer */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-brand-purple/20 via-brand-pink/15 to-brand-blue/20"
                  animate={{
                    opacity: hoveredProject === index ? 0.4 : 1,
                    scale: hoveredProject === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                
                {/* Dynamic Image */}
                <motion.div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: hoveredProject === index && project.hoverImage
                      ? `url(${project.hoverImage})`
                      : `url(${project.defaultImage})`,
                    filter: hoveredProject === index ? 'blur(0px) brightness(1.1)' : 'blur(1px) brightness(0.7)'
                  }}
                  animate={{
                    scale: hoveredProject === index ? 1.05 : 1,
                    opacity: hoveredProject === index ? 0.9 : 0.6
                  }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                />

                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 via-transparent to-brand-pink/10"
                  animate={{
                    opacity: hoveredProject === index ? 1 : 0
                  }}
                  transition={{ duration: 0.5 }}
                />

                {/* Enhanced Category Badge */}
                <motion.div 
                  className="absolute top-4 left-4 z-20"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    y: hoveredProject === index ? -2 : 0,
                    boxShadow: hoveredProject === index 
                      ? "0 8px 25px rgba(139, 92, 246, 0.4)" 
                      : "0 2px 10px rgba(0, 0, 0, 0.2)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="bg-brand-gradient text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm border border-white/10">
                    {project.category}
                  </span>
                </motion.div>
                
                {/* Center Icon with Enhanced Animation */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{
                    scale: hoveredProject === index ? 1.2 : 1,
                    rotateY: hoveredProject === index ? 360 : 0
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <motion.div
                    animate={{
                      background: hoveredProject === index 
                        ? "linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(236, 72, 153, 0.9))"
                        : "rgba(255, 255, 255, 0.1)"
                    }}
                    className="p-4 rounded-full backdrop-blur-md border border-white/20"
                    transition={{ duration: 0.4 }}
                  >
                    <Eye className={`w-8 h-8 transition-colors duration-300 ${
                      hoveredProject === index ? 'text-white' : 'text-white/60'
                    }`} />
                  </motion.div>
                </motion.div>
                
                {/* Enhanced Overlay Buttons */}
                <motion.div 
                  className="absolute top-4 right-4 flex space-x-2 z-20"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: hoveredProject === index ? 1 : 0,
                    x: hoveredProject === index ? 0 : 20,
                    y: hoveredProject === index ? -2 : 0
                  }}
                  transition={{ duration: 0.4, staggerChildren: 0.1 }}
                >
                  <motion.a 
                    href={project.liveUrl}
                    whileHover={{ 
                      scale: 1.15,
                      rotate: 5,
                      boxShadow: "0 8px 25px rgba(139, 92, 246, 0.4)"
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-white/20 hover:bg-brand-purple/30 transition-all duration-300 group"
                  >
                    <ExternalLink className="w-4 h-4 text-white group-hover:text-brand-purple transition-colors" />
                  </motion.a>
                  <motion.a 
                    href={project.githubUrl}
                    whileHover={{ 
                      scale: 1.15,
                      rotate: -5,
                      boxShadow: "0 8px 25px rgba(139, 92, 246, 0.4)"
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-white/20 hover:bg-brand-purple/30 transition-all duration-300 group"
                  >
                    <Github className="w-4 h-4 text-white group-hover:text-brand-purple transition-colors" />
                  </motion.a>
                </motion.div>

                {/* Floating Particles Effect */}
                <motion.div 
                  className="absolute bottom-4 left-4 w-12 h-12 bg-brand-gradient opacity-20 rounded-full blur-lg"
                  animate={{
                    scale: hoveredProject === index ? [1, 1.5, 1] : 1,
                    opacity: hoveredProject === index ? [0.2, 0.4, 0.2] : 0.1
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                  className="absolute top-1/2 right-6 w-8 h-8 bg-brand-pink opacity-15 rounded-full blur-md"
                  animate={{
                    scale: hoveredProject === index ? [1, 1.3, 1] : 1,
                    x: hoveredProject === index ? [0, 10, 0] : 0
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
              </div>

              {/* Enhanced Content Section */}
              <motion.div 
                className="p-6 relative"
                animate={{
                  y: hoveredProject === index ? -4 : 0
                }}
                transition={{ duration: 0.4 }}
              >
                {/* Title with Gradient Animation */}
                <motion.h3 
                  className="font-bold text-xl mb-3 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent group-hover:bg-brand-gradient"
                  animate={{
                    backgroundPosition: hoveredProject === index ? "200% center" : "0% center"
                  }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  style={{
                    backgroundSize: "200% 100%"
                  }}
                >
                  {project.title}
                </motion.h3>
                
                {/* Enhanced Description */}
                <motion.p 
                  className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3"
                  animate={{
                    color: hoveredProject === index ? "rgb(209, 213, 219)" : "rgb(156, 163, 175)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {project.description}
                </motion.p>
                
                {/* Enhanced Tech Stack */}
                <motion.div 
                  className="flex flex-wrap gap-2"
                  animate={{
                    y: hoveredProject === index ? -2 : 0
                  }}
                  transition={{ duration: 0.3, staggerChildren: 0.05 }}
                >
                  {project.technologies.slice(0, 6).map((tech, techIndex) => (
                    <motion.span 
                      key={tech}
                      animate={{
                        scale: hoveredProject === index ? 1.05 : 1,
                        backgroundColor: hoveredProject === index 
                          ? "rgba(139, 92, 246, 0.2)" 
                          : "rgba(71, 85, 105, 0.6)"
                      }}
                      transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                      className="px-3 py-1.5 bg-slate-600/60 backdrop-blur-sm text-gray-300 text-xs rounded-lg border border-gray-600/30 hover:border-brand-purple/40 transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Subtle Background Gradient Animation */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 via-transparent to-brand-pink/5 rounded-2xl -z-10"
                  animate={{
                    opacity: hoveredProject === index ? 1 : 0,
                    scale: hoveredProject === index ? 1.02 : 1
                  }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/5 via-brand-pink/5 to-brand-blue/5 rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered View More Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div 
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 50px rgba(139, 92, 246, 0.15)"
            }}
            className="bg-gradient-to-br from-slate-800/40 via-slate-800/60 to-slate-800/40 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-gray-700/50 hover:border-brand-purple/30 transition-all duration-500 relative overflow-hidden group max-w-xl mx-auto"
          >
            {/* Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/5 via-brand-pink/5 to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Floating Elements */}
            <div className="absolute top-3 right-3 w-16 h-16 bg-brand-gradient opacity-10 rounded-full blur-lg group-hover:scale-125 transition-transform duration-500" />
            <div className="absolute bottom-3 left-3 w-12 h-12 bg-brand-gradient opacity-10 rounded-full blur-lg group-hover:scale-125 transition-transform duration-500" />
            
            <div className="relative z-10">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3"
              >
                Explore More{' '}
                <span className="bg-brand-gradient bg-clip-text text-transparent">Projects</span>
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                className="text-gray-300 mb-6 text-sm lg:text-base leading-relaxed"
              >
                Discover my complete portfolio including research publications, technical documentation, 
                and collaborative projects.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
                className="flex justify-center"
              >
                <motion.button 
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 12px 30px rgba(139, 92, 246, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand-gradient text-white px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-brand-purple/25 group relative overflow-hidden"
                >
                  <span className="relative z-10">View All Projects</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Projects
