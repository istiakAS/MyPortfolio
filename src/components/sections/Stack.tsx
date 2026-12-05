import React from 'react';
import { Code, Server, Database, Terminal } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';

interface TechCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: { name: string; detail: string }[];
}

const stackCategories: TechCategory[] = [
  {
    title: 'Backend & API Architecture',
    icon: <Server className="w-5 h-5 text-sky-400" />,
    description: 'Clean RESTful APIs, role-based permissions, and asynchronous job processing.',
    skills: [
      { name: 'Python', detail: 'OOP, async workflows, automation' },
      { name: 'Django', detail: 'ORM optimization, auth, middleware' },
      { name: 'Django REST Framework', detail: 'Serializers, JWT, viewsets' },
      { name: 'Celery', detail: 'Distributed tasks & periodic scraping' },
    ],
  },
  {
    title: 'Databases & Caching',
    icon: <Database className="w-5 h-5 text-sky-400" />,
    description: 'Relational data modeling, query optimization, and fast in-memory caching.',
    skills: [
      { name: 'PostgreSQL', detail: 'Indexing, complex joins, audit logs' },
      { name: 'MySQL', detail: 'Relational schemas & ACID queries' },
      { name: 'Redis', detail: 'Message broker & low-latency cache' },
      { name: 'Data Pipelines', detail: 'Price tracking & currency conversion' },
    ],
  },
  {
    title: 'Frontend & UI Engineering',
    icon: <Code className="w-5 h-5 text-sky-400" />,
    description: 'Responsive component systems, smooth state flows, and high-craft interfaces.',
    skills: [
      { name: 'React', detail: 'Hooks, modular UI, SPA architecture' },
      { name: 'JavaScript (ES6+)', detail: 'Async/await, DOM & API integration' },
      { name: 'Tailwind CSS', detail: 'Design systems & responsive layouts' },
      { name: 'HTML5 / CSS3', detail: 'Semantic markup & modern CSS' },
    ],
  },
  {
    title: 'Systems, Languages & Tooling',
    icon: <Terminal className="w-5 h-5 text-sky-400" />,
    description: 'Low-level programming, algorithmic problem-solving, and collaborative workflows.',
    skills: [
      { name: 'C', detail: 'Memory management & core CS fundamentals' },
      { name: 'C++', detail: 'STL, Compiler Design & algorithms' },
      { name: 'Git / GitHub', detail: 'Branching, PRs & clean commit history' },
      { name: 'Docker', detail: 'Containerized local & prod workflows' },
    ],
  },
];

export const Stack: React.FC = () => {
  return (
    <section id="stack" className="py-16 sm:py-20 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-200/80">
      {/* Header (on Light Background) */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-[#2563EB] font-semibold tracking-wider uppercase">
          // 03. Core Technologies &amp; Architecture
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
            A vetted technology stack for reliable full-stack software.
          </h2>
          <p className="text-sm text-[#475569] mt-2 max-w-xl">
            Focused on clean backend APIs, normalized relational databases, asynchronous task queues, and responsive React interfaces.
          </p>
        </div>
      </div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stackCategories.map((cat, idx) => (
          <SpotlightCard
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-5 sm:p-6 lg:p-8 min-w-0"
            spotlightColor="rgba(56, 189, 248, 0.14)"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-400/20 shrink-0">
                {cat.icon}
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">{cat.title}</h3>
            </div>
            <p className="text-xs text-[#CBD5E1] mb-5">{cat.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-2.5 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 hover:border-sky-300/60 hover:bg-[#1E293B]/80 transition-colors min-w-0"
                >
                  <div className="font-mono text-xs font-semibold text-[#E0F2FE] truncate">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-[#93C5FD] truncate mt-0.5">
                    {skill.detail}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
};
