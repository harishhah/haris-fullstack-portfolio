import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data/portfolioData';
import AnimatedHeading from './AnimatedHeading';

const Contact = () => {
  const iconMap: Record<string, React.ElementType> = {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaPhone,
  };

  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedHeading
            label="Contact"
            title="Let's build something that works."
            subtitle="Have a product in mind, a project that needs a developer, or a team that needs an experienced full stack engineer? I'd like to hear about it."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="space-y-3 mb-8"
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-primary w-full justify-center text-base py-4"
            >
              <FaEnvelope className="w-4 h-4" />
              Send Me an Email
            </a>

            <a
              href={`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`}
              className="btn-primary w-full justify-center text-base py-4 bg-emerald-600 hover:bg-emerald-700"
            >
              <FaPhone className="w-4 h-4" />
              Call Me at {personalInfo.phone}
            </a>

            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] || FaEnvelope;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary justify-center text-sm py-3"
                  >
                    <Icon className="w-4 h-4" />
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <div className="card-base p-5">
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-emerald-600">
                  Available for new projects
                </span>
              </div>
              <p className="text-sm text-gray-500">
                I typically respond within 24 hours. Remote collaboration worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
