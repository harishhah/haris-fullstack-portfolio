import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.3 + i * 0.07, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const Process = () => {
  return (
    <section id="process" className="py-16 md:py-20 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedHeading
            label="Process"
            title="How I Work"
            subtitle="A structured approach to building software — from understanding the problem to continuous improvement."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={cardVariants}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="card-interactive p-5 group"
              >
                <span className="mono text-2xl font-bold text-gray-200 group-hover:text-gray-900 transition-colors duration-300">
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
