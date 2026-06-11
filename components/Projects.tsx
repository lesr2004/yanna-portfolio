'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link: string;
  github: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution with product catalog, shopping cart, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: '#',
    github: 'https://github.com/lesr2004',
    image: '🛍️',
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'Real-time task management application with collaboration features and beautiful UI.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    link: '#',
    github: 'https://github.com/lesr2004',
    image: '✅',
  },
  {
    id: 3,
    title: 'Social Analytics Dashboard',
    description:
      'Comprehensive analytics dashboard for tracking social media metrics and engagement.',
    technologies: ['React', 'Chart.js', 'Express', 'PostgreSQL'],
    link: '#',
    github: 'https://github.com/lesr2004',
    image: '📊',
  },
  {
    id: 4,
    title: 'Weather Forecast App',
    description:
      'Interactive weather application with location search, forecasts, and beautiful visualizations.',
    technologies: ['React', 'OpenWeather API', 'CSS Animations'],
    link: '#',
    github: 'https://github.com/lesr2004',
    image: '🌤️',
  },
];

export default function Projects() {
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
    <section id="projects" className="py-20 bg-matcha-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-matcha-900 mb-12 text-center"
        >
          Featured Projects
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-matcha-400 to-matcha-600 p-12 flex items-center justify-center min-h-48">
                <span className="text-7xl">{project.image}</span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-matcha-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-matcha-700 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-matcha-100 text-matcha-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.link}
                    className="flex-1 px-4 py-2 bg-matcha-600 text-white rounded-lg hover:bg-matcha-700 transition-colors text-center font-medium"
                  >
                    View Project
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 border border-matcha-600 text-matcha-600 rounded-lg hover:bg-matcha-50 transition-colors text-center font-medium"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
