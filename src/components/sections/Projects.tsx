import React from 'react';
import { ArrowUpRight, Activity, CheckSquare, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../icons/BrandIcons';
import { SpotlightCard } from '../ui/SpotlightCard';
import { PROJECT_LINKS } from '../../constants/portfolio';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  badgeText: string;
}

const projects: Project[] = [
  {
    id: 'price-pulse',
    title: 'PricePulse',
    subtitle: 'Dynamic Pricing & Competitor Intelligence Platform',
    category: 'Full-Stack SaaS • Data Pipeline',
    badgeText: 'Live SaaS',
    description:
      'Full-stack SaaS platform that tracks real-time competitor prices across global and Bangladeshi retailers (Star Tech, Ryans) with BDT/USD currency conversion, margin-floor guardrails, automated Celery/Redis scraping pipelines, and secure JWT/REST APIs.',
    icon: <Activity className="w-5 h-5 text-sky-400" />,
    tags: ['Django', 'DRF', 'PostgreSQL', 'Celery', 'Redis', 'React', 'Vite', 'Tailwind CSS'],
    liveUrl: PROJECT_LINKS.pricePulse.liveDemo,
    githubUrl: PROJECT_LINKS.pricePulse.github,
  },
  {
    id: 'task-master',
    title: 'TaskMaster',
    subtitle: 'Smart Task & Role-Based Workflow Management System',
    category: 'Enterprise Workflow • RBAC',
    badgeText: 'Production Ready',
    description:
      'Enterprise-ready task management web application featuring role-based access control (Admin, Manager, Employee), subtask tracking, time logging, workload alerts, overdue escalation, audit logs, and optimized PostgreSQL queries.',
    icon: <CheckSquare className="w-5 h-5 text-sky-400" />,
    tags: ['Python', 'Django', 'PostgreSQL', 'Tailwind CSS', 'JavaScript'],
    liveUrl: PROJECT_LINKS.taskMaster.liveDemo,
    githubUrl: PROJECT_LINKS.taskMaster.github,
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-200/80">
      {/* Header (on Light Background) */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-[#2563EB] font-semibold tracking-wider uppercase">
          // 02. Featured Projects &amp; Architectures
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
            Production systems engineered end-to-end.
          </h2>
          <p className="text-sm text-[#475569] mt-2 max-w-2xl">
            Real-world full-stack applications architected with clean relational schemas, async background workers, and responsive UI craft.
          </p>
        </div>
      </div>

      {/* Balanced 2-Column Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <SpotlightCard
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
            spotlightColor="rgba(56, 189, 248, 0.14)"
          >
            <div>
              {/* Top Category & Status Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-400/20 inline-flex items-center shrink-0">
                    {project.icon}
                  </div>
                  <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider font-medium truncate">
                    {project.category}
                  </span>
                </div>

                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#0B1120]/70 text-[#E0F2FE] border border-sky-400/25 font-semibold shrink-0">
                  {project.badgeText}
                </span>
              </div>

              {/* Title, Subtitle & Description */}
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm font-semibold text-[#93C5FD] mt-1">
                  {project.subtitle}
                </p>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3.5">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[#0B1120]/70 border border-sky-400/25 font-mono text-xs text-[#E0F2FE] hover:border-sky-300/60 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-5 border-t border-blue-400/20 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md shadow-blue-500/25 transition-all duration-200 active:scale-95"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] transition-all duration-200 active:scale-95"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
};
