import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLenisScroll } from '../../context/LenisContext';

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Stack', href: '#stack' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const { scrollTo } = useLenisScroll();
  const [activeSection, setActiveSection] = useState<string>('about');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pt-3 sm:pt-5 pointer-events-none transition-all duration-300">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full max-w-5xl transition-all duration-300 ${
          mobileMenuOpen ? 'rounded-3xl md:rounded-full' : 'rounded-full'
        } ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm py-2.5 px-3.5 sm:px-5'
            : 'bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm py-2.5 sm:py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Brand Monogram Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group flex items-center gap-2.5 sm:gap-3 cursor-pointer focus:outline-none min-w-0 shrink-0"
            aria-label="Istiak Ahmmed Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#0F172A] border border-[#1E40AF]/40 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-[#2563EB] shrink-0">
              <span className="font-mono text-xs font-bold tracking-wider text-white">
                IA
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-white animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors whitespace-nowrap">
                Istiak Ahmmed
              </span>
              <span className="hidden sm:flex font-mono text-[10px] text-[#475569] tracking-wide items-center gap-1 whitespace-nowrap">
                Full-Stack Eng <span className="inline-block w-1 h-1 rounded-full bg-[#2563EB]" />
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-full border border-slate-200/80">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-1.5 text-xs font-medium transition-colors duration-200 rounded-full whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-[#0F172A] shadow-sm"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Actions & Let's Talk CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="relative inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-full text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all duration-200 shadow-md shadow-blue-500/25 active:scale-95 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-100 hidden xs:inline-block sm:inline-block" />
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3 h-3 text-white/90" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 border border-slate-200 text-[#475569] hover:text-[#0F172A] transition-colors shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden pt-3 pb-2 border-t border-slate-200/80 mt-3"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#0F172A] text-white font-semibold'
                          : 'text-[#475569] hover:bg-slate-100 hover:text-[#0F172A]'
                      }`}
                    >
                      <span>{item.name}</span>
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};
