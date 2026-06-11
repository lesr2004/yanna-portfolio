'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-matcha-900 mb-12 text-center">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="relative">
              <div className="bg-gradient-to-br from-matcha-200 to-matcha-400 rounded-lg p-8">
                <p className="text-matcha-900 text-lg leading-relaxed mb-6">
                  I'm a passionate developer with a deep love for creating elegant solutions to complex problems. With expertise in modern web technologies, I craft applications that are not just functional, but beautiful and intuitive.
                </p>

                <p className="text-matcha-900 text-lg leading-relaxed">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <div className="p-6 bg-matcha-50 rounded-lg border-l-4 border-matcha-600">
                <h3 className="text-xl font-bold text-matcha-900 mb-2">🎓 Education</h3>
                <p className="text-matcha-700">
                  Computer Science background with continuous learning in modern web development
                </p>
              </div>

              <div className="p-6 bg-matcha-50 rounded-lg border-l-4 border-matcha-600">
                <h3 className="text-xl font-bold text-matcha-900 mb-2">💼 Experience</h3>
                <p className="text-matcha-700">
                  2+ years building production-ready applications with React, Node.js, and cloud technologies
                </p>
              </div>

              <div className="p-6 bg-matcha-50 rounded-lg border-l-4 border-matcha-600">
                <h3 className="text-xl font-bold text-matcha-900 mb-2">🚀 Passion</h3>
                <p className="text-matcha-700">
                  Driven to create user-centric solutions and contribute to innovative projects
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
