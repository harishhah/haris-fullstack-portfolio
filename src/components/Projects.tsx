import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.3 + i * 0.08, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const Projects = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'case-study'>('all');

  const filteredProjects = filter === 'case-study'
    ? projects.filter(p => p.type === 'case-study')
    : projects;

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-6xl mx-auto"
        >
          <AnimatedHeading
            label="Projects"
            title="Selected Work"
            subtitle="A selection of projects I've built — from enterprise platforms to production desktop applications."
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex gap-2 mb-8"
          >
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setFilter('case-study')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                filter === 'case-study'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Case Studies
            </button>
          </motion.div>

          <div className="space-y-4">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="card-interactive overflow-hidden"
              >
                {project.type === 'case-study' ? (
                  <div>
                    <div className="p-5 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-1.5">
                            <span className="mono text-xs text-gray-400">
                              {String(project.id).padStart(2, '0')}
                            </span>
                            {project.featured && (
                              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-600 rounded-md">
                                Featured
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                            {project.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {project.tagline}
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary text-sm py-2 px-4"
                            >
                              <FaExternalLinkAlt className="w-3.5 h-3.5" />
                              Live
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary text-sm py-2 px-4"
                          >
                            <FaGithub className="w-3.5 h-3.5" />
                            Code
                          </a>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => toggleExpand(project.id)}
                        className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        {expandedId === project.id ? 'Less detail' : 'Read case study'}
                        {expandedId === project.id ? <FaAngleUp className="w-3 h-3" /> : <FaAngleDown className="w-3 h-3" />}
                      </button>
                    </div>

                    <AnimatePresence>
                      {expandedId === project.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 md:px-6 pb-5 md:pb-6 border-t border-gray-100 pt-5">
                            <div className="grid md:grid-cols-2 gap-5">
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wider">
                                  Problem
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                  {project.problem}
                                </p>
                              </div>
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wider">
                                  Solution
                                </h4>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                  {project.solution}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4">
                              <h4 className="text-sm font-semibold text-gray-900 mb-2.5 uppercase tracking-wider">
                                Key Highlights
                              </h4>
                              <div className="grid sm:grid-cols-2 gap-1.5">
                                {project.highlights?.map((h, idx) => (
                                  <div key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                    <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0" />
                                    {h}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="mt-4">
                              <h4 className="text-sm font-semibold text-gray-900 mb-1.5 uppercase tracking-wider">
                                Role
                              </h4>
                              <p className="text-sm text-gray-600">{project.role}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <span className="mono text-xs text-gray-400 block mb-1">
                          {String(project.id).padStart(2, '0')}
                        </span>
                        <h3 className="text-base font-bold text-gray-900">
                          {project.name}
                        </h3>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-gray-900 transition-colors"
                            aria-label="Live demo"
                          >
                            <FaExternalLinkAlt className="w-4 h-4" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-gray-900 transition-colors"
                          aria-label="GitHub"
                        >
                          <FaGithub className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed mb-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
