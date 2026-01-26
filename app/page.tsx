"use client";

import { PORTFOLIO_DATA } from './content'; // Your "Admin" file
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  PenTool,
  Cpu,
  Globe,
  Twitter,
  Linkedin,
  Github,
  ArrowUpRight,
  Download,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Portfolio() {
  const [view, setView] = useState('web3');

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 selection:bg-blue-500/30 selection:text-blue-200 font-sans">

      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-900/5 blur-[100px] rounded-full" />
      </div>

      <main className="max-w-5xl mx-auto px-6 py-20 relative z-10">

        {/* HERO SECTION - Now uses content.ts */}
        <header className="space-y-8 mb-20">
          <div className="flex justify-between items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full w-fit">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-green-500 uppercase tracking-wider">Available for Collaboration</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-5xl font-bold tracking-tighter"
              >
                {PORTFOLIO_DATA.name}
              </motion.h1>
              <p className="text-xl text-zinc-500 max-w-lg leading-relaxed">
                {PORTFOLIO_DATA.bio}
              </p>
            </div>

            {/* Skills Section */}
            <div className="flex flex-wrap gap-3 mt-8">
              {PORTFOLIO_DATA.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400 hover:border-blue-500/50 hover:text-blue-400 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
            <a
              href="/Resume.pdf"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium hover:bg-white/10 transition-all"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          {/* TAB SWITCHER */}
          <div className="flex items-center p-1 bg-zinc-900/50 border border-white/5 rounded-full w-fit">
            <button
              onClick={() => setView('web3')}
              className={`relative px-6 py-2 text-sm font-medium transition-all ${view === 'web3' ? 'text-white' : 'text-zinc-500'}`}
            >
              {view === 'web3' && (
                <motion.div layoutId="pill" className="absolute inset-0 bg-blue-600/20 border border-blue-500/30 rounded-full" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Terminal size={14} /> Web3 & Tech
              </span>
            </button>
            <button
              onClick={() => setView('journal')}
              className={`relative px-6 py-2 text-sm font-medium transition-all ${view === 'journal' ? 'text-white' : 'text-zinc-500'}`}
            >
              {view === 'journal' && (
                <motion.div layoutId="pill" className="absolute inset-0 bg-blue-600/20 border border-blue-500/30 rounded-full" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <PenTool size={14} /> Journaling
              </span>
            </button>
          </div>
        </header>

        {/* DYNAMIC CONTENT */}
        <AnimatePresence mode="wait">
          <motion.section
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {view === 'web3' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Now mapping through PORTFOLIO_DATA */}
                {PORTFOLIO_DATA.technicalProjects.map((project, i) => (
                  <div
                    key={i}
                    className={`${project.featured ? 'md:col-span-2' : ''} p-8 rounded-3xl bg-zinc-900/30 border border-white/5 hover:border-blue-500/40 transition-all group flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex justify-between">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                          {project.featured ? <Cpu size={20} /> : <Globe size={20} />}
                        </div>
                        <a href={project.link} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={18} className="text-zinc-600 group-hover:text-blue-400 transition-colors" /></a>
                      </div>
                      <h3 className="text-xl font-bold mt-6">{project.title}</h3>
                      <p className="text-zinc-500 mt-2 text-sm leading-relaxed">{project.desc}</p>
                    </div>
                    <div className="flex gap-2 mt-6">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded border border-white/5">{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="max-w-2xl space-y-12">
                {/* Now mapping through PORTFOLIO_DATA */}
                {PORTFOLIO_DATA.journalEntries.map((post, i) => (
                  <article key={i} className="group cursor-pointer">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-mono text-blue-500/60 tracking-tighter uppercase">{post.date}</span>
                      <h3 className="text-3xl font-serif font-medium text-zinc-100 group-hover:text-blue-400 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-zinc-500 mt-3 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">{post.readTime} read</span>
                        <div className="h-px w-8 bg-zinc-800" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.section>
        </AnimatePresence>

        <section className="mt-32 p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-blue-600/10 to-transparent border border-white/5 relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight">Let's build something.</h2>
            <p className="text-zinc-400 mt-4 leading-relaxed">
              Whether it's a Web3 research project or an engineering feat, I'm always open to discussing new ideas.
            </p>

            <div className="mt-8 flex flex-col md:flex-row gap-4">
              <a
                href="mailto:your-email@example.com"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-medium transition-all text-center"
              >
                Send an Email
              </a>
              <a
                href={PORTFOLIO_DATA.socials.twitter}
                target="_blank"
                className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium transition-all text-center"
              >
                DM on X
              </a>
            </div>
          </div>

          {/* Decorative blur for the glass effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
        </section>

        {/* FOOTER - Now uses content.ts socials */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-6">
            <a href={PORTFOLIO_DATA.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-400 transition-colors">
              <Twitter size={20} />
            </a>
            <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-400 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={PORTFOLIO_DATA.socials.github} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-400 transition-colors">
              <Github size={20} />
            </a>
          </div>
          <p className="text-xs font-mono text-zinc-600">© 2026 {PORTFOLIO_DATA.name} — Built with Next.js</p>
        </footer>

      </main>
    </div>
  );
}