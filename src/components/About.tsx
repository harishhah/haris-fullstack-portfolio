import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} custom={0} className="mb-8">
            <p className="section-label">About</p>
            <h2 className="section-title mb-4">
              Who I Am
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-10">
            <motion.div variants={fadeUp} custom={1} className="md:col-span-3 space-y-4">
              <p className="text-base text-gray-600 leading-relaxed">
                I'm Haris — a full stack developer with 3+ years of professional experience building
                production software. I work primarily with Node.js, React, PostgreSQL, and Docker,
                and I've shipped systems across healthcare, hospitality, HR, and enterprise SaaS.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                I enjoy solving complex backend problems — designing APIs, building microservices,
                integrating third-party systems, and making sure things actually work reliably in
                production. I've worked with AI and LLM APIs to build intelligent features, and
                I've set up n8n workflows to automate business processes that used to take hours.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                What matters to me is building software that solves real problems. Not just
                writing code — understanding the business, the users, and why the system needs to
                exist. I care about code quality, system reliability, and shipping products that
                people actually depend on.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                I'm based in Pakistan and available for remote collaboration worldwide. I've worked
                with international teams across different time zones and I'm comfortable with async
                communication, documentation, and taking ownership of features end to end.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={2} className="md:col-span-2">
              <div className="space-y-3">
                <div className="card-base p-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Experience</span>
                  <p className="text-lg font-semibold text-gray-900 mt-1">3+ Years</p>
                </div>
                <div className="card-base p-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Focus</span>
                  <p className="text-lg font-semibold text-gray-900 mt-1">Full Stack & Backend</p>
                </div>
                <div className="card-base p-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Location</span>
                  <p className="text-lg font-semibold text-gray-900 mt-1">Pakistan</p>
                </div>
                <div className="card-base p-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Availability</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <p className="text-lg font-semibold text-gray-900">Remote Worldwide</p>
                  </div>
                </div>
                <div className="card-base p-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Contact</span>
                  <p className="text-base font-semibold text-gray-900 mt-1">{personalInfo.phone}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
