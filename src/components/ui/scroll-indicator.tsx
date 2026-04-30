'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function ScrollIndicator() {
  const { scrollYProgress } = useScroll();
  const [ticks, setTicks] = useState<number[]>([]);

  useEffect(() => {
    const updateTicks = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const tickCount = Math.floor(docHeight / 200);
      setTicks(Array.from({ length: tickCount }, (_, i) => i));
    };

    updateTicks();
    window.addEventListener('resize', updateTicks);
    return () => window.removeEventListener('resize', updateTicks);
  }, []);

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
      <div className="flex flex-col items-center gap-1">
        {ticks.slice(0, 20).map((tick) => (
          <motion.div
            key={tick}
            className="w-8 h-[1px] bg-[rgba(240,237,230,0.08)]"
            initial={{ opacity: 0.3 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
          />
        ))}
      </div>

      <div className="absolute top-0 right-0 w-[1px] h-full bg-[rgba(240,237,230,0.08)]">
        <motion.div
          className="absolute top-0 left-0 w-full bg-[#0047AB]"
          style={{ scaleY, originY: 0 }}
        />
      </div>

      <div className="mt-2 measurement text-center">
        {Math.round(scrollYProgress.get() * 100)}%
      </div>
    </div>
  );
}
