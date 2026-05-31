'use client';

import { GridOverlay } from '@/components/ui/grid-overlay';
import { ScrollIndicator } from '@/components/ui/scroll-indicator';
import { ParticleFieldEffect } from '@/components/effects/particle-field';

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <ParticleFieldEffect />
      <GridOverlay />
      <ScrollIndicator />
      <div className="relative z-10">
        {children}
      </div>
    </>
  );
}
