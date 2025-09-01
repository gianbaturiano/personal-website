import { motion } from 'framer-motion'
import { Atom, BarChart3, Cog, Lightbulb, Database, Zap } from 'lucide-react'

const About = () => {
  const skills = [
    { icon: Atom, name: 'Materials Science', desc: 'Material characterization, structure-property relationships, nanomaterials' },
    { icon: BarChart3, name: 'Data Analysis', desc: 'Excel, PostgreSQL, and Tableau' },
    { icon: Cog, name: 'Product Management', desc: 'Product development, Process optimization, Quality control' },
    { icon: Lightbulb, name: 'Sustainable Innovation', desc: 'Green materials, Circular economy, Life cycle assessment' },
    { icon: Database, name: 'Technical Skills', desc: 'MATLAB, SolidWorks, Materials databases, Testing protocols' },
    { icon: Zap, name: 'Research & Development', desc: 'Materials testing, Failure analysis, Innovation strategies' },
  ]

  return (
    <section id="about" className="w-full py-16 sm:py-20 bg-black relative">
      {/* Glassmorphism Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-20 h-20 bg-glass-gradient backdrop-blur-xs rounded-full animate-float opacity-20"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-glass-gradient backdrop-blur-xs rounded-full animate-drift opacity-15"></div>
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            About <motion.span 
              className="bg-brand-gradient bg-clip-text text-transparent font-light"
              whileHover={{ 
                backgroundImage: "linear-gradient(135deg, #9333EA 0%, #F472B6 35%, #8B5CF6 70%, #3B82F6 100%)",
                filter: "drop-shadow(0 0 20px rgba(139, 92, 246, 0.5))",
                transition: { duration: 0.3 }
              }}
              style={{
                filter: "drop-shadow(0 0 0px transparent)"
              }}
            >
              Me
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            I'm a Materials Engineer passionate about bridging the gap between materials science and 
            emerging technologies to create sustainable and innovative solutions.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <motion.h3 
              className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02, 
                textShadow: "0 0 20px rgba(139, 92, 246, 0.6)",
                transition: { duration: 0.2 } 
              }}
            >
              My Journey
            </motion.h3>
            <div className="space-y-4 text-gray-300 text-sm sm:text-base">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                className="hover:text-gray-200 transition-colors duration-300 cursor-default"
              >
                My passion for materials engineering began during my undergraduate studies, where I 
                discovered the fascinating world of how materials behave at the atomic level and 
                how their properties can be engineered for specific applications.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                className="hover:text-gray-200 transition-colors duration-300 cursor-default"
              >
                I specialize in sustainable materials development, data-driven analysis, and 
                product management. My work combines traditional materials science with modern 
                computational tools and AI-driven insights to solve complex engineering challenges.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                className="hover:text-gray-200 transition-colors duration-300 cursor-default"
              >
                Beyond engineering, I'm passionate about innovation, sustainability, and the 
                intersection of materials science with emerging technologies. I enjoy exploring 
                how advanced materials can contribute to a more sustainable future.
              </motion.p>
            </div>
          </motion.div>

          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2"
          >
            <div className="w-full max-w-sm sm:max-w-md mx-auto">
              <motion.div 
                className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-gray-700 flex items-center justify-center relative overflow-hidden group cursor-pointer"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(139, 92, 246, 0.5)",
                  boxShadow: "0 0 30px rgba(139, 92, 246, 0.3), 0 0 60px rgba(236, 72, 153, 0.2)",
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  boxShadow: "0 0 0px transparent"
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                  animate={{ 
                    background: [
                      "linear-gradient(45deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))",
                      "linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(168, 85, 247, 0.1))",
                      "linear-gradient(225deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))",
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                
                <div className="text-center relative z-10">
                  <motion.div 
                    className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center relative overflow-hidden"
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.1,
                      boxShadow: "0 0 25px rgba(139, 92, 246, 0.6), 0 0 50px rgba(236, 72, 153, 0.4)",
                      transition: { duration: 0.6, ease: "easeInOut" }
                    }}
                    style={{
                      boxShadow: "0 0 0px transparent"
                    }}
                  >
                    {/* Sparkle effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100"
                      animate={{ 
                        x: ["-100%", "100%"],
                        transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                      }}
                    />
                    <motion.span 
                      className="text-2xl sm:text-4xl font-bold text-white relative z-10"
                      whileHover={{ 
                        textShadow: "0 0 20px rgba(255,255,255,0.8)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      GB
                    </motion.span>
                  </motion.div>
                  <motion.p 
                    className="text-gray-400 text-sm sm:text-base group-hover:text-gray-300 transition-colors duration-300"
                    whileHover={{ 
                      y: -2,
                      transition: { duration: 0.2 }
                    }}
                  >
                    Gian Baturiano
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-2xl sm:text-3xl font-bold text-white text-center mb-8 sm:mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -5,
              textShadow: "0 0 25px rgba(139, 92, 246, 0.7), 0 0 50px rgba(236, 72, 153, 0.5)",
              transition: { duration: 0.2 }
            }}
          >
            Skills & Expertise
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  scale: 1.03,
                  boxShadow: "0 10px 40px rgba(139, 92, 246, 0.2), 0 0 30px rgba(236, 72, 153, 0.15)",
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.98 }}
                className="bg-black/50 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10 hover:border-brand-purple/50 transition-all duration-300 group cursor-pointer relative overflow-hidden"
                style={{
                  boxShadow: "0 0 0px transparent"
                }}
              >
                {/* Animated background on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                
                {/* Floating particles effect */}
                <motion.div
                  className="absolute top-2 right-2 w-1 h-1 bg-apple-red rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute bottom-2 left-2 w-1 h-1 bg-apple-violet rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.3,
                    ease: "easeInOut"
                  }}
                />

                <div className="flex items-start space-x-3 sm:space-x-4 relative z-10">
                  <motion.div 
                    className="bg-apple-gradient p-2 sm:p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0"
                    whileHover={{ 
                      rotate: [0, -10, 10, 0],
                      boxShadow: "0 0 20px rgba(255, 23, 68, 0.6), 0 0 40px rgba(156, 39, 176, 0.4)",
                      transition: { duration: 0.6 }
                    }}
                    style={{
                      boxShadow: "0 0 0px transparent"
                    }}
                  >
                    <skill.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <motion.h4 
                      className="text-base sm:text-lg font-light text-white mb-1 sm:mb-2 group-hover:text-apple-red transition-colors duration-300"
                      whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    >
                      {skill.name}
                    </motion.h4>
                    <motion.p 
                      className="text-gray-400 text-xs sm:text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300"
                      initial={{ opacity: 0.8 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      {skill.desc}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
