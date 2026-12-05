import React, { useState } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  ...props
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#132043] to-[#1E3A8A]/90 border border-[#1E40AF]/60 hover:border-sky-400/50 transition-all duration-300 overflow-hidden shadow-[0_10px_30px_-10px_rgba(15,23,42,0.25)] hover:shadow-[0_18px_40px_-12px_rgba(30,58,138,0.45)] ${className}`}
      {...props}
    >
      {/* Dynamic Sky-Blue Cursor Spotlight Interior Sheen */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, rgba(37, 99, 235, 0.08) 45%, transparent 75%)`,
        }}
      />

      {/* Dynamic Sky-Blue Cursor Spotlight Border Highlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 1 : 0,
          border: '1px solid rgba(56, 189, 248, 0.55)',
          maskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`,
        }}
      />

      {/* Content wrapper */}
      <div className="relative z-20 h-full">{children}</div>
    </motion.div>
  );
};
