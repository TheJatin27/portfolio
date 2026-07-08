import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowUpRight, Terminal, MapPin, Briefcase, Award } from 'lucide-react';
import Scene3D from '../canvas/Scene3D';
import Card3DTilt from '../ui/Card3DTilt';

const JOB_TITLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "Mini Anveshana '25 Winner",
  ".NET Backend Developer"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % JOB_TITLES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-[#050816] overflow-hidden">
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <Scene3D />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
          
          <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#10B981] border border-[#10B981]/30 shadow-lg">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
              </span>
              <span>Available for Hire & Freelancing</span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Turning Ideas Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4]">
                Powerful Digital
              </span> <br />
              Experiences.
            </h1>

            <div className="h-8 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="text-xl font-bold text-[#06B6D4]"
                >
                  {JOB_TITLES[index]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
            Hi, I'm <span className="text-white font-semibold">Jatin Mishra</span>. I construct enterprise-grade full-stack web architectures and scalable mobile solutions utilizing React.js, Node.js, and .NET. 
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white rounded-xl font-bold shadow-[0_0_24px_rgba(99,102,241,0.3)] hover:opacity-90 transition-all flex items-center justify-center space-x-2 decoration-transparent">
              <span>Hire Me Now</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <a href="#" className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md text-white rounded-xl font-bold border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center space-x-2 decoration-transparent">
              <Download className="w-5 h-5 text-zinc-400" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/5 grid grid-cols-3 gap-4 max-w-md">
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-xl border border-white/5">
              <MapPin className="w-4 h-4 text-[#6366F1]" />
              <span className="text-xs sm:text-sm font-medium text-zinc-300">UP, India</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-xl border border-white/5">
              <Award className="w-4 h-4 text-[#8B5CF6]" />
              <span className="text-xs sm:text-sm font-medium text-zinc-300">Anveshana '25 Win</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 p-3 rounded-xl border border-white/5">
              <Briefcase className="w-4 h-4 text-[#06B6D4]" />
              <span className="text-xs sm:text-sm font-medium text-zinc-300">AKGEC Tech</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 w-full">
          <Card3DTilt className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center space-x-2 pb-4 border-b border-white/5 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs font-mono text-zinc-500 pl-2 flex items-center gap-1.5">
                <Terminal className="w-3 h-3" /> jatin.json
              </span>
            </div>
            <pre className="font-mono text-xs sm:text-sm text-zinc-200 overflow-x-auto leading-relaxed">
              <code>{`{
  "engineer": "Jatin Mishra",
  "education": "B.Tech @ AKGEC",
  "coreTech": ["React", "Node.js", ".NET"],
  "mobile": "Android Native Integration",
  "databases": ["Firebase", "SQL Server", "MongoDB"]
}`}</code>
            </pre>
          </Card3DTilt>
        </div>
      </div>
    </section>
  );
}