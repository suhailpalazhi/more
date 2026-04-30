'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '@/components/ui/section-header';
import { ChevronDown, ExternalLink } from 'lucide-react';

const projects = [
  {
    num: '01',
    title: 'AI-Powered Automation Suite',
    tags: ['Python', 'AI', 'Automation'],
    desc: 'Comprehensive automation system leveraging cutting-edge AI technologies for streamlined workflows. Built with Python and AI APIs, this suite handles data collection, processing, and intelligent decision-making — reducing manual work by over 80%.',
    links: [{ label: 'View on GitHub', href: '#' }],
  },
  {
    num: '02',
    title: 'Data Analytics Platform',
    tags: ['Python', 'Data', 'Visualisation'],
    desc: 'Advanced analytics platform with real-time data processing and visualisation capabilities. Transforms raw, complex datasets into clear, actionable intelligence. Built for scale — handles thousands of data points with ease.',
    links: [{ label: 'View on GitHub', href: '#' }],
  },
  {
    num: '03',
    title: 'Web Scraping Framework',
    tags: ['Python', 'Selenium', 'BeautifulSoup'],
    desc: 'Intelligent web scraping system with automated data extraction and processing. Adaptable to any site structure, handles dynamic content, and outputs clean structured data ready for analysis.',
    links: [{ label: 'View on GitHub', href: '#' }],
  },
  {
    num: '04',
    title: 'Excel VBA Automation Toolkit',
    tags: ['VBA', 'Excel', 'Office 365'],
    desc: 'A suite of VBA macros and automation scripts for Excel and Microsoft 365. Automates repetitive reporting tasks, generates dynamic dashboards, and connects spreadsheets to live data sources.',
    links: [{ label: 'Download Sample', href: '#' }],
  },
];

export function ProjectsSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="projects" className="px-6 md:px-16 py-32">
      <SectionHeader
        number="04"
        title="Selected Work"
        subtitle="What I've built"
      />

      <div className="space-y-4">
        {projects.map((project, i) => (
          <motion.div
            key={project.num}
            className="border border-[rgba(240,237,230,0.08)] bg-[#111]/50"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <button
              className="w-full px-6 py-5 flex items-center gap-6 hover:bg-[rgba(0,71,171,0.05)] transition-colors"
              onClick={() => setExpanded(expanded === i ? null : i)}
              aria-expanded={expanded === i}
            >
              <span className="font-mono text-xs text-[#0047AB]">{project.num}</span>
              <span className="flex-1 text-left text-lg font-medium text-[#f0ede6]">{project.title}</span>
              <div className="flex gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-[rgba(240,237,230,0.08)] font-mono text-[10px] text-[#777]">
                    {tag}
                  </span>
                ))}
              </div>
              <motion.div
                animate={{ rotate: expanded === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4 text-[#777]" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 pl-16">
                    <div className="border-t border-[rgba(240,237,230,0.08)] pt-4">
                      <div className="measurement mb-2">OVERVIEW</div>
                      <p className="text-[#f0ede6]/70 leading-relaxed mb-4">{project.desc}</p>
                      <div className="flex gap-4">
                        {project.links.map((link, j) => (
                          <a
                            key={j}
                            href={link.href}
                            className="flex items-center gap-1 font-mono text-xs text-[#0047AB] hover:underline"
                          >
                            {link.label}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
