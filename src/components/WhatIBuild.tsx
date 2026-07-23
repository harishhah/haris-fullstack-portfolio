import React from 'react';
import { motion } from 'framer-motion';
import { FaServer, FaCode, FaBrain, FaCogs, FaBuilding, FaDesktop } from 'react-icons/fa';
import { whatIBuild } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const iconMap: Record<string, React.ElementType> = {
  layers: FaCode,
  server: FaServer,
  brain: FaBrain,
  workflow: FaCogs,
  building: FaBuilding,
  monitor: FaDesktop,
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.3 + i * 0.07, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const WhatIBuild = () => {
  return (
    <section id="what-i-build" className="py-16 md:py-20 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-6xl mx-auto"
        >
          <AnimatedHeading
            label="What I Build"
            title="Systems that run real businesses"
            subtitle="From SaaS platforms to desktop apps with hardware integrations — I build software that solves actual business problems."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {whatIBuild.map((item, i) => {
              const Icon = iconMap[item.icon] || FaCode;
              return (
                <motion.div
                  key={item.title}
                  variants={cardVariants}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="card-interactive p-5 group"
                >
                  <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-gray-900 transition-colors duration-300">
                    <Icon className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIBuild;
