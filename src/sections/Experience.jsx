import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Code } from 'lucide-react';

const Experience = () => {
  const timeline = [
    {
      type: 'internship',
      title: 'Samsung PRISM Intern',
      organization: 'Samsung R&D',
      description: 'Engineered an AI-powered intelligent chatbot for LSM & USM systems, collaborating with cross-functional research and engineering teams to design scalable architectures, optimize response accuracy, and integrate the solution into enterprise workflows.',
      date: 'September 2025 - present',
      icon: Code,
      color: 'from-aurora-cyan to-aurora-blue',
    },
    {
      type: 'internship',
      title: 'AI/ML project intern',
      organization: 'Indian Institute of Technology, Guwahati - TIDF',
      description: 'Contributing to ML projects on real-world problems, improving preprocessing efficiency  on large datasets.Experimenting with 5+ ML models to enhance accuracy and deployment readiness',
      date: 'August 2025',
      icon: Code,
      color: 'from-aurora-blue to-aurora-violet',
    },

    {
      type: 'achievement',
      title: 'Competitive Programming',
      organization: 'LeetCode & Codeforces',
      description: 'Achieved Knight badge on LeetCode (top 4% globally), solving 700+ Data Structures & Algorithms problems across multiple platforms. Pupil-rated on Codeforces with consistent participation in competitive programming contests.',
      date: 'Ongoing',
      icon: Trophy,
      color: 'from-aurora-violet to-aurora-cyan',
    },
    {
      type: 'project',
      title: 'Open Source Contributions',
      organization: 'GirlScript Summer of Code (GSSoc)',
      description: 'Contributing to open-source projects and collaborating with developers worldwide. Working on various projects involving web development, machine learning, and software engineering best practices.',
      date: '2025',
      icon: Code,
      color: 'from-aurora-green to-aurora-blue',
    },
    
    {
      type: 'club',
      title: 'Technical - member ',
      organization: 'Hackclub VIT Chennai',
      description: ' Organized coding events and hackathons with 200+ student participants, fostering collaboration and technical skill . Active part of the competitive programming team .',
      date: 'September 2024 - present',
      icon: Code,
      color: 'from-aurora-cyan to-aurora-green',
    },
    {
      type: 'club',
      title: 'Technical - member ',
      organization: 'IEEE Computer Society VIT Chennai',
      description: 'Worked on various technical projects. Organized hackathon with 200+student participants fostering collaboration and technical skill',
      date: 'July 2024 - July 2025',
      icon: Code,
      color: 'from-aurora-violet to-aurora-green',
    },
  ];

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
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-aurora-violet/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 heading-gradient">
            Experience & Achievements
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-aurora-cyan via-aurora-violet to-aurora-blue rounded-full"></div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-aurora-cyan via-aurora-violet to-aurora-blue md:transform md:-translate-x-1/2"></div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-16">
            {timeline.map((item, index) => {
              const IconComponent = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${isEven ? '' : 'md:[direction:rtl]'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-6 w-3 h-3 bg-gradient-to-r from-aurora-cyan to-aurora-violet rounded-full transform md:-translate-x-1.5 ring-4 ring-dark-bg"></div>

                  {/* Content */}
                  <div className={`ml-10 md:ml-0 ${isEven ? '' : 'md:[direction:ltr]'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="card-base rounded-xl p-6"
                    >
                      {/* Icon and Date */}
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-2.5 rounded-lg bg-gradient-to-r ${item.color} bg-opacity-15`}>
                          <IconComponent className="text-aurora-cyan" size={20} />
                        </div>
                        <span className="text-xs font-medium text-aurora-cyan bg-aurora-cyan/10 px-2.5 py-1 rounded-full border border-aurora-cyan/20">
                          {item.date}
                        </span>
                      </div>

                      {/* Content */}
                      <h3 className="text-lg font-semibold text-dark-text mb-2">{item.title}</h3>
                      <p className="text-sm text-aurora-cyan font-medium mb-3">
                        {item.organization}
                      </p>
                      <p className="text-dark-muted text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {/* Badge */}
                      <div className="mt-4 inline-block text-xs font-medium text-dark-text bg-aurora-cyan/10 px-2.5 py-1 rounded-full border border-aurora-cyan/20 capitalize">
                        {item.type}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        
      </div>
    </section>
  );
};

export default Experience;
