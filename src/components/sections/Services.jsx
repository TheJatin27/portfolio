import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const SERVICES = [
  { id: '01', title: 'App Development', desc: 'Building native and cross-platform mobile applications optimized for smooth execution, native feature access, and performance.' },
  { id: '02', title: 'Web Development', desc: 'Constructing high-speed enterprise full-stack web platforms using React, Node.js, and scalable cloud systems.' },
  { id: '03', title: 'UI/UX Design', desc: 'Creating intuitive interactive wireframes, aesthetic interfaces, and micro-interaction paths focused on conversion metrics.' },
  { id: '04', title: 'API Development', desc: 'Designing secure, structured RESTful and GraphQL endpoints with strict validation layers and low latency profiles.' },
  { id: '05', title: 'SEO Optimization', desc: 'Enhancing digital search ranking parameters, schema configurations, and page load speeds to maximize organic user acquisition.' },
  { id: '06', title: 'Digital Marketing', desc: 'Deploying systematic target audience campaigns and analytical funnel tracking to turn visitors into recurring active clients.' },
];

export default function Services() {
  const [open, setOpen] = useState(null);

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative border-t border-white/5">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <span className="text-xs font-mono tracking-[0.3em] text-[#00F0FF] uppercase">
            // Services
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#00F0FF] to-[#FF00E5] rounded-full" />
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-md">
            We help ambitious businesses like yours generate more revenue by building high-performing mobile and web applications, enhancing user experience, driving digital visibility, and connecting with customers more effectively.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-white/10">
          {SERVICES.map((s, idx) => {
            const isOpen = open === idx;
            return (
              <div key={s.id} className="border-b border-white/10">
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full py-6 flex items-center justify-between text-left group transition-all"
                >
                  <div className="flex items-center space-x-6 sm:space-x-8">
                    <span className="font-mono text-sm sm:text-base text-zinc-500 tracking-wider">
                      {s.id}/
                    </span>
                    <h3 className="text-xl sm:text-3xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {s.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-zinc-400 group-hover:text-[#00F0FF] p-1"
                  >
                    <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-12 sm:pl-16 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
                        {s.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}