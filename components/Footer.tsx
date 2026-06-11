'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: '🐙', url: 'https://github.com/lesr2004', label: 'GitHub' },
    { icon: '💼', url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: '🐦', url: 'https://twitter.com', label: 'Twitter' },
  ];

  return (
    <footer className="bg-matcha-900 text-matcha-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-2">Yanna</h3>
            <p className="text-matcha-300">
              Full-Stack Developer crafting beautiful digital experiences.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-matcha-300 hover:text-matcha-100 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-matcha-700 hover:bg-matcha-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-matcha-700 pt-8">
          <p className="text-center text-matcha-300">
            © {currentYear} Yanna. All rights reserved. | Built with{' '}
            <span className="text-matcha-400">💚</span> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
