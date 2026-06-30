import React from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Palette,
  Database,
  Globe,
  Zap,
  ShieldCheck } from
'lucide-react';
const services = [
{
  title: 'Custom App Development',
  description:
  "Building high-performance, native-like mobile applications for both iOS and Android using Flutter's powerful framework.",
  icon: Smartphone,
  color: 'blue'
},
{
  title: 'UI/UX Design',
  description:
  'Crafting intuitive and visually stunning user interfaces that provide exceptional user experiences and engagement.',
  icon: Palette,
  color: 'purple'
},
{
  title: 'Firebase Integration',
  description:
  'Implementing robust backend solutions with Firebase, including authentication, real-time databases, and cloud functions.',
  icon: Database,
  color: 'orange'
},
{
  title: 'API Development & Integration',
  description:
  'Connecting your mobile applications with powerful RESTful APIs and third-party services for seamless data flow.',
  icon: Globe,
  color: 'emerald'
},
{
  title: 'Performance Optimization',
  description:
  'Ensuring your applications run smoothly with optimized code, efficient state management, and fast load times.',
  icon: Zap,
  color: 'yellow'
},
{
  title: 'Maintenance & Support',
  description:
  'Providing ongoing support, bug fixes, and updates to keep your applications running at their best.',
  icon: ShieldCheck,
  color: 'rose'
}];

export function Services() {
  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-zinc-100 sm:text-4xl">
          Services
        </h2>
        <p className="mt-4 text-lg text-zinc-400">
          I provide comprehensive mobile development solutions tailored to your
          specific needs, leveraging the latest technologies to bring your ideas
          to life.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) =>
        <motion.div
          key={service.title}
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
          className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 transition-all hover:border-zinc-700 hover:bg-zinc-900">
          
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-600/5 blur-2xl transition-all group-hover:bg-blue-600/10" />

            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800 text-blue-500 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <service.icon className="h-6 w-6" />
            </div>

            <h3 className="text-xl font-bold text-zinc-100">{service.title}</h3>
            <p className="mt-4 leading-relaxed text-zinc-400">
              {service.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>);

}