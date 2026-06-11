'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-matcha-50 to-matcha-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-matcha-400 to-matcha-600 rounded-full flex items-center justify-center">
              <span className="text-6xl">👨‍💻</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-matcha-900 mb-4">
            Hi, I'm <span className="text-matcha-600">Yanna</span>
          </h1>

          <p className="text-xl md:text-2xl text-matcha-700 mb-6 leading-relaxed">
            Full-Stack Developer | Problem Solver | Tech Enthusiast
          </p>

          <p className="text-lg text-matcha-600 mb-8 max-w-2xl mx-auto">
            I build beautiful, functional web applications and love tackling complex problems with clean code.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#projects"
              className="px-8 py-3 bg-matcha-600 text-white rounded-lg hover:bg-matcha-700 transition-all duration-200 font-semibold text-lg"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-matcha-600 text-matcha-600 rounded-lg hover:bg-matcha-50 transition-all duration-200 font-semibold text-lg"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <svg
            className="w-6 h-6 text-matcha-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
