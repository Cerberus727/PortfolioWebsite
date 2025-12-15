import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import AuroraBackground from '../components/AuroraBackground';
import TypingAnimation from '../components/TypingAnimation';

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AuroraBackground
      colorStops={['#00d4ff', '#b537f2', '#0066ff']}
      blend={0.5}
      amplitude={1.0}
      speed={0.5}
      className="pt-20"
      wrapperClassName="flex items-center justify-center"
    >
      <section id="home" className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full"
        >
          {/* Main Heading */}
          <motion.div variants={item} className="mb-6">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-4 tracking-tight">
              <span className="heading-gradient">
                Ashutosh Das
              </span>
            </h1>
          </motion.div>

          {/* Animated Subheading */}
          <motion.div variants={item} className="mb-4">
            <div className="text-xl sm:text-2xl text-aurora-cyan font-light tracking-wide">
              <TypingAnimation text="Electronics & Computer Engineering" />
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="text-base sm:text-lg text-dark-text mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Engineering intelligence at the intersection of <span className="text-aurora-cyan font-medium">hardware</span> and <span className="text-aurora-violet font-medium">software</span>.
            <br />
            Building intelligent systems, solving complex problems, crafting elegant solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 12px rgba(0, 229, 255, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#projects')}
              className="px-8 py-3 bg-gradient-to-r from-aurora-cyan to-aurora-blue rounded-lg font-medium text-dark-bg flex items-center justify-center gap-2 hover:shadow-glow-cyan transition-all duration-300"
            >
              View Projects
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 12px rgba(139, 92, 246, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="px-8 py-3 card-base rounded-lg font-medium text-aurora-violet border border-aurora-violet/30 hover:border-aurora-violet/50 hover:shadow-glow-violet transition-all duration-300"
            >
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={item}
            className="flex gap-6 justify-center"
          >
            <motion.a
              href="https://github.com/Cerberus727"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-dark-muted hover:text-aurora-cyan transition-colors duration-300"
            >
              <Github size={28} />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/ashutosh-das-41808128b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-dark-muted hover:text-aurora-cyan transition-colors duration-300"
            >
              <Linkedin size={28} />
            </motion.a>

            <motion.a
              href="mailto:hello@ashutosh.dev"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-dark-muted hover:text-aurora-cyan transition-colors duration-300"
            >
              <Mail size={28} />
            </motion.a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border border-aurora-cyan/20 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 bg-aurora-cyan/40 rounded-full"
              ></motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </AuroraBackground>
  );
};

export default Hero;
