import React from 'react';
import { Award, FileText, Sparkles, ShieldCheck } from 'lucide-react';
import Card3DTilt from '../ui/Card3DTilt';

const ACCOMPLISHMENTS = [
  {
    title: "Registered System Patent",
    category: "Intellectual Property",
    desc: "Officially registered patent filed under identity credentials, protecting exclusive structural application innovation and architectural engineering mechanisms.",
    icon: FileText,
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(6,182,212,0.15)"
  },
  {
    title: "Mini Anveshana 2025 Winner",
    category: "Technical Excellence",
    desc: "Secured First Place recognition for outstanding innovative architecture, building systems that demonstrate high technical proficiency[cite: 1, 2].",
    icon: Award,
    color: "from-indigo-500 to-purple-500",
    glow: "rgba(99,102,241,0.15)"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050816] relative">
      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Patents & Credentials
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#06B6D4] to-[#6366F1] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-400 text-lg">
            Proprietary research accomplishments and award-winning platform designs[cite: 2].
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ACCOMPLISHMENTS.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <Card3DTilt 
                key={idx} 
                className="bg-white/[0.01] backdrop-blur-xl border border-white/5 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between group shadow-2xl"
              >
                {/* Dynamic Ambient Background Glow per card */}
                <div 
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: item.glow }} 
                />
                
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono tracking-widest text-zinc-500 bg-white/5 px-3 py-1 rounded-md uppercase">
                      {item.category}
                    </span>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-xl`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-2 text-xs text-[#10B981] font-mono border-t border-white/5 pt-4">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Identity Credential[cite: 1, 2]</span>
                </div>
              </Card3DTilt>
            );
          })}
        </div>

      </div>
    </section>
  );
}