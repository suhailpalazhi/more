'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/section-header';

const skills = [
  { name: 'Data & Automation', tags: ['Python', 'Excel VBA', 'Workflows'], level: 95, rating: 'Expert' },
  { name: 'Web Scraping', tags: ['Selenium', 'BeautifulSoup', 'Data Collection'], level: 90, rating: 'Expert' },
  { name: 'AI Prototyping', tags: ['ChatGPT', 'Copilot', 'Agents'], level: 85, rating: 'Advanced' },
  { name: 'Web Development', tags: ['HTML5/CSS3', 'JavaScript', 'Responsive'], level: 75, rating: 'Intermediate' },
  { name: 'The Generalist', tags: ['Copywriting', 'Design', 'Research'], level: 88, rating: 'Advanced' },
];

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 md:px-16 py-32">
      <SectionHeader
        number="03"
        title="Capabilities"
        subtitle="What I bring"
      />

      <div className="space-y-8">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="grid md:grid-cols-12 gap-4 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="md:col-span-4">
              <div className="text-[#f0ede6] font-medium">{skill.name}</div>
              <div className="flex flex-wrap gap-2 mt-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 border border-[rgba(240,237,230,0.08)] font-mono text-[10px] text-[#777]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="h-4 border border-[rgba(240,237,230,0.08)] bg-[#111] relative overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-[#0047AB]/30"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(90deg, transparent 49%, rgba(255,255,255,0.1) 50%, transparent 51%)',
                    backgroundSize: '4px 100%'
                  }} />
                </motion.div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 measurement">{skill.level}%</div>
              </div>
            </div>

            <div className="md:col-span-2 text-right">
              <span className="measurement text-[#0047AB]">{skill.rating}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
