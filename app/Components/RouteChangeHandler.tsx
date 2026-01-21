'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RouteChangeHandler() {
  const pathname = usePathname();

  useEffect(() => {
    // On route change, kill all GSAP animations and ScrollTriggers
    // This runs BEFORE components unmount
    return () => {
      // Kill all ScrollTriggers with reset (unpins elements)
      const allTriggers = ScrollTrigger.getAll();
      allTriggers.forEach(trigger => {
        try {
          trigger.kill(true); // true = reset/unpin the element
        } catch (e) {
          // Silently fail
        }
      });

      // Kill all GSAP tweens and timelines
      gsap.globalTimeline.clear();
      gsap.killTweensOf('*');
      
      // Clear all ScrollTrigger instances
      ScrollTrigger.clearMatchMedia();
    };
  }, [pathname]);

  return null;
}

