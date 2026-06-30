import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Home() {
  return (
    <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:gap-20">
      <motion.div
        initial={{
          opacity: 0,
          x: -20
        }}
        animate={{
          opacity: 1,
          x: 0
        }}
        transition={{
          duration: 0.5
        }}
        className="flex-1 text-center lg:text-left">
        
        <motion.span
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.2
          }}
          className="inline-block rounded-full bg-blue-600/10 px-4 py-1.5 text-sm font-medium text-blue-500">
          
          Available for Opportunities
        </motion.span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-100 sm:text-6xl">
          Hi, I'm <span className="text-blue-500">Haneen Hassan</span>
        </h1>
        <h2 className="mt-4 text-xl font-medium text-zinc-400 sm:text-2xl">
          Flutter Developer & Computer Science Graduate
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 mx-auto lg:mx-0">
          Passionate about crafting high-performance, beautiful mobile
          experiences. Specializing in Flutter and Dart to build scalable,
          user-centric applications.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:scale-105 active:scale-95">
            
            View Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/50 px-8 py-4 text-sm font-semibold text-zinc-100 transition-all hover:bg-zinc-800 hover:border-zinc-600">
            
            Contact Me
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 0.5,
          delay: 0.2
        }}
        className="relative flex-shrink-0">
        
        <div className="absolute -inset-4 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-zinc-800 bg-zinc-900 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
          <img
            src="/WhatsApp_Image_2026-06-29_at_11.09.36_PM.jpg"
            alt="Haneen Hassan"
            className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          
        </div>
      </motion.div>
    </div>);

}