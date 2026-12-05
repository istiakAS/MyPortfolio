import React from 'react';
import { ArrowUp, Heart, Mail, Terminal } from 'lucide-react';
import { useLenisScroll } from '../../context/LenisContext';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';
import { SOCIAL_LINKS } from '../../constants/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const { scrollTo } = useLenisScroll();

  return (
    <footer className="border-t border-[#1E40AF]/60 bg-gradient-to-br from-[#0F172A] via-[#132043] to-[#1E3A8A] py-12 px-4 sm:px-6 text-white">
      <div className="max-w-6xl mx-auto flex flex-col text-center md:flex-row md:text-left items-center justify-between gap-6">
        {/* Brand Monogram & Title */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 shadow-sm">
            <span className="font-mono text-xs font-bold text-white">IA</span>
          </div>
          <div className="flex flex-col text-center sm:text-left">
            <span className="text-sm font-semibold text-white tracking-tight">Istiak Ahmmed</span>
            <span className="font-mono text-[11px] text-[#93C5FD]">
              Full-Stack Software Engineer
            </span>
          </div>
        </div>

        {/* Stack & Precision Note */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs font-mono text-[#CBD5E1]">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#93C5FD]" />
            React • Tailwind • Lenis • Motion
          </span>
          <span className="hidden sm:inline text-blue-400/35">|</span>
          <span className="flex items-center gap-1">
            Engineered with precision <Heart className="w-3 h-3 text-sky-400 fill-sky-400 inline" />
          </span>
        </div>

        {/* Social Links & Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0B1120]/70 hover:bg-[#2563EB] border border-sky-400/25 hover:border-sky-300/60 text-[#93C5FD] hover:text-white transition-all shadow-sm"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0B1120]/70 hover:bg-[#2563EB] border border-sky-400/25 hover:border-sky-300/60 text-[#93C5FD] hover:text-white transition-all shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0B1120]/70 hover:bg-[#2563EB] border border-sky-400/25 hover:border-sky-300/60 text-[#93C5FD] hover:text-white transition-all shadow-sm"
            aria-label="Email Istiak"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            onClick={() => scrollTo('#hero')}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1120]/70 hover:bg-[#2563EB] border border-sky-400/25 hover:border-sky-300/60 text-xs font-mono font-semibold text-[#93C5FD] hover:text-white transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-blue-400/20 text-center md:text-left text-[11px] font-mono text-[#CBD5E1]/85">
        © {CURRENT_YEAR} Istiak Ahmmed. All rights reserved. Designed for speed, durability, and aesthetics.
      </div>
    </footer>
  );
};
