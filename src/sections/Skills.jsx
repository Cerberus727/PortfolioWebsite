import React from 'react';
import { motion } from 'framer-motion';
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiLinux,
  SiTensorflow,
  SiFirebase,
  SiExpress,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiPostgresql,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiPytorch,
  SiDocker,
  SiAmazon,
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      name: 'Programming',
      icon: '💻',
      skills: [
        { name: 'Python', icon: SiPython, color: 'text-blue-400' },
        { name: 'C++', icon: SiCplusplus, color: 'text-blue-500' },
        { name: 'C', icon: SiCplusplus, color: 'text-gray-300' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-300' },
        { name: 'Java', icon: null, color: 'text-orange-500' },
        { name: 'R', icon: SiPython, color: 'text-blue-600' },
        { name: 'SQL', icon: SiPostgresql, color: 'text-blue-400' },
      ],
    },
    {
      name: 'Web Development',
      icon: '🌐',
      skills: [
        { name: 'React', icon: SiReact, color: 'text-cyan-400' },
        { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
        { name: 'Express', icon: SiExpress, color: 'text-gray-300' },
        { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
        { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500' },
        { name: 'CSS', icon: SiCss3, color: 'text-blue-400' },
        { name: 'TailwindCSS', icon: SiTailwindcss, color: 'text-cyan-400' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-400' },
        { name: 'FastAPI', icon: SiPython, color: 'text-green-500' },
        { name: 'Streamlit', icon: SiPython, color: 'text-red-400' },
      ],
    },
    {
      name: 'AI / ML',
      icon: '🤖',
      skills: [
        { name: 'TensorFlow', icon: SiTensorflow, color: 'text-orange-400' },
        { name: 'Scikit-Learn', icon: SiScikitlearn, color: 'text-orange-400' },
        { name: 'NumPy', icon: SiNumpy, color: 'text-blue-500' },
        { name: 'Pandas', icon: SiPandas, color: 'text-purple-400' },
        { name: 'Sentence Transformers', icon: SiPython, color: 'text-blue-400' },
        { name: 'YOLOv8', icon: SiPython, color: 'text-yellow-400' },
        { name: 'PyTorch', icon: SiPytorch, color: 'text-orange-500' },
        { name: 'LangChain', icon: SiPython, color: 'text-emerald-400' },
        { name: 'RAG/AgenticRAG', icon: SiPython, color: 'text-blue-400' },
        { name: 'VectorDB', icon: SiMongodb, color: 'text-green-500' },
      ],
    },
    {
      name: 'Tools & DevOps',
      icon: '🛠️',
      skills: [
        { name: 'Git', icon: SiGit, color: 'text-orange-500' },
        { name: 'Linux', icon: SiLinux, color: 'text-gray-300' },
        { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-500' },
        { name: 'Docker', icon: SiDocker, color: 'text-blue-500' },
        { name: 'AWS', icon: SiAmazon, color: 'text-orange-400' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute top-1/2 -left-80 w-80 h-80 bg-aurora-cyan/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-aurora-violet/5 rounded-full blur-3xl -z-10"></div>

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
            Skills & Technologies
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-aurora-cyan via-aurora-violet to-aurora-blue rounded-full"></div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              variants={cardVariants}
              className="card-base rounded-xl p-6 hover:shadow-soft-lg transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-lg font-semibold text-dark-text">{category.name}</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((skill) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{
                        scale: 1.08,
                        y: -2,
                        boxShadow: '0 4px 12px rgba(0, 229, 255, 0.15)',
                      }}
                      className="rounded-lg p-3 text-center cursor-pointer border border-aurora-cyan/10 hover:border-aurora-cyan/30 transition-all duration-300 group bg-aurora-cyan/5 hover:bg-aurora-cyan/10"
                    >
                      {IconComponent ? (
                        <div className={`text-2xl mb-1.5 ${skill.color} group-hover:scale-110 transition-transform`}>
                          <IconComponent />
                        </div>
                      ) : (
                        <div className="text-2xl mb-1.5">⚡</div>
                      )}
                      <p className="text-xs font-medium text-dark-text group-hover:text-aurora-cyan transition-colors line-clamp-2">
                        {skill.name}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: 'Problem Solving',
              desc: 'Strong algorithmic thinking and DSA fundamentals',
              icon: '🎯',
            },
            {
              title: 'System Design',
              desc: 'Scalable architecture and optimization',
              icon: '🏗️',
            },
            {
              title: 'Continuous Learning',
              desc: 'Always exploring new technologies and frameworks',
              icon: '📚',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="card-base rounded-lg p-6"
            >
              <p className="text-2xl mb-3">{item.icon}</p>
              <h4 className="font-semibold text-dark-text mb-2">{item.title}</h4>
              <p className="text-sm text-dark-muted">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
