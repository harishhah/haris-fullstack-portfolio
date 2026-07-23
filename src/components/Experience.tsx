import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { experience } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const cardVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-20 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedHeading
            label="Experience"
            title="Where I've Worked"
            subtitle="My career progression from web development to full stack and AI-integrated systems."
          />

          <div className="relative">
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gray-200" />

            <div className="space-y-8">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  variants={cardVariants}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="relative pl-8 md:pl-20"
                >
                  <div className="absolute left-0 md:left-8 top-1 w-2 h-2 -translate-x-[3.5px] bg-gray-900 rounded-full" />

                  <div className="card-interactive p-5 md:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          {exp.position}
                        </h3>
                        <p className="text-sm font-medium text-gray-900">
                          {exp.company}
                        </p>
                      </div>
                      <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                        <FaBriefcase className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="w-3 h-3" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">
                      {exp.description}
                    </p>

                    <div className="space-y-1.5">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-600">
                          <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0" />
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
