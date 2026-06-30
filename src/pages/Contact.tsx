import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
const contactInfo = [
{
  label: 'Email',
  value: 'hassanhaneen380@gmail.com',
  href: 'mailto:hassanhaneen380@gmail.com',
  icon: Mail,
  color: 'blue'
},
{
  label: 'Phone',
  value: '010933835557',
  href: 'tel:010933835557',
  icon: Phone,
  color: 'emerald'
},
{
  label: 'LinkedIn',
  value: 'haneen-hassan-2b4bb9329',
  href: 'https://www.linkedin.com/in/haneen-hassan-2b4bb9329',
  icon: Linkedin,
  color: 'blue'
},
{
  label: 'GitHub',
  value: 'haneenhasaan0',
  href: 'https://github.com/haneenhasaan0',
  icon: Github,
  color: 'zinc'
}];

export function Contact() {
  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-zinc-100 sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-4 text-lg text-zinc-400">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          {contactInfo.map((info, index) =>
          <motion.a
            key={info.label}
            href={info.href}
            target={
            info.label !== 'Email' && info.label !== 'Phone' ?
            '_blank' :
            undefined
            }
            rel="noopener noreferrer"
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: index * 0.1
            }}
            className="flex items-center gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-900 group">
            
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-800 text-blue-500 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <info.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500">
                  {info.label}
                </p>
                <p className="text-lg font-semibold text-zinc-100">
                  {info.value}
                </p>
              </div>
            </motion.a>
          )}
        </div>

        <motion.form
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8"
          onSubmit={(e) => e.preventDefault()}>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Name</label>
            <input
              type="text"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none focus:border-blue-500 transition-colors"
              placeholder="Your Name" />
            
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Email</label>
            <input
              type="email"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none focus:border-blue-500 transition-colors"
              placeholder="your@email.com" />
            
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Message</label>
            <textarea
              rows={4}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="How can I help you?" />
            
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98]">
            
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </button>
        </motion.form>
      </div>
    </div>);

}