import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Globe,
  GitBranch,
  Layers,
  Smartphone,
  Cpu,
  Cloud } from
'lucide-react';
const skills = [
{
  name: 'Flutter',
  icon: Smartphone
},
{
  name: 'Dart',
  icon: Code2
},
{
  name: 'Firebase',
  icon: Cloud
},
{
  name: 'REST APIs',
  icon: Globe
},
{
  name: 'Git & GitHub',
  icon: GitBranch
},
{
  name: 'Clean Architecture',
  icon: Layers
},
{
  name: 'State Management',
  icon: Cpu
},
{
  name: 'Responsive UI',
  icon: Smartphone
}];

export function About() {
  return (
    <div className="space-y-20">
      <section className="flex flex-col gap-12 lg:flex-row lg:items-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          className="relative flex-shrink-0 mx-auto lg:mx-0">
          
          <div className="absolute -inset-4 rounded-2xl bg-blue-600/10 blur-2xl" />
          <div className="relative h-80 w-64 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 sm:h-96 sm:w-80">
            <img
              src="/WhatsApp_Image_2026-06-29_at_11.09.36_PM.jpg"
              alt="Haneen Hassan"
              className="h-full w-full object-cover" />
            
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="flex-1">
          
          <h2 className="text-3xl font-bold text-zinc-100 sm:text-4xl">
            About Me
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-zinc-400">
            <p>
              Computer Science graduate and Flutter Developer with hands-on
              experience in mobile application development and software
              projects. Passionate about building user-friendly applications and
              seeking an opportunity to gain practical experience and further
              develop professional skills.
            </p>
            <p>
              My journey in tech is driven by a desire to solve real-world
              problems through elegant code and intuitive design. I thrive in
              collaborative environments and am always eager to learn new
              technologies and best practices.
            </p>
          </div>
        </motion.div>
      </section>

      <section>
        <motion.h3
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          className="text-2xl font-bold text-zinc-100">
          
          Technical Skills
        </motion.h3>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) =>
          <motion.div
            key={skill.name}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            className="group flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-blue-500/50 hover:bg-zinc-900">
            
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <skill.icon className="h-5 w-5" />
              </div>
              <span className="font-medium text-zinc-300 group-hover:text-zinc-100">
                {skill.name}
              </span>
            </motion.div>
          )}
        </div>
      </section>
    </div>);

}