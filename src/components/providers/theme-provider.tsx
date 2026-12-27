"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type * as React from "react";

// The server renders an executable script. On the client, mark it as data
// to avoid a React 19 warning with next-themes 0.4.6.
const scriptProps =
  typeof window === "undefined"
    ? undefined
    : ({ type: "application/json" } as const);

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  );
}
