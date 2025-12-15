import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Zap, Brain, Rocket } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const skills = [
    { icon: Code2, label: 'Full-Stack Dev', color: 'from-aurora-cyan to-aurora-blue' },
    { icon: Brain, label: 'AI/ML Engineer', color: 'from-aurora-violet to-aurora-cyan' },
    { icon: Zap, label: 'Problem Solver', color: 'from-aurora-blue to-aurora-green' },
    { icon: Rocket, label: 'System Designer', color: 'from-aurora-green to-aurora-violet' },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Subtle background element */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-aurora-violet/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 heading-gradient">
            About Me
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-aurora-cyan via-aurora-violet to-aurora-blue rounded-full"></div>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {/* Text Content */}
          <div className="space-y-6 max-w-3xl">
            <motion.p
              variants={itemVariants}
              className="text-dark-text text-base leading-relaxed"
            >
              I'm an <span className="text-aurora-cyan font-medium">Electronics and Computer Engineering student</span> passionate about crafting innovative solutions where hardware and software converge. My engineering journey is driven by curiosity and an obsession with elegant problem-solving.
            </motion.p>

            <motion.p
              variants={itemVariants}
             className="text-dark-text text-base leading-relaxed"
>
  I specialize in <span className="text-aurora-violet font-medium">full-stack development</span>, crafting scalable applications from pixel-precise interfaces to production-grade backends. My core focus lies in building <span className="text-aurora-blue font-medium">AI/ML-powered agents</span> — intelligent systems that reason over data, interact through natural language, and integrate seamlessly into real-world workflows, with a strong emphasis on <span className="text-aurora-cyan font-medium">system design</span>.

            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-dark-text text-base leading-relaxed"
            >
              Beyond code, I actively explore emerging technologies, refine my problem-solving skills through competitive programming, and contribute to building practical systems. I maintain a disciplined fitness routine and enjoy gaming as a way to sharpen focus and strategic thinking.

            </motion.p>
          </div>

          {/* Animated Skill Highlights */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -8 }}
                  className="card-base rounded-xl p-6 text-center group"
                >
                  <div className={`inline-block p-3 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-15 group-hover:bg-opacity-25 transition-all duration-300 mb-4`}>
                    <IconComponent className="w-6 h-6 text-aurora-cyan group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="font-medium text-dark-text group-hover:text-aurora-cyan transition-colors">{skill.label}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4"
          >
            <div className="card-base rounded-lg p-6 text-center">
              <p className="text-3xl font-bold heading-gradient">
                15+
              </p>
              <p className="text-sm text-dark-muted mt-2">Projects</p>
            </div>

            <div className="card-base rounded-lg p-6 text-center">
              <p className="text-3xl font-bold heading-gradient">
                20+
              </p>
              <p className="text-sm text-dark-muted mt-2">Technologies</p>
            </div>

            <div className="card-base rounded-lg p-6 text-center">
              <p className="text-3xl font-bold heading-gradient">
                3+
              </p>
              <p className="text-sm text-dark-muted mt-2">Years of Code</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
