import { SiteLayout } from '@/components/layout/site-layout';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { TimelineSection } from '@/components/sections/timeline-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { BlogSection } from '@/components/sections/blog-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <SiteLayout>
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <SkillsSection />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
      <footer className="px-6 md:px-16 py-8 border-t border-[rgba(240,237,230,0.08)]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#777]">
          <span>© 2026 Suhail Palazhi</span>
          <span className="font-mono text-xs">Malappuram · Kerala · India</span>
        </div>
      </footer>
    </SiteLayout>
  );
}
