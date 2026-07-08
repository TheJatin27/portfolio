import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Cpu, Wrench, BrainCircuit } from 'lucide-react';
import Card3DTilt from '../ui/Card3DTilt';

const SKILLS_DATA = [
  {
    category: "Frontend Dev",
    icon: Layout,
    color: "text-[#6366F1]",
    items: ["HTML5", "CSS3 / Sass", "JavaScript (ES6+)", "TypeScript", "React / Next.js", "Tailwind CSS", "Redux Toolkit"]
  },
  {
    category: "Backend & Systems",
    icon: Cpu,
    color: "text-[#8B5CF6]",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Firebase Suite", "RESTful APIs", "GraphQL"]
  },
  {
    category: "AI & Vector Architecture",
    icon: BrainCircuit,
    color: "text-[#06B6D4]",
    items: ["OpenAI Integration", "Gemini API Frameworks", "LangChain Systems", "Pinecone DB", "Vector Embeddings"]
  },
  {
    category: "DevOps & Tooling",
    icon: Wrench,
    color: "text-[#10B981]",
    items: ["Git & GitHub", "Docker Containers", "Figma Advanced UI", "VS Code Studio", "Postman Enterprise"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050816] relative">
      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Technical Ecosystem
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            A production-proven technology matrix configured for extreme speeds and pixel-perfect design accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_DATA.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <Card3DTilt key={index} className="flex flex-col h-full bg-white/[0.02]">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`p-2 rounded-lg bg-white/5 ${skill.color}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-white">{skill.category}</h3>
                </div>
                <ul className="space-y-2.5 flex-grow">
                  {skill.items.map((item, idx) => (
                    <li key={idx} className="text-zinc-400 text-sm flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card3DTilt>
            );
          })}
        </div>

      </div>
    </section>
  );
}