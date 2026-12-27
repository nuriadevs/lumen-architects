"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import * as React from "react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  const { theme, setTheme } = useTheme();

  const tAccess = useTranslations("accessibility.themeToggle");
  const tTheme = useTranslations("theme");

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const themeOptions = tTheme.raw("options") as ThemeOption[];

  const currentThemeLabel = mounted
    ? themeOptions.find((option) => option.value === theme)?.label
    : undefined;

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
        <Sun
          className="size-5 rotate-0 scale-100 transition-transform duration-200 ease-out motion-reduce:transition-none dark:-rotate-90 dark:scale-0"
          aria-hidden="true"
        />

        <Moon
          className="absolute size-5 rotate-90 scale-0 transition-transform duration-200 ease-out motion-reduce:transition-none dark:rotate-0 dark:scale-100"
          aria-hidden="true"
        />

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
        className="w-40"
      >
        {themeOptions.map((option) => {
          const isSelected = mounted && theme === option.value;

          return (
            <DropdownMenuItem
              key={option.key}
              onClick={() => setTheme(option.value)}
              className="flex cursor-pointer items-center justify-between gap-4"
            >
              <span>{option.label}</span>

              {isSelected && (
                <span className="text-xs text-muted-foreground">
                  {tAccess("selected")}
                </span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
