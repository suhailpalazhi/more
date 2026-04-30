'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/section-header';

const timeline = [
  { year: '2022 — Early Hustle', event: 'First Freelance Gigs', desc: 'Started at 16 taking on anything—logo generation, video editing, thumbnail creation. Realised early on that I loved solving problems for people.' },
  { year: '2022 - 2024 — Finding Code', event: 'Junior Software Development (VHSE)', desc: 'Discovered Python at SHMGVHSS. Went from simple programs to building a full Management Information System connected to MySQL.' },
  { year: 'Late 2023 — Industry Training', event: 'Advanced Training at KELTRON', desc: 'Completed intensive On-the-Job Training in Advanced Python, Tkinter GUI development, and database integration.' },
  { year: '2024 - Present — Scaling Up', event: 'BCA & Global Clients', desc: 'Started my BCA at Jamia Nadwiyya. Expanded to international clients on Freelancer and Upwork. Learned HTML/CSS/JS in two weeks to deliver a landing page.' },
  { year: '2025 - Future — Architecture & AI', event: 'Intelligent Systems & Jarvis', desc: 'Focusing on AI automation, web scraping, and building systems like a voice-controlled Jarvis. Looking for challenges that push boundaries.' },
];

export function TimelineSection() {
  return (
    <section id="timeline" className="px-6 md:px-16 py-32">
      <SectionHeader
        number="02"
        title="Journey"
        subtitle="The road so far"
      />

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-[0.5px] bg-gradient-to-b from-[#0047AB] via-[rgba(240,237,230,0.08)] to-transparent" />

        <div className="space-y-12 ml-6">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="relative pl-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-[#0A0A0A] border border-[#0047AB]" />

              <div className="measurement mb-1">{item.year}</div>
              <div className="text-lg font-medium text-[#f0ede6]">{item.event}</div>
              <p className="mt-2 text-[#f0ede6]/60 text-sm leading-relaxed max-w-2xl">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
