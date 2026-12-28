"use client";

import { stagger } from "motion";
import { useAnimate, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { useDialogMenu } from "@/hooks/use-dialog-menu";
import {
  animationDurations,
  animationEasings,
  menuAnimations,
} from "@/lib/constants/animations";

/**
 * Manages mobile menu state, navigation animations,
 * and responsive dialog behavior.
 */
export function useMobileMenu() {
  const { dialogRef, open, close } = useDialogMenu();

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
    document.body.style.overflow = "";
  };

  // Close the menu when the viewport reaches the desktop breakpoint.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");

    const closeOnDesktop = () => {
      if (desktop.matches) {
        dialogRef.current?.close();
      }
    };

    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [dialogRef]);

  return {
    dialogRef,
    navigationRef,
    isOpen,
    openMenu,
    close,
    handleClose,
  };
}
