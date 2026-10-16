import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowUpRight, Terminal, MapPin, Award, Briefcase, Sparkles } from 'lucide-react';
import Scene3D from '../canvas/Scene3D';
import Card3DTilt from '../ui/Card3DTilt';

const JOB_TITLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "Mini Anveshana '25 Winner",
  ".NET Backend Developer",
  "AI Integration Specialist",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % JOB_TITLES.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 aurora-bg overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      {/* Scan line */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-scan-line pointer-events-none" />
      {/* Blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-[#7B61FF]/20 blur-[120px] animate-float" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-[#FF00E5]/20 blur-[120px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="absolute inset-0 z-0 pointer-events-none">
        <Scene3D />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-start"
          >
            <div className="flex items-center space-x-2 bg-[#00FF94]/5 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#00FF94] border border-[#00FF94]/30">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF94] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF94]" />
              </span>
              <span>Available for Hire & Freelancing</span>
            </div>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
            >
              Turning Ideas Into <br />
              <span className="gradient-text">Powerful Digital</span>
              <br />
              <span className="neon-text">Experiences.</span>
            </motion.h1>

            <div className="h-10 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5 }}
                  className="text-xl sm:text-2xl font-bold text-[#00F0FF] font-mono"
                >
                  &gt; {JOB_TITLES[index]}
                  <span className="animate-pulse">_</span>
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed"
          >
            Hi, I'm <span className="text-white font-semibold">Jatin Mishra</span>. I construct
            enterprise-grade full-stack web architectures and scalable mobile solutions
            utilizing React.js, Node.js, and .NET.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <a
              href="#contact"
              className="group relative w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-[#0A0A0F] overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] via-[#7B61FF] to-[#FF00E5] bg-[length:200%_200%] animate-gradient-x" />
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>Hire Me Now</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </a>
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md text-white rounded-xl font-bold border border-white/10 hover:border-[#00F0FF]/50 hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-5 h-5 text-[#00F0FF]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="pt-6 border-t border-white/5 grid grid-cols-3 gap-4 max-w-md"
          >
            {[
              { icon: MapPin, label: 'UP, India', color: '#00F0FF' },
              { icon: Award, label: "Anveshana '25", color: '#FF00E5' },
              { icon: Briefcase, label: 'AKGEC Tech', color: '#00FF94' },
            ].map(({ icon: Icon, label, color }, i) => (
              <div
                key={i}
                className="flex items-center space-x-2 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-white/20 transition"
              >
                <Icon className="w-4 h-4" style={{ color }} />
                <span className="text-xs sm:text-sm font-medium text-zinc-300">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 w-full"
        >
          <Card3DTilt className="w-full">
            <div className="flex items-center space-x-2 pb-4 border-b border-white/5 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs font-mono text-zinc-500 pl-2 flex items-center gap-1.5">
                <Terminal className="w-3 h-3" /> jatin.json
              </span>
            </div>
            <pre className="font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
              <code>
                <span className="text-[#7B61FF]">{'{'}</span>{'\n'}
                {'  '}<span className="text-[#00F0FF]">"engineer"</span>: <span className="text-[#00FF94]">"Jatin Mishra"</span>,{'\n'}
                {'  '}<span className="text-[#00F0FF]">"education"</span>: <span className="text-[#00FF94]">"B.Tech @ AKGEC"</span>,{'\n'}
                {'  '}<span className="text-[#00F0FF]">"coreTech"</span>: [<span className="text-[#FF00E5]">"React"</span>, <span className="text-[#FF00E5]">"Node.js"</span>, <span className="text-[#FF00E5]">".NET"</span>],{'\n'}
                {'  '}<span className="text-[#00F0FF]">"mobile"</span>: <span className="text-[#00FF94]">"Android Native"</span>,{'\n'}
                {'  '}<span className="text-[#00F0FF]">"databases"</span>: [<span className="text-[#FF00E5]">"Firebase"</span>, <span className="text-[#FF00E5]">"SQL"</span>, <span className="text-[#FF00E5]">"MongoDB"</span>]{'\n'}
                <span className="text-[#7B61FF]">{'}'}</span>
              </code>
            </pre>
          </Card3DTilt>
        </motion.div>
      </div>
    </section>
  );
}