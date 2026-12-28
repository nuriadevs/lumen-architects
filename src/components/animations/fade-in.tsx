"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";

import {
  animationDelays,
  animationDistances,
  animationDurations,
  animationEasings,
} from "@/lib/constants/animations";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
};

/**
 * Reveals content with a subtle upward animation when it enters the viewport.
 */
export function FadeIn({
  children,
  className,
  delay = animationDelays.none,
  duration = animationDurations.normal,
  distance = animationDistances.medium,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
  });

  const shouldReduceMotion = useReducedMotion();

  const shouldAnimate = isInView && !shouldReduceMotion;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        shouldAnimate
          ? {
              opacity: [0.85, 1],
              y: [distance, 0],
            }
          : {
              opacity: 1,
              y: 0,
            }
      }
      transition={{
        duration: shouldAnimate ? duration : 0,
        delay: shouldAnimate ? delay : 0,
        ease: animationEasings.standard,
      }}
      className={`motion-reduce:transform-none! motion-reduce:opacity-100! ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
