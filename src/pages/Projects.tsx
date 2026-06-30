import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
const projectImages = [
{
  url: "/WhatsApp_Image_2026-06-29_at_11.09.36_PM_(4).jpg",
  label: 'Project Screenshot 1'
},
{
  url: "/WhatsApp_Image_2026-06-29_at_11.09.36_PM_(2).jpg",
  label: 'Project Screenshot 2'
},
{
  url: "/WhatsApp_Image_2026-06-29_at_11.09.36_PM_(1).jpg",
  label: 'Project Screenshot 3'
},
{
  url: "/WhatsApp_Image_2026-06-29_at_11.09.36_PM_(3).jpg",
  label: 'Project Screenshot 4'
}];

const features = [
'Real-time Data Syncing',
'User Authentication',
'Responsive UI/UX',
'Push Notifications',
'Offline Capabilities',
'Advanced Analytics'];

export function Projects() {
  return (
    <div className="space-y-16">
      <section className="space-y-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="flex-1 space-y-6">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}>
              
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-500">
                Featured Project
              </span>
              <h2 className="mt-2 text-4xl font-bold text-zinc-100 sm:text-5xl">
                Ala Mahlak
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                A comprehensive mobile solution designed to streamline user
                workflows and provide a seamless experience. Built with Flutter
                and Firebase, Ala Mahlak showcases advanced state management and
                clean architecture principles.
              </p>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                delay: 0.2
              }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              
              {features.map((feature) =>
              <div
                key={feature}
                className="flex items-center gap-3 text-zinc-300">
                
                  <CheckCircle2 className="h-5 w-5 text-blue-500" />
                  <span>{feature}</span>
                </div>
              )}
            </motion.div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700">
                
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </a>
              <a
                href="https://github.com/haneenhasaan0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-100 transition-all hover:bg-zinc-800">
                
                <Github className="mr-2 h-4 w-4" />
                GitHub Repository
              </a>
            </div>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="lg:w-1/3">
            
            <div className="aspect-[9/16] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl">
              <img
                src={projectImages[0].url}
                alt="Ala Mahlak Main"
                className="h-full w-full object-cover" />
              
            </div>
          </motion.div>
        </div>
      </section>

      <section className="space-y-8">
        <h3 className="text-2xl font-bold text-zinc-100">Project Gallery</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projectImages.map((image, index) =>
          <motion.div
            key={index}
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
            transition={{
              delay: index * 0.1
            }}
            className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            
              <img
              src={image.url}
              alt={image.label}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent p-6 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-medium text-white">
                  {image.label}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>);

}