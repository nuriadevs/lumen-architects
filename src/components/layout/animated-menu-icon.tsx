"use client";

import { motion, useReducedMotion } from "motion/react";

import { animationEasings, menuAnimations } from "@/lib/constants/animations";
import { mobileMenuIcons } from "@/lib/constants/icons";

const MenuIcon = mobileMenuIcons.menu;
const CloseIcon = mobileMenuIcons.close;

type AnimatedMenuIconProps = {
  isOpen: boolean;
};

/**
 * Animates the transition between the hamburger and close icons.
 */
export function AnimatedMenuIcon({ isOpen }: AnimatedMenuIconProps) {
  const shouldReduceMotion = useReducedMotion();

  const transition = {
    duration: shouldReduceMotion ? 0 : menuAnimations.iconDuration,
    ease: animationEasings.smooth,
  };

  return (
    <span
      aria-hidden="true"
      className="relative grid size-7 place-items-center"
    >
      {/* Hamburger icon */}
      <motion.span
        initial={false}
        animate={{
          opacity: isOpen ? 0 : 1,
          rotate: isOpen ? -45 : 0,
          scale: isOpen ? 0.75 : 1,
        }}
        transition={transition}
        className="absolute inset-0 grid place-items-center motion-reduce:transform-none!"
      >
        <MenuIcon className="size-7" strokeWidth={1.5} />
      </motion.span>

      {/* Close icon */}
      <motion.span
        initial={false}
        animate={{
          opacity: isOpen ? 1 : 0,
          rotate: isOpen ? 0 : 45,
          scale: isOpen ? 1 : 0.75,
        }}
        transition={transition}
        className="absolute inset-0 grid place-items-center motion-reduce:transform-none!"
      >
        <CloseIcon className="size-7" strokeWidth={1.5} />
      </motion.span>
    </span>
  );
}
