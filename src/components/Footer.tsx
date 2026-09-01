import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaArrowUp } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200">
      <div className="container mx-auto px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">HS</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                Haris Shah
              </span>
            </div>
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
              Full Stack Developer building production-grade software systems.
              Available for remote work worldwide.
            </p>
            <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
              <FaPhone className="w-3.5 h-3.5" />
              <a
                href={`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="hover:text-gray-900 transition-colors"
              >
                {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-3">
                Links
              </h4>
              <div className="space-y-2">
                {[
                  { name: 'About', href: '#about' },
                  { name: 'Projects', href: '#projects' },
                  { name: 'Experience', href: '#experience' },
                  { name: 'Contact', href: '#contact' },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-sm text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-3">
                Connect
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const IconComponent = link.icon === 'FaGithub' ? FaGithub :
                                       link.icon === 'FaLinkedin' ? FaLinkedin :
                                       link.icon === 'FaPhone' ? FaPhone : FaEnvelope;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-all duration-200"
                      aria-label={link.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-200 transition-all duration-200"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
