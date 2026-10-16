import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, X, ExternalLink, Layers } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "TravelIN — Tourism Website",
    desc: "A modern tourism website featuring destination listings, travel packages, image galleries, and smooth navigation for explorers.",
    features: [
      "Destination discovery with mountain, forest & religious categories",
      "Custom travel package builder and gallery modules",
      "Fully responsive layout with animated hero sections",
    ],
    tags: ["React.js", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    accent: "#00F0FF",
  },
  {
    id: 2,
    title: "Project Gamer's Arena",
    desc: "A gaming community website with modern UI, game showcases, responsive layouts, and engaging interactive sections.",
    features: [
      "Hero cinematic intro with animated text overlays",
      "Game showcase grid with smooth hover animations",
      "Community feeds, sign-up, and streaming sections",
    ],
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    accent: "#FF00E5",
  },
  {
    id: 3,
    title: "Modern Fashion E-commerce",
    desc: "A responsive online shopping platform featuring product listings, category filtering, shopping cart, and checkout flow.",
    features: [
      "Product grid with category-based filtering engine",
      "Interactive cart, wishlist, and secure checkout flow",
      "50% OFF banner campaign with animated CTA blocks",
    ],
    tags: ["React.js", "Redux", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    accent: "#00FF94",
  },
  {
    id: 4,
    title: "AI GST & Payroll Management System",
    desc: "An AI-powered GST and payroll management system to automate salary calculations, compliance, and enterprise labour workflows.",
    features: [
      "Automated salary calculation and payroll structuring engine",
      "GST compliance module aligned with evolving labour laws",
      "Enterprise dashboard with live analytics & reporting",
    ],
    tags: ["React.js", ".NET", "SQL Server", "AI"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    accent: "#7B61FF",
  },
  {
    id: 5,
    title: "AI-Powered School Management System",
    desc: "A comprehensive AI-powered school management platform that simplifies academics, camera scanning, and class operations.",
    features: [
      "Open Camera Scanner for instant student ID recognition",
      "Class details module with attendance automation",
      "AI-driven analytics for academic performance tracking",
    ],
    tags: ["React.js", "AI", "Firebase", "OpenCV"],
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    accent: "#FFB800",
  },
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const active = PROJECTS.find((p) => p.id === selectedId);

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative overflow-hidden min-h-screen"
    >
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[50vw] h-[50vw] rounded-full bg-[#7B61FF]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-xs font-mono tracking-[0.3em] text-[#00F0FF] uppercase"
          >
            // Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-black text-white tracking-tight mt-3"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00F0FF] via-[#7B61FF] to-[#FF00E5] mx-auto mt-5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden border border-white/5 bg-[#12121A]/70 backdrop-blur-xl cursor-pointer"
              style={{
                boxShadow: `0 0 0 0 ${project.accent}00`,
              }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
                {/* Accent glow line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
                  }}
                />
                <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-lg border border-white/10">
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3
                  className="text-xl font-bold mb-2 tracking-tight text-white transition-colors"
                  style={{ transitionProperty: 'color' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400 line-clamp-2 mb-4">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-1 rounded border"
                      style={{
                        color: project.accent,
                        borderColor: `${project.accent}33`,
                        background: `${project.accent}10`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ boxShadow: `0 0 40px ${project.accent}33, inset 0 0 40px ${project.accent}11` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedId && active && (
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
                  layoutId={`card-${active.id}`}
                  className="bg-[#0e0e18]/95 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 rounded-2xl max-w-2xl w-full pointer-events-auto shadow-2xl relative overflow-hidden"
                >
                  <div
                    className="absolute top-0 right-0 w-40 h-40 blur-3xl rounded-full pointer-events-none"
                    style={{ background: `${active.accent}22` }}
                  />
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-white transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="rounded-xl overflow-hidden mb-5 border border-white/5">
                    <img src={active.image} alt={active.title} className="w-full h-52 object-cover" />
                  </div>

                  <h3 className="text-2xl font-black text-white mb-2 pr-8">{active.title}</h3>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {active.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded"
                        style={{
                          color: active.accent,
                          border: `1px solid ${active.accent}44`,
                          background: `${active.accent}10`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base mb-6 leading-relaxed">
                    {active.desc}
                  </p>

                  <h4 className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" /> Architecture Highlights
                  </h4>
                  <ul className="space-y-2.5 mb-6">
                    {active.features.map((f, i) => (
                      <li key={i} className="text-sm text-zinc-400 flex items-start space-x-2.5">
                        <span className="text-[#00FF94] mt-0.5 select-none">▸</span>
                        <span className="leading-normal">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-sm text-[#0A0A0F]"
                    style={{
                      background: `linear-gradient(90deg, ${active.accent}, #7B61FF)`,
                    }}
                  >
                    <Globe className="w-4 h-4" />
                    <span>Launch Interface</span>
                  </a>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}