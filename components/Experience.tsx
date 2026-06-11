'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  duration: string;
  description: string[];
}

const experience: ExperienceItem[] = [
  {
    id: 1,
    company: 'Tech Solutions Inc.',
    position: 'Senior Developer',
    duration: '2023 - Present',
    description: [
      'Led development of customer-facing React applications',
      'Mentored junior developers and code reviews',
      'Implemented performance optimizations reducing load time by 40%',
    ],
  },
  {
    id: 2,
    company: 'StartUp Labs',
    position: 'Full Stack Developer',
    duration: '2021 - 2023',
    description: [
      'Built and deployed full-stack web applications',
      'Developed RESTful APIs and database schemas',
      'Collaborated with product team on feature implementation',
    ],
  },
  {
    id: 3,
    company: 'Digital Agency Pro',
    position: 'Junior Web Developer',
    duration: '2020 - 2021',
    description: [
      'Created responsive websites for client projects',
      'Maintained and improved existing applications',
      'Gained experience with modern web technologies',
    ],
  },
];

export default function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-matcha-900 mb-12 text-center"
        >
          Experience
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-8"
        >
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative pl-8 pb-8 border-l-2 border-matcha-400"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-4 h-4 bg-matcha-600 rounded-full transform -translate-x-1.5 -translate-y-1"></div>

              <div className="bg-matcha-50 p-6 rounded-lg">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-matcha-900">
                      {exp.position}
                    </h3>
                    <p className="text-matcha-600 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-matcha-600 font-medium mt-2 md:mt-0">
                    {exp.duration}
                  </span>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={idx}
                      className="text-matcha-700 flex items-start gap-3"
                    >
                      <span className="text-matcha-600 font-bold mt-1">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
