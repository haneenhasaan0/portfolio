import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Briefcase,
  Code2,
  Mail,
  Github,
  Linkedin,
  Menu,
  X } from
'lucide-react';
const navItems = [
{
  name: 'Home',
  path: '/',
  icon: Home
},
{
  name: 'About',
  path: '/about',
  icon: User
},
{
  name: 'Services',
  path: '/services',
  icon: Briefcase
},
{
  name: 'Projects',
  path: '/projects',
  icon: Code2
},
{
  name: 'Contact',
  path: '/contact',
  icon: Mail
}];

export function Layout({ children }: {children: React.ReactNode;}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isExpanded ? 240 : 80
        }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className="fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-zinc-800 bg-zinc-900/50 backdrop-blur-xl transition-all duration-300 ease-in-out hidden md:flex">
        
        <div className="flex h-20 items-center px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
            H
          </div>
          <AnimatePresence>
            {isExpanded &&
            <motion.span
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -10
              }}
              className="ml-3 whitespace-nowrap font-semibold tracking-tight">
              
                Haneen Hassan
              </motion.span>
            }
          </AnimatePresence>
        </div>

        <nav className="flex-1 space-y-2 px-3 py-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex h-12 items-center rounded-lg px-3 transition-colors ${isActive ? 'bg-blue-600/10 text-blue-500' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'}`}>
                
                <item.icon className="h-5 w-5 min-w-[20px]" />
                <AnimatePresence>
                  {isExpanded &&
                  <motion.span
                    initial={{
                      opacity: 0,
                      x: -10
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    exit={{
                      opacity: 0,
                      x: -10
                    }}
                    className="ml-4 whitespace-nowrap text-sm font-medium">
                    
                      {item.name}
                    </motion.span>
                  }
                </AnimatePresence>
              </Link>);

          })}
        </nav>

        <div className="mt-auto space-y-2 border-t border-zinc-800 px-3 py-6">
          <a
            href="https://github.com/haneenhasaan0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center rounded-lg px-3 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors">
            
            <Github className="h-5 w-5 min-w-[20px]" />
            {isExpanded &&
            <span className="ml-4 text-sm font-medium">GitHub</span>
            }
          </a>
          <a
            href="https://www.linkedin.com/in/haneen-hassan-2b4bb9329"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center rounded-lg px-3 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors">
            
            <Linkedin className="h-5 w-5 min-w-[20px]" />
            {isExpanded &&
            <span className="ml-4 text-sm font-medium">LinkedIn</span>
            }
          </a>
        </div>
      </motion.aside>

      {/* Mobile Nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-16 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-bold text-white text-xs">
          H
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-zinc-100">
          
          {isExpanded ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded &&
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          className="md:hidden fixed inset-0 z-40 bg-zinc-950 pt-20 px-6">
          
            <nav className="space-y-4">
              {navItems.map((item) =>
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsExpanded(false)}
              className="flex items-center space-x-4 text-xl font-medium text-zinc-300">
              
                  <item.icon className="h-6 w-6" />
                  <span>{item.name}</span>
                </Link>
            )}
            </nav>
          </motion.div>
        }
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 md:ml-20 pt-16 md:pt-0">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-20">
          {children}
        </div>
      </main>
    </div>);

}