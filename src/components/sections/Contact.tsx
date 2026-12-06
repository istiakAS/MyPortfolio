import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MessageSquare, Clock, Globe, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const emailAddress = SOCIAL_LINKS.email;

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-200/80">
      {/* Header (on Light Background) */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-[#2563EB] font-semibold tracking-wider uppercase">
          // 05. Let's Talk &amp; Collaborate
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A]">
            Ready to engineer something remarkable?
          </h2>
          <p className="text-sm text-[#475569] mt-2 max-w-xl">
            Open to full-time software engineering roles, backend &amp; full-stack opportunities, and select SaaS collaborations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
        {/* Contact Info & Direct Links (2 columns on desktop, 2-up on tablet, stacked on mobile) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 content-start">
          <SpotlightCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="p-5 sm:p-6 space-y-4 min-w-0"
            spotlightColor="rgba(56, 189, 248, 0.14)"
          >
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Direct Communication</span>
            </h3>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Skip the forms if you prefer a direct technical discussion. Click below to copy my primary engineering inbox:
            </p>

            <button
              onClick={copyEmail}
              className="w-full min-h-[44px] flex items-center justify-between p-3 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 hover:border-sky-300/60 hover:bg-[#1E293B]/80 text-xs font-mono text-[#E0F2FE] transition-all cursor-pointer group/copy"
            >
              <span className="truncate font-medium">{emailAddress}</span>
              <span className="shrink-0 ml-2 p-1.5 rounded-md bg-blue-950/60 border border-blue-400/20 group-hover/copy:border-sky-400/40 transition-colors">
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-sky-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#93C5FD] group-hover/copy:text-white" />
                )}
              </span>
            </button>
            {copied && (
              <p className="text-[11px] font-mono text-[#93C5FD] font-semibold flex items-center gap-1">
                <Check className="w-3 h-3 text-sky-400" /> Email copied to clipboard!
              </p>
            )}
            <a
              href={`mailto:${emailAddress}`}
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white transition-all shadow-sm shadow-blue-500/25"
            >
              <span>Open in Mail App</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </SpotlightCard>

          <SpotlightCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="p-5 sm:p-6 space-y-3 font-mono text-xs min-w-0"
            spotlightColor="rgba(56, 189, 248, 0.14)"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[#93C5FD]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" /> Response Time
              </span>
              <span className="text-white font-semibold">&lt; 24 Hours</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[#93C5FD] pt-2 border-t border-blue-400/20">
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" /> Timezone
              </span>
              <span className="text-white font-semibold">UTC+6 (Flexible)</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[#93C5FD] pt-2 border-t border-blue-400/20">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-sky-400 shrink-0" /> Availability
              </span>
              <span className="text-[#E0F2FE] font-semibold">Immediate</span>
            </div>
          </SpotlightCard>
        </div>

        {/* Interactive Message Form (3 columns on desktop) */}
        <SpotlightCard
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3 p-5 sm:p-6 lg:p-8 min-w-0"
          spotlightColor="rgba(56, 189, 248, 0.14)"
        >
          {formSubmitted ? (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-950/70 border border-sky-400/40 flex items-center justify-center text-sky-300">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Transmission Received</h4>
              <p className="text-xs text-[#CBD5E1] max-w-sm">
                Thank you for reaching out. Istiak will review your message and reply promptly within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#93C5FD] font-medium uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm text-white placeholder-slate-400 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#93C5FD] font-medium uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm text-white placeholder-slate-400 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#93C5FD] font-medium uppercase tracking-wider mb-2">
                  Project or Opportunity Details
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your product, timeline, or engineering challenge..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1120]/70 border border-sky-400/25 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm text-white placeholder-slate-400 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md shadow-blue-500/25 transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </SpotlightCard>
      </div>
    </section>
  );
};
