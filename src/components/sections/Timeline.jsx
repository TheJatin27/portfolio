import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Award } from 'lucide-react';

const TIMELINE = [
  {
    role: 'Web Developer',
    company: 'CodeXcelerate IT Consultancy',
    duration: 'Nov 2024 — Jun 2025',
    type: 'Experience',
    color: '#00F0FF',
    details: [
      'Crafted production-ready responsive user spaces with custom React layouts.',
      'Assembled highly efficient APIs and complex structural server logic running on Node.js.',
      'Configured secure user authentication layers and real-time database updates via Firebase.',
      'Engineered secure enterprise systems utilizing the .NET framework stack.',
    ],
  },
  {
    role: 'Summer Intern',
    company: 'Techpile Technology Pvt. Ltd.',
    duration: 'Jul 2023 — Sep 2023',
    type: 'Experience',
    color: '#7B61FF',
    details: [
      'Completed rigorous engineering training specialized in ASP.NET and server architectures.',
      'Implemented structural features using HTML, CSS, JavaScript, Bootstrap, jQuery, and SQL Server.',
      'Managed collaborative codebase iterations using Git version management infrastructure.',
    ],
  },
  {
    role: 'Student Partner',
    company: 'Internshala',
    duration: 'May 2023 — Jun 2023',
    type: 'Leadership',
    color: '#FF00E5',
    details: [
      'Facilitated technical community growth channels and coordinated student engagement.',
      'Promoted internships and upskilled peers through structured programs.',
    ],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#00FF94] uppercase">
            // Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-3">
            Experience <span className="gradient-text">Timeline</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F0FF] via-[#7B61FF] to-[#FF00E5] opacity-40" />

          {TIMELINE.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const Icon = item.type === 'Leadership' ? Award : Briefcase;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative mb-12 flex ${isLeft ? 'sm:justify-start' : 'sm:justify-end'} justify-end`}
              >
                <div className={`w-full sm:w-[46%] pl-12 sm:pl-0 ${isLeft ? 'sm:pr-12' : 'sm:pl-12'}`}>
                  <div
                    className="relative rounded-2xl p-6 bg-[#12121A]/70 backdrop-blur-xl border border-white/5"
                    style={{ boxShadow: `0 0 30px ${item.color}15` }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="text-[10px] font-mono px-2 py-1 rounded uppercase tracking-wider"
                        style={{
                          color: item.color,
                          background: `${item.color}15`,
                          border: `1px solid ${item.color}40`,
                        }}
                      >
                        {item.type}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                    <p className="text-sm mb-4" style={{ color: item.color }}>
                      {item.company}
                    </p>
                    <ul className="space-y-2">
                      {item.details.map((d, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <span style={{ color: item.color }}>▸</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Node */}
                <div
                  className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center border-2 z-10"
                  style={{
                    borderColor: item.color,
                    background: '#0A0A0F',
                    boxShadow: `0 0 20px ${item.color}`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}