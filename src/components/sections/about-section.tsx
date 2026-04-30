'use client';

import { motion } from 'framer-motion';

const statusItems = [
  { icon: '>', label: 'Currently building:', value: 'AI agents & automation systems' },
  { icon: '~', label: 'Education:', value: 'BCA @ Jamia Nadwiyya (2024–2028)' },
  { icon: '+', label: 'Platforms:', value: 'Freelancer · Upwork · Direct' },
  { icon: '*', label: 'Response time:', value: 'Usually within 24 hours' },
];

const interests = [
  'AI Prototyping', 'Automation', 'Web Scraping', 'Design', 'Teaching', 'Content Creation', 'Bodybuilding', 'Photography', 'Problem Solving'
];

const stats = [
  { num: '3+', label: 'Years active' },
  { num: '20+', label: 'Projects shipped' },
  { num: '5★', label: 'Client rating' },
  { num: '∞', label: 'Problems solved' },
];

export function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-16 py-32">
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
      >
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-[#0047AB]">01</span>
          <div className="flex-1 h-[0.5px] bg-[rgba(240,237,230,0.08)]" />
        </div>
        <h2 className="mt-4 font-mono text-xs text-[#0047AB]">// About me</h2>
        <h3 className="mt-4 text-4xl md:text-6xl font-light tracking-tight">
          19. From Areekode. Dangerous.
        </h3>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-[#f0ede6]/80 leading-relaxed">
            I started at 16 — logo design, video editing, thumbnail work — just to see if I could get paid for something I built. Turns out I could. That was the only confirmation I needed.
          </p>
          <p className="text-[#f0ede6]/80 leading-relaxed">
            Since then I&apos;ve gone through <strong className="text-[#f0ede6]">vocational training in Junior Software Development</strong>, industry training at <strong className="text-[#f0ede6]">KELTRON</strong>, a <strong className="text-[#f0ede6]">BCA at Jamia Nadwiyya</strong>, and somewhere in between — taught LaTeX to my seniors, scripted YouTube content, wired ethernet cables, and built Python systems that replaced hours of manual work. I don&apos;t specialise. I <strong className="text-[#f0ede6]">follow where the value is</strong> and figure the rest out on the way.
          </p>

          <div className="space-y-4 pt-4">
            {statusItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 font-mono text-sm"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <span>{item.icon}</span>
                <span className="text-[#777]">{item.label}</span>
                <span className="text-[#f0ede6]">{item.value}</span>
              </motion.div>
            ))}
          </div>

          <div className="pt-6">
            <div className="measurement mb-3">INTERESTS &amp; HOBBIES</div>
            <div className="flex flex-wrap gap-2">
              {interests.map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1 border border-[rgba(240,237,230,0.08)] font-mono text-xs hover:border-[#0047AB] transition-colors"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="relative aspect-[3/4] border border-[rgba(240,237,230,0.08)] bg-[#111] flex items-center justify-center">
            <div className="text-center">
              <div className="font-['Bebas_Neue'] text-7xl text-[#3a3a3a] tracking-[0.2em]">SP</div>
              <div className="measurement mt-2">[PHOTO PLACEHOLDER]</div>
            </div>
            <div className="absolute inset-4 border border-[rgba(0,71,171,0.3)] pointer-events-none" />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="border-t border-[rgba(240,237,230,0.08)] pt-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-2xl font-light">{stat.num}</div>
                <div className="measurement">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
