'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="mb-16"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-[#0047AB]">{number}</span>
        <div className="flex-1 h-[0.5px] bg-[rgba(240,237,230,0.08)]" />
      </div>
      <h2 className="mt-4 text-3xl font-light tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 font-mono text-sm text-[#777]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
