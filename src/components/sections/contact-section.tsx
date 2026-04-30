'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/section-header';
import { ExternalLink } from 'lucide-react';

const links = [
  { label: 'Email me', href: 'mailto:mhdsuhailplayi@gmail.com' },
  { label: 'Freelancer', href: 'https://www.freelancer.com/u/SuhailPalazhi0', target: '_blank' },
  { label: 'GitHub', href: 'https://github.com/suhailpalazhi', target: '_blank' },
  { label: 'Instagram', href: '#', target: '_blank' },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-6 md:px-16 py-32">
      <SectionHeader
        number="06"
        title="Let's build"
        subtitle="Got a project? Let's talk"
      />

      <motion.div
        className="flex flex-wrap gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.target}
            className="group flex items-center gap-3 text-xl md:text-2xl font-light text-[#f0ede6] hover:text-[#0047AB] transition-colors"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            {link.label}
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
