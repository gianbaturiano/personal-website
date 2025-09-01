import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="w-full py-16 sm:py-20 bg-slate-900">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Get In <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            I'm always interested in new opportunities in materials engineering, research collaborations, and innovative projects. Let's discuss how we can work together!
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8 order-2 lg:order-1"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Let's Connect</h3>
              <p className="text-gray-300 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                Whether you have a materials engineering project, research collaboration opportunity, 
                or just want to discuss sustainable innovation, I'd love to hear from you. 
                Feel free to reach out through any of the channels below.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 sm:p-3 rounded-lg flex-shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-medium text-sm sm:text-base">Email</h4>
                  <p className="text-gray-300 text-sm sm:text-base break-all">gnbaturiano@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 sm:p-3 rounded-lg flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-medium text-sm sm:text-base">Mobile</h4>
                  <p className="text-gray-300 text-sm sm:text-base">+63 956 807 3361</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 sm:p-3 rounded-lg flex-shrink-0">
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-medium text-sm sm:text-base">LinkedIn</h4>
                  <a href="https://www.linkedin.com/in/gian-baturiano/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 text-sm sm:text-base transition-colors">
                    linkedin.com/in/gian-baturiano
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 sm:p-3 rounded-lg flex-shrink-0">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-medium text-sm sm:text-base">GitHub</h4>
                  <a href="https://github.com/gianbaturiano" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-purple-400 text-sm sm:text-base transition-colors">
                    github.com/gianbaturiano
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-medium mb-3 sm:mb-4 text-sm sm:text-base">Follow Me</h4>
              <div className="flex space-x-3 sm:space-x-4">
                <a 
                  href="https://github.com/gianbaturiano" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 p-2.5 sm:p-3 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-slate-700 transition-all duration-300"
                >
                  <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/gian-baturiano/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 p-2.5 sm:p-3 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-slate-700 transition-all duration-300"
                >
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-2xl p-6 sm:p-8 border border-gray-700 order-1 lg:order-2"
          >
            <form className="space-y-4 sm:space-y-6">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-white font-medium mb-2 text-sm sm:text-base">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full bg-slate-900 border border-gray-600 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors text-sm sm:text-base"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-white font-medium mb-2 text-sm sm:text-base">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full bg-slate-900 border border-gray-600 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors text-sm sm:text-base"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2 text-sm sm:text-base">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-slate-900 border border-gray-600 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors text-sm sm:text-base"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-2 text-sm sm:text-base">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full bg-slate-900 border border-gray-600 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors text-sm sm:text-base"
                  placeholder="Materials Engineering Collaboration"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2 text-sm sm:text-base">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-slate-900 border border-gray-600 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors resize-none text-sm sm:text-base"
                  placeholder="Tell me about your materials engineering project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2.5 sm:py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-16 pt-8 text-center"
        >
          <p className="text-gray-400">
            © 2025 Gian Baturiano. Built with React, Tailwind CSS, and Framer Motion.
          </p>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
