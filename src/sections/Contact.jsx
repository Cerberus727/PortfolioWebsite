import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MessageCircle, Code2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setIsLoading(false);

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-aurora-green/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-aurora-cyan/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 heading-gradient">
            Get In Touch
          </h2>
          <p className="text-dark-text text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you. Let's create something amazing together.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-dark-text mb-6">Let's Connect</h3>
              <p className="text-dark-muted mb-8 leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {/* Email */}
              <motion.a
                href="mailto:ashutosh263646@gmail.com"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-4 card-base rounded-lg group"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-aurora-cyan to-aurora-blue bg-opacity-15 group-hover:bg-opacity-25 transition-all">
                  <Mail className="text-aurora-cyan" size={20} />
                </div>
                <div>
                  <p className="text-xs text-dark-muted uppercase tracking-wide font-medium">Email</p>
                  <p className="text-dark-text font-medium">ashutosh263646@gmail.com</p>
                </div>
              </motion.a>

              {/* GitHub */}
              <motion.a
                href="https://github.com/Cerberus727"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-4 card-base rounded-lg group"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-aurora-violet to-aurora-cyan bg-opacity-15 group-hover:bg-opacity-25 transition-all">
                  <Github className="text-aurora-violet" size={20} />
                </div>
                <div>
                  <p className="text-xs text-dark-muted uppercase tracking-wide font-medium">GitHub</p>
                  <p className="text-dark-text font-medium">github.com/Cerberus727</p>
                </div>
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href="https://www.linkedin.com/in/ashutosh-das-41808128b/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-4 card-base rounded-lg group"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-aurora-blue to-aurora-cyan bg-opacity-15 group-hover:bg-opacity-25 transition-all">
                  <Linkedin className="text-aurora-blue" size={20} />
                </div>
                <div>
                  <p className="text-xs text-dark-muted uppercase tracking-wide font-medium">LinkedIn</p>
                  <p className="text-dark-text font-medium">linkedin.com/in/ashutosh-das</p>
                </div>
              </motion.a>

              {/* LeetCode ID 1 */}
              <motion.a
                href="https://leetcode.com/u/ashutosh263646/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-4 card-base rounded-lg group"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 bg-opacity-15 group-hover:bg-opacity-25 transition-all">
                  <Code2 className="text-orange-400" size={20} />
                </div>
                <div>
                  <p className="text-xs text-dark-muted uppercase tracking-wide font-medium">LeetCode</p>
                  <p className="text-dark-text font-medium">ashutosh263646</p>
                </div>
              </motion.a>

              {/* LeetCode ID 2 */}
              <motion.a
                href="https://leetcode.com/u/also_ashutosh_/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-4 card-base rounded-lg group"
              >
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 bg-opacity-15 group-hover:bg-opacity-25 transition-all">
                  <Code2 className="text-yellow-400" size={20} />
                </div>
                <div>
                  <p className="text-xs text-dark-muted uppercase tracking-wide font-medium">LeetCode</p>
                  <p className="text-dark-text font-medium">also_ashutosh_</p>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-5 py-3 card-base rounded-lg text-dark-text placeholder-dark-muted outline-none transition-all duration-300 focus:border-aurora-cyan/50 focus:shadow-glow-cyan"
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-5 py-3 card-base rounded-lg text-dark-text placeholder-dark-muted outline-none transition-all duration-300 focus:border-aurora-cyan/50 focus:shadow-glow-cyan"
                />
              </div>

              {/* Message Input */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  rows="5"
                  className="w-full px-5 py-3 card-base rounded-lg text-dark-text placeholder-dark-muted outline-none transition-all duration-300 focus:border-aurora-cyan/50 focus:shadow-glow-cyan resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={!isLoading ? { scale: 1.02 } : {}}
                whileTap={!isLoading ? { scale: 0.98 } : {}}
                className="w-full py-3 px-6 bg-gradient-to-r from-aurora-cyan via-aurora-blue to-aurora-violet rounded-lg font-medium text-dark-bg flex items-center justify-center gap-2 hover:shadow-glow-cyan transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-dark-bg border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Success Message */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 card-base rounded-lg border border-aurora-cyan/30 bg-aurora-cyan/10 text-aurora-cyan flex items-center gap-2"
                >
                  <MessageCircle size={20} />
                  <p className="font-semibold">Message sent successfully! I'll get back to you soon.</p>
                </motion.div>
              )}
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">
            Or reach out on social media:
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <motion.a
              href="https://github.com/Cerberus727"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="p-4 glass rounded-lg border border-aurora-cyan/20 hover:border-aurora-cyan/50 text-aurora-cyan hover:shadow-glow transition-all duration-300"
            >
              <Github size={24} />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/ashutosh-das-41808128b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="p-4 glass rounded-lg border border-aurora-violet/20 hover:border-aurora-violet/50 text-aurora-violet hover:shadow-glow-violet transition-all duration-300"
            >
              <Linkedin size={24} />
            </motion.a>

            <motion.a
              href="https://leetcode.com/u/ashutosh263646/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="p-4 glass rounded-lg border border-orange-500/20 hover:border-orange-500/50 text-orange-400 hover:shadow-glow transition-all duration-300"
            >
              <Code2 size={24} />
            </motion.a>

            <motion.a
              href="https://leetcode.com/u/also_ashutosh_/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="p-4 glass rounded-lg border border-yellow-500/20 hover:border-yellow-500/50 text-yellow-400 hover:shadow-glow transition-all duration-300"
            >
              <Code2 size={24} />
            </motion.a>

            <motion.a
              href="mailto:ashutosh263646@gmail.com"
              whileHover={{ scale: 1.2, y: -5 }}
              className="p-4 glass rounded-lg border border-aurora-blue/20 hover:border-aurora-blue/50 text-aurora-blue transition-all duration-300"
            >
              <Mail size={24} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
