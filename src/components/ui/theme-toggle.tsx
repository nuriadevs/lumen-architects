"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import * as React from "react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ThemeOption = {
  key: string;
  label: string;
  value: "light" | "dark" | "system";
};

type ThemeToggleProps = {
  side?: "top" | "bottom";
  container?: React.RefObject<HTMLElement | null>;
};

/**
 * Lets users choose a light or dark theme or follow their system preference.
 *
 * @returns A localized dropdown that indicates the selected theme option.
 */
export function ThemeToggle({ side = "bottom", container }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const tAccess = useTranslations("accessibility.themeToggle");
  const tTheme = useTranslations("theme");

  const shouldReduceMotion = useReducedMotion();

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const themeOptions = tTheme.raw("options") as ThemeOption[];

  const currentThemeLabel = mounted
    ? themeOptions.find((option) => option.value === theme)?.label
    : undefined;

  const isDark = resolvedTheme === "dark";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="relative size-10 shrink-0 cursor-pointer rounded-full"
          />
        }
      >
        {/* Animated theme icon */}
        <span
          aria-hidden="true"
          className="relative grid size-5 shrink-0 place-items-center"
        >
          {!mounted || !resolvedTheme || shouldReduceMotion ? (
            <>
              <Sun className="size-5 dark:hidden" />
              <Moon className="hidden size-5 dark:block" />
            </>
          ) : (
            <AnimatePresence initial={false} mode="sync">
              <motion.span
                key={resolvedTheme}
                initial={{
                  opacity: 0,
                  scale: 0.6,
                  rotate: 90,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.6,
                  rotate: -90,
                }}
                transition={{
                  duration: 0.25,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 grid place-items-center"
              >
                {isDark ? (
                  <Moon className="size-5" />
                ) : (
                  <Sun className="size-5" />
                )}
              </motion.span>
            </AnimatePresence>
          )}
        </span>

        <span className="sr-only">
          {tAccess("label")}
          {currentThemeLabel && (
            <>
              . {tAccess("currentTheme")}: {currentThemeLabel}
            </>
          )}
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side={side}
        align="end"
        container={container}
        aria-label={tAccess("menuLabel")}
        className="w-44"
      >
        <DropdownMenuRadioGroup
          value={mounted ? (theme ?? "") : ""}
          onValueChange={(value) => {
            if (value === "light" || value === "dark" || value === "system") {
              setTheme(value);
            }
          }}
        >
          {themeOptions.map((option) => {
            const isSelected = mounted && theme === option.value;

            return (
              <DropdownMenuRadioItem
                key={option.key}
                value={option.value}
                label={option.label}
                showIndicator={false}
                closeOnClick
                className="flex cursor-pointer items-center justify-between gap-2"
              >
                <span>{option.label}</span>

                {isSelected && (
                  <span className="text-xs text-muted-foreground">
                    {tAccess("selected")}
                  </span>
                )}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
