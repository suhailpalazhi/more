'use client';

import { motion } from 'framer-motion';
import { BlueprintButton } from '@/components/ui/blueprint-button';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 py-32">
      <motion.div
        className="mb-4 font-mono text-xs text-[#0047AB]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        AI &amp; Automation Engineer
      </motion.div>

      <motion.h1
        className="text-6xl md:text-8xl font-light tracking-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="overflow-hidden">
          <motion.div
            className="translate-y-full"
            animate={{ translateY: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            SUHAIL
          </motion.div>
        </div>
        <div className="overflow-hidden">
          <motion.div
            className="translate-y-full"
            animate={{ translateY: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            PALAZHI
          </motion.div>
        </div>
      </motion.h1>

      <motion.div
        className="mt-16 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p className="text-lg md:text-xl text-[#f0ede6]/80 leading-relaxed">
          <strong className="text-[#f0ede6]">I figure things out.</strong> Whether it&apos;s building a voice-controlled AI,
          automating hours of manual data entry, hacking together a solution nobody else thought of, or picking up a new skill in a week to ship a project.
          I don&apos;t care about buzzwords; I care about building things that actually work.
        </p>
      </motion.div>

      <motion.div
        className="mt-12 flex flex-wrap gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      >
        <BlueprintButton href="#projects" variant="accent">
          View Work
        </BlueprintButton>
        <BlueprintButton href="/resume.pdf" variant="default">
          Download CV
        </BlueprintButton>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#0047AB] to-transparent" />
          <span className="measurement">SCROLL</span>
        </div>
      </motion.div>
    </section>
  );
}
