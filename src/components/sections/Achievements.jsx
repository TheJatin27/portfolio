import React from 'react';
import { motion } from 'framer-motion';
import { Award, FileText, ShieldCheck } from 'lucide-react';
import Card3DTilt from '../ui/Card3DTilt';

const ACCOMPLISHMENTS = [
  {
    title: 'Registered System Patent',
    category: 'Intellectual Property',
    desc: 'Officially registered patent filed under identity credentials, protecting exclusive structural application innovation and architectural engineering mechanisms.',
    icon: FileText,
    color: '#00F0FF',
  },
  {
    title: 'Mini Anveshana 2025 Winner',
    category: 'Technical Excellence',
    desc: 'Secured First Place recognition for outstanding innovative architecture, building systems that demonstrate high technical proficiency.',
    icon: Award,
    color: '#FF00E5',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative">
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#00FF94] uppercase">
            // Recognition
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-3">
            Patents & <span className="gradient-text">Credentials</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#00F0FF] to-[#FF00E5] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ACCOMPLISHMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                <Card3DTilt className="h-full flex flex-col justify-between">
                  <div
                    className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none"
                    style={{ background: item.color }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono tracking-widest text-zinc-500 bg-white/5 px-3 py-1 rounded-md uppercase">
                        {item.category}
                      </span>
                      <div
                        className="p-3 rounded-xl text-white"
                        style={{
                          background: `linear-gradient(135deg, ${item.color}, #7B61FF)`,
                          boxShadow: `0 0 30px ${item.color}66`,
                        }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-[#00FF94] font-mono border-t border-white/5 pt-4">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verified Identity Credential</span>
                  </div>
                </Card3DTilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}