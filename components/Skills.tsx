'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: ['Node.js', 'Express', 'Python', 'SQL', 'RESTful APIs', 'GraphQL'],
  },
  {
    category: 'Tools & Technologies',
    icon: '🛠️',
    skills: ['Git', 'Docker', 'AWS', 'Firebase', 'VS Code', 'Webpack'],
  },
  {
    category: 'Soft Skills',
    icon: '💼',
    skills: ['Problem Solving', 'Communication', 'Team Collaboration', 'Project Management', 'Leadership'],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="skills" className="py-20 bg-matcha-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-matcha-900 mb-12 text-center"
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{skillGroup.icon}</span>
                <h3 className="text-2xl font-bold text-matcha-900">
                  {skillGroup.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {skillGroup.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-gradient-to-r from-matcha-100 to-matcha-200 text-matcha-900 rounded-full font-semibold text-sm cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
