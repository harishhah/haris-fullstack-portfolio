import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

const wordVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.4,
      delay: i * 0.05,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  })
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const AnimatedHeading = ({ label, title, subtitle }: AnimatedHeadingProps) => {
  const words = title.split(' ');

  return (
    <div className="mb-10">
      <motion.p
        variants={fadeUp}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="section-label"
      >
        {label}
      </motion.p>
      <h2 className="section-title mb-4">
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="inline-block mr-[0.28em]"
          >
            {word}
          </motion.span>
        ))}
      </h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          custom={words.length * 0.05 + 0.15}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="section-subtitle"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default AnimatedHeading;
