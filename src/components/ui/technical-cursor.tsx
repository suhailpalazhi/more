'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function TechnicalCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [lagPosition, setLagPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [lastMoveTime, setLastMoveTime] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      setLastMoveTime(Date.now());
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLagPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }));

      if (Date.now() - lastMoveTime > 100) {
        setIsVisible(false);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [position, lastMoveTime]);

  if (typeof window === 'undefined') return null;

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)'
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      >
        <div className="w-3 h-3 border border-[#0047AB] rotate-45" />
      </motion.div>

      <motion.div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: lagPosition.x,
          top: lagPosition.y,
          transform: 'translate(-50%, -50%)'
        }}
        animate={{ opacity: isVisible ? 0.6 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-[#0047AB]" />
          <span className="font-mono text-[9px] text-[#777] whitespace-nowrap">
            {Math.round(lagPosition.x)} {Math.round(lagPosition.y)}
          </span>
        </div>
      </motion.div>
    </>
  );
}
