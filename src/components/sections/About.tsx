import React, { useState, useEffect } from 'react';
import {
  Clock,
  Globe,
  Layers,
  Cpu,
  Terminal,
  Code2,
  Workflow,
  Sparkles,
  Database,
  Trophy,
} from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';

export const About: React.FC = () => {
  // Live local time for Dhaka, Bangladesh (GMT+6)
  const [dhakaTime, setDhakaTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setDhakaTime(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const techCategories = [
    {
      name: 'Backend & Data',
      dot: 'bg-sky-400',
      skills: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'MySQL', 'Celery', 'Redis'],
    },
    {
      name: 'Frontend & Styling',
      dot: 'bg-blue-400',
      skills: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5/CSS3'],
    },
    {
      name: 'Systems & Tooling',
      dot: 'bg-[#93C5FD]',
      skills: ['C', 'C++', 'Git/GitHub'],
    },
  ];

  const coreStrengths = [
    {
      id: 'saas',
      icon: <Layers className="w-4 h-4 text-sky-400" />,
      title: 'End-to-End SaaS Architecture',
      description:
        'Relational schema design, JWT/REST API contracts, and scalable backend services with Django & PostgreSQL built for production workloads.',
      tag: 'Full-Stack',
    },
    {
      id: 'scraping',
      icon: <Workflow className="w-4 h-4 text-[#93C5FD]" />,
      title: 'Automated Scraping & Background Queues',
      description:
        'Resilient distributed data extractors, currency normalization, Celery worker orchestration, and low-latency Redis caching pipelines.',
      tag: 'Data Pipelines',
    },
    {
      id: 'cp',
      icon: <Terminal className="w-4 h-4 text-sky-300" />,
      title: 'Competitive Programming & CS Rigor (C / C++)',
      description:
        'Codeforces 900+ & CodeChef 2-star problem solver with hands-on Compiler Design experience in C++, data structures, and algorithmic optimization.',
      tag: 'Problem Solving',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-200/80">
      {/* Section Header (on Light Background) */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-[#2563EB] font-semibold tracking-wider uppercase">
          // 01. About &amp; Capabilities
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
            Engineering with computer science rigor &amp; product craft.
          </h2>
          <p className="text-sm text-[#475569] mt-2 max-w-2xl">
            Final-semester CSE student combining algorithmic problem-solving, production-ready Django backends, and clean React interfaces.
          </p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 12-COLUMN ASYMMETRIC BENTO GRID (Deep Navy Cards)         */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

        {/* -------------------------------------------------------- */}
        {/* CARD 1: Engineering Bio Card (col-span-1 md:col-span-7)   */}
        {/* -------------------------------------------------------- */}
        <SpotlightCard
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="col-span-1 md:col-span-7 p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
          spotlightColor="rgba(56, 189, 248, 0.14)"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-400/20 text-sky-300 shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider font-medium">
                  Engineering Philosophy
                </span>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#0B1120]/70 border border-sky-400/25 text-[#E0F2FE] inline-flex items-center gap-1.5 font-medium">
                <Trophy className="w-3 h-3 text-sky-400 shrink-0" />
                Codeforces 900+ • CodeChef 2★
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
              Beyond Just Writing Code
            </h3>

            <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
              As a final-semester Computer Science &amp; Engineering student, my foundation is rooted in systems thinking and algorithmic problem-solving—from building a <strong className="text-white font-semibold">Compiler in C++</strong> (lexical tokenization, syntax parsing, and AST validation) to consistently competing on <strong className="text-white font-semibold">Codeforces (900+)</strong> and <strong className="text-white font-semibold">CodeChef (2-star)</strong>.
            </p>

            <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
              In full-stack product engineering, I apply that same discipline to designing normalized PostgreSQL/MySQL schemas, asynchronous Celery &amp; Redis task queues, secure Django REST APIs, and responsive React interfaces that stay fast and maintainable under real-world usage.
            </p>
          </div>

          {/* Monospace Code Formula Tag */}
          <div className="pt-4 border-t border-blue-400/20 flex items-center justify-between flex-wrap gap-2.5">
            <div className="w-full sm:w-auto max-w-full font-mono text-[11px] sm:text-xs text-[#E0F2FE] bg-[#0B1120]/70 px-3 py-1.5 rounded-lg border border-sky-400/25 flex items-start sm:items-center gap-2 min-w-0">
              <span className="text-sky-400 font-bold shrink-0">&gt;</span>
              <span className="break-words min-w-0">
                engineer = (cs_fundamentals + problem_solving) * fullstack_craft;
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#93C5FD] font-semibold flex items-center gap-1 shrink-0">
              <Sparkles className="w-3 h-3 text-sky-400" /> Clean &amp; Scalable
            </span>
          </div>
        </SpotlightCard>

        {/* -------------------------------------------------------- */}
        {/* CARD 2: Live Location & Availability Card (md:col-span-5) */}
        {/* -------------------------------------------------------- */}
        <SpotlightCard
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="col-span-1 md:col-span-5 p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
          spotlightColor="rgba(56, 189, 248, 0.14)"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-400/20 text-sky-300 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider font-medium">
                  Live Coordinates
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0B1120]/70 border border-sky-400/25 text-[#E0F2FE] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="font-mono text-[11px]">Available</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white tracking-tight mb-1">
              Dhaka, Bangladesh
            </h3>
            <p className="font-mono text-xs text-[#93C5FD] mb-4 break-words">
              Coordinates: 23.8103° N, 90.4125° E • GMT+6
            </p>

            {/* Midnight Navy Radar Visualization Graphic */}
            <div className="relative w-full h-32 my-3 rounded-xl bg-[#0B1120]/80 border border-blue-400/20 overflow-hidden flex items-center justify-center">
              {/* Concentric radar circles */}
              <div className="absolute w-24 h-24 rounded-full border border-blue-400/20" />
              <div className="absolute w-44 h-44 rounded-full border border-blue-400/15" />
              <div className="absolute w-64 h-64 rounded-full border border-blue-400/10" />

              {/* Radar crosshairs */}
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-blue-400/15" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-blue-400/15" />

              {/* Sweeping Radar Scanner Line */}
              <div
                className="absolute w-36 h-36 rounded-full pointer-events-none opacity-45 animate-spin"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(56, 189, 248, 0.42) 45deg, transparent 50deg)',
                  animationDuration: '6s',
                }}
              />

              {/* Pulsing Dhaka Node Ping */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
                </div>
                <span className="font-mono text-[10px] text-[#E0F2FE] font-semibold mt-1.5 bg-[#1E293B]/90 px-2 py-0.5 rounded border border-sky-400/25 shadow-sm">
                  Dhaka Hub
                </span>
              </div>
            </div>
          </div>

          {/* Live Clock & Remote Readiness */}
          <div className="pt-3 border-t border-blue-400/20 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-xs">
              <span className="text-[#93C5FD] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" /> Local Time (GMT+6):
              </span>
              <span className="text-white font-semibold">
                {dhakaTime || 'Updating...'}
              </span>
            </div>
            <p className="text-[11px] text-[#CBD5E1]">
              Ready for on-site roles in Dhaka &amp; remote collaboration across global timezones.
            </p>
          </div>
        </SpotlightCard>

        {/* -------------------------------------------------------- */}
        {/* CARD 3: Core Tech Stack Matrix (col-span-1 md:col-span-6) */}
        {/* -------------------------------------------------------- */}
        <SpotlightCard
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-1 md:col-span-6 p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
          spotlightColor="rgba(56, 189, 248, 0.14)"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-400/20 text-sky-300 shrink-0">
                  <Database className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider font-medium">
                  Engineering Arsenal
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#93C5FD]">
                14 Core Technologies
              </span>
            </div>

            <h3 className="text-xl font-bold text-white tracking-tight mb-2">
              Core Tech Stack Matrix
            </h3>
            <p className="text-xs text-[#CBD5E1] mb-6">
              Production-tested stack across backend APIs, async queues, relational databases, and modern UI engineering.
            </p>

            {/* Categorized Pill Groups */}
            <div className="space-y-4">
              {techCategories.map((cat) => (
                <div key={cat.name} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                    <span className="font-mono text-xs font-semibold text-white">
                      {cat.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#0B1120]/70 border border-sky-400/25 font-mono text-xs text-[#E0F2FE] hover:border-sky-300/60 hover:bg-[#1E293B] transition-all shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-400/20 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#93C5FD]">
            <span>FULL-STACK PYTHON &amp; REACT</span>
            <span className="text-[#E0F2FE] font-semibold">Production Ready</span>
          </div>
        </SpotlightCard>

        {/* -------------------------------------------------------- */}
        {/* CARD 4: Architecture & Problem-Solving (md:col-span-6)    */}
        {/* -------------------------------------------------------- */}
        <SpotlightCard
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="col-span-1 md:col-span-6 p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
          spotlightColor="rgba(56, 189, 248, 0.14)"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-400/20 text-sky-300 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider font-medium">
                  Core Focus
                </span>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#0B1120]/70 text-[#E0F2FE] border border-sky-400/25 font-medium">
                CS &amp; Full-Stack
              </span>
            </div>

            <h3 className="text-xl font-bold text-white tracking-tight mb-2">
              Architecture &amp; Problem-Solving
            </h3>
            <p className="text-xs text-[#CBD5E1] mb-5">
              Three engineering pillars combining algorithmic depth, async data processing, and full-stack product delivery.
            </p>

            {/* 3 Mini Interactive Rows */}
            <div className="space-y-3">
              {coreStrengths.map((item) => (
                <div
                  key={item.id}
                  className="group/row p-3.5 rounded-xl bg-[#1E293B]/80 border border-blue-400/20 hover:border-sky-400/45 hover:bg-blue-950/70 transition-all duration-200 cursor-default"
                >
                  <div className="flex flex-wrap items-center justify-between mb-1.5 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1.5 rounded-lg bg-[#0B1120]/70 border border-sky-400/25 shadow-sm shrink-0">
                        {item.icon}
                      </div>
                      <h4 className="text-sm font-semibold text-white tracking-tight">
                        {item.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[10px] text-[#E0F2FE] border border-sky-400/25 px-2 py-0.5 rounded bg-[#0B1120]/70 shrink-0 font-medium">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed sm:pl-8">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-blue-400/20 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#93C5FD]">
            <span>REST APIS • CELERY QUEUES • ALGORITHMS</span>
            <span className="text-[#E0F2FE] font-semibold">Pragmatic</span>
          </div>
        </SpotlightCard>

      </div>
    </section>
  );
};
