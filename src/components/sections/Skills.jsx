import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Cpu, Wrench, BrainCircuit } from 'lucide-react';
import Card3DTilt from '../ui/Card3DTilt';

const SKILLS = [
  {
    category: 'Frontend Dev',
    icon: Layout,
    color: '#00F0FF',
    items: ['HTML5', 'CSS3 / Sass', 'JavaScript (ES6+)', 'TypeScript', 'React / Next.js', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    category: 'Backend & Systems',
    icon: Cpu,
    color: '#7B61FF',
    items: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Firebase Suite', 'RESTful APIs', 'GraphQL'],
  },
  {
    category: 'AI & Vector Architecture',
    icon: BrainCircuit,
    color: '#FF00E5',
    items: ['OpenAI Integration', 'Gemini API', 'LangChain', 'Pinecone DB', 'Vector Embeddings'],
  },
  {
    category: 'DevOps & Tooling',
    icon: Wrench,
    color: '#00FF94',
    items: ['Git & GitHub', 'Docker', 'Figma Advanced UI', 'VS Code', 'Postman Enterprise'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#FF00E5] uppercase">
            // Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-3">
            Technical <span className="gradient-text">Ecosystem</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            A production-proven technology matrix configured for extreme speeds and pixel-perfect design accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card3DTilt className="flex flex-col h-full">
                  <div className="flex items-center space-x-3 mb-5">
                    <div
                      className="p-2.5 rounded-xl"
                      style={{
                        background: `${skill.color}15`,
                        border: `1px solid ${skill.color}40`,
                        boxShadow: `0 0 20px ${skill.color}40`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: skill.color }} />
                    </div>
                    <h3 className="font-bold text-base text-white leading-tight">{skill.category}</h3>
                  </div>
                  <ul className="space-y-2.5 flex-grow">
                    {skill.items.map((item, idx) => (
                      <li key={idx} className="text-zinc-400 text-sm flex items-center space-x-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: skill.color, boxShadow: `0 0 8px ${skill.color}` }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card3DTilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}