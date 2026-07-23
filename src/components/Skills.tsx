import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.3 + i * 0.06, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const Skills = () => {
  const categories = Object.values(skills);

  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedHeading
            label="Skills"
            title="Technical Skills"
            subtitle="Organized by domain. I use these daily to build and ship production software."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category, i) => (
              <motion.div
                key={category.title}
                variants={cardVariants}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="card-interactive p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
