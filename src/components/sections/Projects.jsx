import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Layers, X, Smartphone } from 'lucide-react';

const REAL_MOBILE_PROJECTS = [
  {
    id: 1,
    title: "Farmers Kart",
    desc: "An e-commerce mobile application allowing users to purchase fresh fruits and vegetables straight from localized farms.",
    features: [
      "Optimized supply chain catalog navigation arrays",
      "Real-time item filtering, basket processing, and localized caching",
      "High-speed reactive data lookups matching vendor inventories"
    ],
    tags: ["React Native", "Capacitor", "Node.js", "MongoDB"],
    style: "bg-zinc-900/60",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "ICSEIMPNOTES",
    desc: "An advanced e-book and study material hub featuring interactive chapter summaries, itemized browsing, and secure processing.",
    features: [
      "Offline reading mode configurations with structured sync indices",
      "Dynamic data queries optimizing responsive reading layouts",
      "Highly stable, cross-device encrypted credential controls"
    ],
    tags: ["React.js", "Firebase", "Tailwind", "Cloud Storage"],
    style: "bg-gradient-to-br from-purple-900/40 via-zinc-900 to-orange-900/40 text-white",
    isSpecial: true,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Travel Buddy",
    desc: "Social travel networking platform built to safely connect global explorers and share custom itineraries seamlessly.",
    features: [
      "Real-time geographical tracking data coordination",
      "Highly interactive user community forums and timeline streams",
      "Dynamic image optimization for media feed scaling"
    ],
    tags: ["React.js", "Express", "Firebase Auth", "Tailwind"],
    style: "bg-zinc-900/60",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "PartnerUp: Biz & Creator Match",
    desc: "A structural contract marketplace letting enterprise clients deploy target project scopes and creators bid with secure parameters.",
    features: [
      "Bidding optimization matrix for contract management handlers",
      "Integrated real-time system message update streaming",
      "Complex relational schema tracking for client-influencer logs"
    ],
    tags: ["React", "Node.js", "SQL Server", "Tailwind CSS"],
    style: "bg-zinc-900/60",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const activeProject = REAL_MOBILE_PROJECTS.find(p => p.id === selectedId);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050816] relative overflow-hidden min-h-screen">
      <div className="absolute top-1/3 left-1/4 w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4] mx-auto mt-5 rounded-full" />
        </div>

        {/* 2x2 Grid Showing Exactly 4 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {REAL_MOBILE_PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-container-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              className={`rounded-3xl border border-white/5 overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-500 hover:border-white/20 group cursor-pointer ${project.style}`}
            >
              
              {/* Laptop Graphic Container Area */}
              <div className="relative pt-12 px-6 flex flex-col justify-end items-center h-[280px] overflow-hidden bg-black/40 border-b border-white/5">
                
                {/* Laptop Display Bezel - Matches image_6d34bc.png on hover */}
                <div className="relative w-[85%] h-[180px] bg-[#16161a] rounded-t-xl p-2 border-t-4 border-x-4 border-zinc-800/90 transition-all duration-500 ease-out transform perspective-1000 origin-bottom translate-y-2 scale-100 group-hover:translate-y-0 group-hover:scale-[1.05] group-hover:rotateX(4deg) overflow-hidden flex flex-col justify-between">
                  
                  {/* Internal Display Viewport */}
                  <div className="relative w-full h-full bg-zinc-950 rounded-sm overflow-hidden border border-black/40">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover object-top filter brightness-90 group-hover:brightness-100 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.05] pointer-events-none" />
                  </div>
                  
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-zinc-700 rounded-full" />
                </div>

                {/* Laptop Keyboard Deck Base */}
                <div className="relative w-full h-3 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 rounded-t-sm shadow-xl z-20 border-t border-white/10 transition-transform duration-500 ease-out transform translate-y-2 group-hover:translate-y-0">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-zinc-950 rounded-b-md" />
                </div>

                <div className="absolute top-4 left-4 flex space-x-1 bg-black/40 backdrop-blur-md p-1.5 rounded-lg border border-white/5">
                  <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
                </div>
              </div>

              {/* Text Body Metadata */}
              <div className="p-6 bg-transparent">
                <h3 className="text-xl font-bold mb-2 tracking-tight text-white transition-colors group-hover:text-cyan-400">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400 line-clamp-2">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-1.5 pt-4">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[11px] font-mono bg-white/5 px-2.5 py-1 rounded text-zinc-400 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Expansion Modal Popup Engine */}
        <AnimatePresence>
          {selectedId && activeProject && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="fixed inset-0 bg-black/85 backdrop-blur-md z-40 cursor-zoom-out"
              />

              <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
                <motion.div
                  layoutId={`card-container-${activeProject.id}`}
                  className="bg-[#0b0f26]/95 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-2xl max-w-2xl w-full pointer-events-auto shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />
                  
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <h3 className="text-2xl font-black text-white mb-2 pr-8">
                    {activeProject.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {activeProject.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-mono bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded text-cyan-400">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base mb-6 leading-relaxed">
                    {activeProject.desc}
                  </p>

                  <h4 className="text-xs font-mono text-[#06B6D4] uppercase tracking-wider mb-3">
                    Architecture & Implementation Highlights
                  </h4>
                  <ul className="space-y-2.5 mb-6">
                    {activeProject.features.map((feature, i) => (
                      <li key={i} className="text-sm text-zinc-400 flex items-start space-x-2.5">
                        <span className="text-emerald-500 mt-0.5 select-none">✔</span>
                        <span className="leading-normal">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    <a
                      href="#"
                      className="flex items-center space-x-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg decoration-transparent"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Launch Interface</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}