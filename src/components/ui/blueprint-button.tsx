'use client';

import { useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface BlueprintButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'default' | 'accent';
}

export function BlueprintButton({
  children,
  href,
  onClick,
  variant = 'default'
}: BlueprintButtonProps) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const handleMouseLeave = () => {
    setCoords(null);
  };

  const baseClasses = `
    relative overflow-hidden
    border border-[rgba(240,237,230,0.08)]
    px-6 py-3
    font-mono text-sm
    transition-colors duration-200
    hover:bg-[rgba(0,71,171,0.1)]
  `;

  const variantClasses = variant === 'accent'
    ? 'border-[#0047AB] hover:bg-[rgba(0,71,171,0.2)]'
    : '';

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${baseClasses} ${variantClasses}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="relative z-10">{children}</span>
        {coords && (
          <span className="absolute top-1 right-2 font-mono text-[9px] text-[#777]">
            X: {coords.x} Y: {coords.y}
          </span>
        )}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="relative z-10">{children}</span>
      {coords && (
        <span className="absolute top-1 right-2 font-mono text-[9px] text-[#777]">
          X: {coords.x} Y: {coords.y}
        </span>
      )}
    </motion.button>
  );
}
