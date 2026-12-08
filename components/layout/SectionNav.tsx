"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { navSections } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SectionNav() {
  const { entered } = useExperience();
  const [active, setActive] = useState(navSections[0].id);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-love via-rose to-gold shadow-[0_0_12px_rgb(255_77_109/0.8)]"
        style={{ scaleX: progress }}
      />
      <motion.nav
        aria-label="Sections"
        initial={{ opacity: 0, x: 20 }}
        animate={entered ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="fixed right-5 top-1/2 z-[70] hidden -translate-y-1/2 lg:block"
      >
        <ul className="flex flex-col items-end gap-4">
          {navSections.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-3 py-0.5"
                >
                  <span
                    className={cn(
                      "pointer-events-none translate-x-2 whitespace-nowrap rounded-full px-3 py-1 text-xs tracking-wider opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                      "glass text-blush",
                    )}
                  >
                    {label}
                  </span>
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-500",
                      isActive
                        ? "h-3 w-3 bg-rose shadow-[0_0_12px_rgb(255_77_109/0.9)]"
                        : "h-2 w-2 bg-blush/30 group-hover:bg-blush/70",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </>
  );
}
