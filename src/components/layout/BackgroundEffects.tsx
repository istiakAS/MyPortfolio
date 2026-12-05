import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
      {/* Cool Alabaster / Whisper Indigo / Mint Ice Mesh Base */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#F8FAFC',
          backgroundImage: `
            radial-gradient(at 12% 8%, #EEF2FF 0px, transparent 52%),
            radial-gradient(at 88% 12%, #F0FDFA 0px, transparent 48%),
            radial-gradient(at 45% 48%, #EEF2FF 0px, transparent 55%),
            radial-gradient(at 85% 78%, #F0FDFA 0px, transparent 52%)
          `,
        }}
      />

      {/* Faint Architectural Dot-Grid Pattern */}
      <div className="absolute inset-0 bg-dot-grid bg-dot-mask" />

      {/* Soft Radial Mesh Blobs behind Hero */}
      <div
        className="absolute -top-32 left-[-8%] w-[560px] h-[560px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(199, 210, 254, 0.65) 0%, rgba(238, 242, 255, 0.35) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-12 right-[-6%] w-[520px] h-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(204, 251, 241, 0.7) 0%, rgba(240, 253, 250, 0.35) 55%, transparent 75%)',
        }}
      />

      {/* Soft Radial Mesh Blobs behind About & Projects */}
      <div
        className="absolute top-[950px] left-[8%] w-[620px] h-[540px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(224, 231, 255, 0.7) 0%, rgba(238, 242, 255, 0.3) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-[1350px] right-[4%] w-[560px] h-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(204, 251, 241, 0.65) 0%, rgba(240, 253, 250, 0.3) 55%, transparent 75%)',
        }}
      />

      {/* Lower-page Ambient Accent behind Education & Contact */}
      <div
        className="absolute bottom-[-120px] left-1/3 w-[640px] h-[480px] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(238, 242, 255, 0.8) 0%, rgba(240, 253, 250, 0.4) 55%, transparent 75%)',
        }}
      />

      {/* Subtle Top Highlight Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200/90 to-transparent" />
    </div>
  );
};
