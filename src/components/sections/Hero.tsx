import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';
import { useLenisScroll } from '../../context/LenisContext';
import { RESUME_FILE, SOCIAL_LINKS } from '../../constants/portfolio';

export const Hero: React.FC = () => {
  const { scrollTo } = useLenisScroll();

  // Gentle 3D Mouse Tilt effect for the portrait showcase
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const coreStack = ['Python', 'Django', 'React', 'PostgreSQL', 'C++'];

  return (
    <section id="hero" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* 2-Column Balanced Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

        {/* ======================================================== */}
        {/* LEFT COLUMN: Content & Professional Positioning           */}
        {/* ======================================================== */}
        <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm mb-6 max-w-full"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-[#0F172A] font-medium tracking-wide">
              Available for Full-Stack Roles &amp; Select Projects
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2 mb-5 w-full"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.12]">
              Istiak Ahmmed
            </h1>
            <div className="text-xl sm:text-2xl lg:text-[32px] font-semibold text-[#0F172A] tracking-tight leading-snug">
              Full-Stack Software Engineer &amp;{' '}
              <span className="text-[#2563EB] font-bold">
                SaaS Builder
              </span>
            </div>
          </motion.div>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base lg:text-lg text-[#475569] leading-relaxed max-w-xl mb-8"
          >
            Architecting scalable web applications, automated data pipelines, and high-craft user interfaces with Django, React, PostgreSQL, and Docker.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-9"
          >
            {/* Primary CTA (Vibrant Electric Blue) */}
            <button
              onClick={() => scrollTo('#projects')}
              className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md shadow-blue-500/25 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            {/* Secondary CTA (Clean Ice Blue) */}
            <a
              href={RESUME_FILE.href}
              download={RESUME_FILE.downloadName}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-3 rounded-full text-sm font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] transition-all duration-200 cursor-pointer active:scale-95 shadow-sm"
            >
              <Download className="w-4 h-4 text-[#1D4ED8]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Quick Social & Tech Proof Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200/90 w-full"
          >
            {/* Minimal Social Links */}
            <div className="flex items-center gap-2">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/90 border border-slate-200 text-[#475569] hover:text-[#1D4ED8] hover:border-[#BFDBFE] hover:bg-[#EFF6FF] transition-all shadow-sm"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/90 border border-slate-200 text-[#475569] hover:text-[#1D4ED8] hover:border-[#BFDBFE] hover:bg-[#EFF6FF] transition-all shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white/90 border border-slate-200 text-[#475569] hover:text-[#1D4ED8] hover:border-[#BFDBFE] hover:bg-[#EFF6FF] transition-all shadow-sm"
                aria-label="Email Istiak"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* Subtle Divider */}
            <div className="hidden sm:block w-[1px] h-6 bg-slate-200" />

            {/* Core Stack Badges */}
            <div className="flex flex-wrap items-center gap-1.5">
              {coreStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-medium hover:bg-[#DBEAFE] transition-colors shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ======================================================== */}
        {/* RIGHT COLUMN: Midnight Navy Studio Portrait Card          */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
          style={{ perspective: 1000 }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-sm mx-auto lg:max-w-[400px] lg:mx-0 aspect-[4/5] rounded-3xl group cursor-pointer"
          >
            {/* Soft Royal & Sky Blue Ambient Backlight behind frame */}
            <div
              className="absolute -inset-4 rounded-[36px] blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 -z-10"
              style={{
                background: 'radial-gradient(circle, rgba(37, 99, 235, 0.32) 0%, rgba(56, 189, 248, 0.18) 55%, transparent 80%)',
              }}
            />

            {/* Deep Midnight Navy & Royal Blue Portrait Container */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#132043] to-[#1E3A8A]/90 border border-[#1E40AF]/60 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.35)] flex items-end justify-center">

              {/* Studio Sky-Blue Backdrop Halo behind portrait cutout */}
              <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-65 group-hover:opacity-90 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle, rgba(56, 189, 248, 0.26) 0%, rgba(37, 99, 235, 0.2) 50%, transparent 75%)',
                }}
              />

              {/* Subtle dot grid inside navy card */}
              <div
                className="absolute inset-0 pointer-events-none opacity-35"
                style={{
                  backgroundSize: '24px 24px',
                  backgroundImage: 'radial-gradient(rgba(147, 197, 253, 0.25) 1px, transparent 1px)',
                }}
              />

              {/* Inner subtle highlight ring */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none ring-1 ring-inset ring-sky-400/20 z-20" />

              {/* Istiak Ahmmed's Official Portrait Cutout */}
              <img
                src="/istiak-portrait-card.png"
                alt="Istiak Ahmmed — Full-Stack Software Engineer & SaaS Builder"
                className="relative z-10 w-full h-full object-cover object-bottom filter contrast-[1.03] brightness-100 group-hover:scale-[1.03] transition-transform duration-700 ease-out select-none"
                loading="eager"
              />

              {/* Deep navy bottom vignette for seamless suit blending */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/65 to-transparent z-15 pointer-events-none" />

              {/* Top-Right Micro Tech Badge */}
              <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1120]/85 backdrop-blur-md border border-sky-400/25 text-[11px] font-mono text-[#E0F2FE] shadow-lg">
                  <Terminal className="w-3 h-3 text-sky-400" />
                  <span>Production Ready</span>
                </div>
              </div>

              {/* Floating Translucent Navy Info Badge (Bottom Corner) */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 z-20">
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0B1120]/85 backdrop-blur-xl border border-blue-400/25 shadow-2xl shadow-slate-950/60 flex flex-col gap-1.5 transition-transform duration-300 group-hover:translate-y-[-2px]">

                  {/* Status & Role Note */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="text-xs font-semibold text-white tracking-tight truncate">
                        Open to Full-Stack Roles
                      </span>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#2563EB]/30 text-[#E0F2FE] border border-sky-400/30 font-semibold shrink-0">
                      Available
                    </span>
                  </div>

                  {/* Location & Shipping Scope */}
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#CBD5E1] pt-1 border-t border-blue-400/20">
                    <MapPin className="w-3 h-3 text-[#93C5FD] shrink-0" />
                    <span className="truncate">Based in Dhaka • Shipping Globally</span>
                  </div>

                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};
