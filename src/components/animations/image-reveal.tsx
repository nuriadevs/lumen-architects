"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";

import {
  animationDurations,
  animationEasings,
} from "@/lib/constants/animations";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
};

/**
 * Reveals an image through a vertical clipping animation.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  duration = animationDurations.slow,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
  });

  const shouldReduceMotion = useReducedMotion();

  const shouldAnimate = isInView && !shouldReduceMotion;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={false}
        animate={{
          clipPath: shouldAnimate
            ? ["inset(30% 0 0 0)", "inset(0% 0 0 0)"]
            : "inset(0% 0 0 0)",
        }}
        transition={{
          duration: shouldAnimate ? duration : 0,
          delay: shouldAnimate ? delay : 0,
          ease: [...animationEasings.editorial],
        }}
        className="absolute inset-0 motion-reduce:[clip-path:none]!"
      >
        {children}
      </motion.div>
    </div>
  );
}
