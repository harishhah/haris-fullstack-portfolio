import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: skills.frontend,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: skills.backend,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: skills.database,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Tools",
      icon: "🛠️",
      skills: skills.tools,
      color: "from-orange-500 to-red-500"
    }
  ];

  const SkillBar = ({ skill, index }: { skill: { name: string; level: number }; index: number }) => (
    <motion.div
      variants={itemVariants}
      custom={index}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill.name}
        </span>
        <span className="text-sm font-bold gradient-text">
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ 
            duration: 1.5, 
            delay: index * 0.1,
            ease: [0.25, 0.1, 0.25, 1] as const
          }}
          className="h-full gradient-bg rounded-full relative"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </motion.div>
      </div>
    </motion.div>
  );

  const SkillCard = ({ category, index }: { category: typeof skillCategories[0]; index: number }) => (
    <motion.div
      variants={itemVariants}
      custom={index}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl card-hover border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {category.title}
          </h3>
          <div className={`w-12 h-1 bg-gradient-to-r ${category.color} rounded-full`}></div>
        </div>
        <div className="text-3xl">{category.icon}</div>
      </div>
      
      <div className="space-y-4">
        {category.skills.map((skill, skillIndex) => (
          <SkillBar key={skill.name} skill={skill} index={skillIndex} />
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900/50">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Proficient in modern web technologies with a focus on building scalable and performant applications
            </p>
            <div className="w-20 h-1 gradient-bg mx-auto rounded-full mt-4"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <SkillCard key={category.title} category={category} index={index} />
            ))}
          </div>

          {/* Additional Skills Section */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                Additional Expertise
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "RESTful APIs", "GraphQL", "JWT Authentication", "Unit Testing",
                  "CI/CD", "Agile/Scrum", "Problem Solving", "Team Collaboration",
                  "Code Review", "Performance Optimization", "Security Best Practices",
                  "UI/UX Design Principles"
                ].map((skill, index) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    custom={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-md"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
