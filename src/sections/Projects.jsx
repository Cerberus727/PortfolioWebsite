import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'FloatChat AI',
      subtitle: 'Ocean Data Intelligence',
      description: 'An AI-powered ocean data intelligence platform enabling natural-language querying of ARGO float datasets. Features a visually immersive, ocean-themed interface for exploring large-scale geospatial and time-series data with interactive visualization.',
      tech: ['React 18', 'FastAPI', 'Three.js', 'PostgreSQL', 'ChromaDB', 'Groq AI'],
      image: '/images/float.png',
      github: 'https://github.com/Cerberus727/FloatChatAI',
      demo: 'https://float-chart-ai.vercel.app/',
    },
    {
      id: 2,
      title: 'MedVision AI',
      subtitle: 'Tumor Detection & Surgical Simulation',
      description: 'An AI-powered medical imaging system for real-time tumor detection across CT, MRI, and ultrasound scans. Combines YOLOv8-based detection with severity mapping and interactive surgical navigation workflows for clinical decision support.',
      tech: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'Medical Imaging'],
      image: '/images/medvision.jpeg',
      github: 'https://github.com/Cerberus727/MedVisionAI',
      demo: 'https://demo.example.com',
    },
    {
      id: 3,
      title: 'Aura Finance',
      subtitle: 'Autonomous Treasury Intelligence',
      description: 'An AI-driven financial analysis platform transforming raw Excel data into actionable insights. Functions as a virtual CFO assistant with automated analytics, forecasting, and executive-level summaries for strategic decision-making.',
      tech: ['React 18', 'FastAPI', 'Pandas', 'Chart.js'],
      image: '/images/aura.png',
      github: 'https://github.com/Cerberus727/AuraFinance',
      demo: 'https://aura-the-autonomus-treasury-analyst.vercel.app/',
    },
    {
      id: 4,
      title: 'HouseHub',
      subtitle: 'Property Rental & Management Platform',
      description: 'A full-stack property rental and management platform with authentication, real-time messaging, advanced search, and comprehensive user dashboards. Built for scalability and production-ready deployment at enterprise scale.',
      tech: ['React', 'Node.js', 'Express', 'SQLite', 'JWT', 'Socket.IO'],
      image: '/images/househub.png',
      github: 'https://github.com/Cerberus727/HouseHub',
      demo: 'https://house-hub-delta.vercel.app/',
    },
    {
      id: 5,
      title: 'Persona-Driven AI Document Analyzer',
      subtitle: 'Expert-Level Document Intelligence',
      description: 'An intelligent document analysis system that adapts its insights based on user roles and objectives. Simulates expert-level reasoning by extracting the most relevant information from large document collections with contextual accuracy.',
      tech: ['Python', 'Sentence Transformers', 'PyMuPDF', 'Scikit-learn'],
      image: '/images/persona.png',
      github: 'https://github.com/Cerberus727/Persona',
      demo: 'https://demo.example.com',
    },
    {
      id: 6,
      title: 'Legal Document Analyzer',
      subtitle: 'AI-Powered Case Insight Engine',
      description: 'An AI system for analyzing legal documents, extracting key clauses, risks, and precedents. Designed to assist legal professionals with faster case understanding and intelligent decision support backed by advanced NLP.',
      tech: ['Python', 'NLP', 'Transformer Models', 'Document Processing'],
      image: '/images/legaldocument.jpeg',
      github: 'https://github.com/Cerberus727/LegalDocumentAnalyzer',
      demo: 'https://demo.example.com',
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
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-aurora-blue/5 rounded-full blur-3xl -z-10"></div>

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
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-aurora-cyan via-aurora-violet to-aurora-blue rounded-full"></div>
        </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group card-base rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Project Image with Overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-aurora-cyan/5 to-aurora-violet/5 flex-shrink-0">
                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Fallback gradient if image doesn't load */}
               

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-aurora-cyan/20 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>

                  {/* Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-bg/30 pointer-events-none"></div>
                </div>

                {/* Project Card Content */}
                <div className="p-6 h-full flex flex-col flex-grow">
                  {/* Title with Subtitle */}
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-dark-text group-hover:text-aurora-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs text-aurora-cyan font-medium mt-1 uppercase tracking-wide">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-dark-muted text-sm mb-6 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="inline-block text-xs px-2.5 py-1 rounded-full border border-aurora-cyan/20 text-aurora-cyan bg-aurora-cyan/5 hover:border-aurora-cyan/40 hover:bg-aurora-cyan/10 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3 mt-auto">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-aurora-cyan/10 border border-aurora-cyan/30 text-aurora-cyan text-sm font-medium hover:bg-aurora-cyan/20 hover:border-aurora-cyan/60 hover:shadow-glow-cyan transition-all duration-300"
                    >
                      <Github size={16} />
                      GitHub
                    </motion.a>

                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-aurora-violet/10 border border-aurora-violet/30 text-aurora-violet text-sm font-medium hover:bg-aurora-violet/20 hover:border-aurora-violet/60 hover:shadow-glow-violet transition-all duration-300"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, boxShadow: '0 0 12px rgba(0, 229, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 card-base rounded-lg border border-aurora-cyan/30 text-aurora-cyan hover:border-aurora-cyan/50 font-medium transition-all duration-300"
          >
            View All Projects →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
