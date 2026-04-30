import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const Projects = () => {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [showMessage, setShowMessage] = useState(false);

  const handleLiveDemoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const
      }
    }
  };

  const filteredProjects = filter === 'featured' 
    ? projects.filter(project => project.featured)
    : projects;

  const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
    <motion.div
      variants={itemVariants}
      custom={index}
      whileHover={{ 
        scale: 1.03, 
        y: -10,
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
      }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl card-hover border border-gray-100 dark:border-gray-700"
    >
      {/* Project Image Placeholder */}
      <div className="h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-4xl font-bold mb-2">🚀</div>
            <div className="text-lg font-medium">Project Preview</div>
          </div>
        </div>
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
          {project.name}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech, techIndex) => (
            <span
              key={tech}
              className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleLiveDemoClick}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 gradient-bg text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
          >
            <FaExternalLinkAlt className="w-4 h-4" />
            Live Demo
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
          >
            <FaGithub className="w-4 h-4" />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore my recent work and personal projects that showcase my skills and experience
            </p>
            <div className="w-20 h-1 gradient-bg mx-auto rounded-full mt-4"></div>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div variants={itemVariants} className="flex justify-center mb-12">
            <div className="inline-flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                  filter === 'all'
                    ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                All Projects ({projects.length})
              </button>
              <button
                onClick={() => setFilter('featured')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                  filter === 'featured'
                    ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Featured ({projects.filter(p => p.featured).length})
              </button>
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* View More Button */}
          {filter === 'featured' && (
            <motion.div variants={itemVariants} className="text-center mt-12">
              <button
                onClick={() => setFilter('all')}
                className="btn-secondary"
              >
                View All Projects
              </button>
            </motion.div>
          )}

          {/* Additional Info */}
          <motion.div variants={itemVariants} className="mt-16 text-center">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Interested in Collaboration?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Message Popup */}
      {showMessage && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowMessage(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 z-50 max-w-sm mx-4"
          >
            <div className="text-center">
              <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <FaExternalLinkAlt className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Private Project
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                This project is not available for public viewing due to confidentiality reasons. Please contact me directly for more information.
              </p>
              <button
                onClick={() => setShowMessage(false)}
                className="mt-4 px-4 py-2 gradient-bg text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
};

export default Projects;
