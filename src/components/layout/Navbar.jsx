import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 bg-[#0A0A0F]/70 backdrop-blur-xl border-b border-white/5' : 'py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#FF00E5] flex items-center justify-center animate-glow-pulse">
            <Sparkles className="w-5 h-5 text-[#0A0A0F]" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Jatin<span className="text-[#00F0FF]">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/10">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-4 py-2 text-sm text-zinc-300 hover:text-[#00F0FF] rounded-full transition-colors relative group"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#0A0A0F] bg-gradient-to-r from-[#00F0FF] to-[#00FF94] hover:shadow-[0_0_25px_#00F0FF88] transition-shadow"
        >
          Hire Me
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-xl border-t border-white/5 mt-3"
        >
          <div className="px-6 py-4 space-y-2">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-zinc-300 hover:text-[#00F0FF] hover:bg-white/5 rounded-lg transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}