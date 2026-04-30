'use client';

import { GridOverlay } from '@/components/ui/grid-overlay';
import { TechnicalCursor } from '@/components/ui/technical-cursor';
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
      <TechnicalCursor />
      <ScrollIndicator />
      <div className="relative z-10">
        {children}
      </div>
    </>
  );
}
