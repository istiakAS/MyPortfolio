import React from 'react';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  locationOrBoard: string;
  statusLabel: string;
  statusValue: string;
  isCurrent?: boolean;
  cgpa: string;
  highlights: string[];
}

const educationList: EducationItem[] = [
  {
    id: 'bsc-cse',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Northern University Bangladesh',
    locationOrBoard: 'Dhaka, Bangladesh',
    statusLabel: 'Status',
    statusValue: 'Final Semester',
    isCurrent: true,
    cgpa: '3.88 / 4.00',
    highlights: [
      'Core coursework in Data Structures, Algorithms, Compiler Design (C++), Operating Systems, and Database Management Systems.',
      'Active problem solver on Codeforces (900+) and CodeChef (2-star) alongside building production full-stack SaaS projects.',
    ],
  },
  {
    id: 'diploma-ct',
    degree: 'Diploma in Engineering (Computer Technology)',
    institution: 'Chapainawabganj Polytechnic Institute',
    locationOrBoard: 'Dhaka Board',
    statusLabel: 'Graduated',
    statusValue: '2022',
    isCurrent: false,
    cgpa: '3.64 / 4.00',
    highlights: [
      '4-year technical engineering program centered on software fundamentals, C/C++ programming, relational databases, and web technologies.',
      'Built strong hands-on engineering discipline through practical lab systems and foundational web projects.',
    ],
  },
];

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-200/80">
      {/* Section Header (on Light Background) */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-[#2563EB] font-semibold tracking-wider uppercase">
          // 04. Academic Background &amp; Credentials
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
            Education grounded in computer science &amp; engineering.
          </h2>
          <p className="text-sm text-[#475569] mt-2 max-w-2xl">
            Consistent academic performance paired with hands-on systems engineering and competitive programming.
          </p>
        </div>
      </div>

      {/* 2-Column Bento Grid for Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationList.map((edu, idx) => (
          <SpotlightCard
            key={edu.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="p-5 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0"
            spotlightColor="rgba(56, 189, 248, 0.14)"
          >
            <div>
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-400/20 text-sky-300 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1 rounded-full border font-semibold ${
                      edu.isCurrent
                        ? 'bg-[#2563EB] text-white border-[#3B82F6]/60 shadow-sm shadow-blue-500/25'
                        : 'bg-[#0B1120]/70 text-[#E0F2FE] border-sky-400/25'
                    }`}
                  >
                    {edu.isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-200 animate-pulse" />
                    )}
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span>
                      {edu.statusLabel}: {edu.statusValue}
                    </span>
                  </span>
                </div>
              </div>

              {/* Degree & Institution */}
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
                {edu.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#CBD5E1] mb-5">
                <span className="font-semibold text-[#E0F2FE]">{edu.institution}</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#93C5FD]">
                  <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  {edu.locationOrBoard}
                </span>
              </div>

              {/* Highlights */}
              <div className="space-y-2.5 mb-6">
                {edu.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CGPA Metric Strip */}
            <div className="pt-4 border-t border-blue-400/20 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#93C5FD] uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-sky-400 shrink-0" />
                Academic Standing
              </span>
              <span className="font-mono text-sm font-bold text-white px-3 py-1 rounded-lg bg-[#0B1120]/70 border border-sky-400/25">
                CGPA: <span className="text-[#93C5FD]">{edu.cgpa}</span>
              </span>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
};
