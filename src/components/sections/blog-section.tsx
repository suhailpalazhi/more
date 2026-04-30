'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/section-header';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    date: 'March 14, 2026',
    title: 'The Future of AI Automation in Offices',
    excerpt: 'How implementing autonomous agents drops processing time significantly. An exploration of moving past basic scripts to LLM-aware task handlers.',
  },
  {
    date: 'Feb 20, 2026',
    title: 'VBA in 2026: Why Legacy Tech Still Rules',
    excerpt: 'The reality of business environments. Why the oldest tech often remains the most powerful integration point in corporate environments.',
  },
  {
    date: 'Jan 05, 2026',
    title: 'Advanced Scraping: Evading Rate Limits',
    excerpt: 'A deep dive into Selenium headless configurations and proxy rotating techniques to safely extract data from heavily fortified SPAs.',
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="px-6 md:px-16 py-32">
      <SectionHeader
        number="05"
        title="Writings & Thoughts"
        subtitle="The blog"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.article
            key={post.title}
            className="group border border-[rgba(240,237,230,0.08)] bg-[#111]/30 p-6 hover:border-[#0047AB] transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <time className="measurement text-[#0047AB]">{post.date}</time>
            <h3 className="mt-3 text-lg font-medium text-[#f0ede6] group-hover:text-[#0047AB] transition-colors">
              {post.title}
            </h3>
            <p className="mt-3 text-sm text-[#f0ede6]/60 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#0047AB] group-hover:gap-3 transition-all"
            >
              Read Article
              <ArrowRight className="w-3 h-3" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
