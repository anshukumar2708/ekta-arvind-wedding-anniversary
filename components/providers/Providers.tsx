"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { AudioProvider } from "./AudioProvider";
import { CelebrationProvider } from "./CelebrationProvider";
import { ExperienceProvider } from "./ExperienceProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ExperienceProvider>
        <AudioProvider>
          <CelebrationProvider>{children}</CelebrationProvider>
        </AudioProvider>
      </ExperienceProvider>
    </MotionConfig>
  );
}
