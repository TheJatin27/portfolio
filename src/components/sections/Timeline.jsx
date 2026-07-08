import React from 'react';
import { Calendar, Briefcase, Award } from 'lucide-react';

const TIMELINE_DATA = [
  {
    role: "Web Developer",
    company: "CodeXcelerate IT Consultancy",
    duration: "November 2024 - June 2025",
    type: "Experience",
    details: [
      "Crafted production-ready responsive user spaces with custom React layouts.",
      "Assembled highly efficient APIs and complex structural server logic running on Node.js[cite: 2].",
      "Configured secure user authentication layers and real-time database updates via Firebase[cite: 2].",
      "Engineered secure enterprise systems utilizing the .NET framework stack[cite: 2]."
    ]
  },
  {
    role: "Summer Intern",
    company: "Techpile Technology Pvt. Ltd.",
    duration: "July 2023 - September 2023",
    type: "Experience",
    details: [
      "Completed rigorous engineering training specialized in ASP.NET and server architectures[cite: 2].",
      "Implemented structural features using HTML, CSS, JavaScript, Bootstrap, jQuery, and SQL Server[cite: 2].",
      "Managed collaborative codebase iterations using Git version management infrastructure[cite: 2]."
    ]
  },
  {
    role: "Student Partner",
    company: "Internshala",
    duration: "May 2023 - June 2023",
    type: "Leadership",
    details: [
      "Facilitated technical community growth channels and coordinated student career development[cite: 1]."
    ]
  },
  {
    role: "Web Developer",
    company: "Magnet Tech Pvt Ltd",
    duration: "March 2023 - March 2023",
    type: "Experience",
    details: [
      "Contributed code additions to core full-stack digital web properties."
    ]
  },
  {
    role: "Intern",
    company: "MBA HUB",
    duration: "August 2022 - February 2023",
    type: "Experience",
    details: [
      "Acquired field experience handling scalable software systems and agile lifecycle management[cite: 1, 2]."
    ]
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#050816] relative">
      <div className="max-w-4xl w-full mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional Trajectory
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-zinc-400 text-lg">
            A comprehensive track record of enterprise stack deployment and cloud architecture[cite: 1, 2].
          </p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12">
          {TIMELINE_DATA.map((item, index) => (
            <div key={index} className="relative pl-8 sm:pl-10 group">
              {/* Timeline Node Point Indicator */}
              <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full bg-[#050816] border-2 border-[#8B5CF6] flex items-center justify-center group-hover:border-[#06B6D4] transition-colors shadow-lg shadow-[#8B5CF6]/25">
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6] group-hover:bg-[#06B6D4] transition-colors" />
              </div>

              {/* Glass Card Layout */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-sm text-zinc-400 font-medium">{item.company}</p>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-white/5 border border-white/5 px-3 py-1 rounded-md text-xs font-mono text-[#06B6D4] self-start sm:set-center">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.duration}</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-zinc-400">
                  {item.details.map((bullet, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-zinc-600 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}