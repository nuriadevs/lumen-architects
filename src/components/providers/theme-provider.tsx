"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type * as React from "react";

// En el servidor el script se ejecuta normal; en el cliente se marca
// como datos para que React 19 no muestre el aviso (next-themes 0.4.6)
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
