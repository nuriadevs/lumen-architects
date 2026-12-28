"use client";

import { stagger } from "motion";
import { useAnimate, useReducedMotion } from "motion/react";
import { useState } from "react";

import { useDialogMenu } from "@/hooks/use-dialog-menu";
import {
  animationDurations,
  animationEasings,
  menuAnimations,
} from "@/lib/constants/animations";

/**
 * Manages the mobile menu's visual state and navigation animations.
 * Delegates native dialog behavior to useDialogMenu.
 */
export function useMobileMenu() {
  const { dialogRef, open, close } = useDialogMenu("(min-width: 64rem)");

  const [navigationRef, animate] = useAnimate<HTMLUListElement>();
  const [isOpen, setIsOpen] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // Open the dialog and animate the navigation items.
  const openMenu = () => {
    open();

    if (!dialogRef.current?.open) return;

    setIsOpen(true);

    if (!navigationRef.current) return;

    if (shouldReduceMotion) {
      animate(
        "[data-menu-item]",
        {
          opacity: 1,
          y: 0,
        },
        {
          duration: 0,
        },
      );

      return;
    }

    animate(
      "[data-menu-item]",
      {
        opacity: [menuAnimations.initialOpacity, 1],
        y: [menuAnimations.distance, 0],
      },
      {
        duration: animationDurations.normal,
        delay: stagger(menuAnimations.stagger),
        ease: [...animationEasings.editorial],
      },
    );
  };

  // Synchronize the visual state when the native dialog closes.
  const handleClose = () => {
    if (dialogRef.current?.open) return;

    setIsOpen(false);
  };

  return {
    dialogRef,
    navigationRef,
    isOpen,
    openMenu,
    close,
    handleClose,
  };
}
