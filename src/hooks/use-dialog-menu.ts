import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

/**
 * Manages the opening and closing of a navigation dialog.
 *
 * @param desktopQuery - The media query that matches desktop layouts.
 * @returns The dialog ref and handlers to open and close it.
 */
export function useDialogMenu(desktopQuery = "(min-width: 1024px)") {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  const restoreScroll = useCallback(() => {
    if (previousOverflow.current === null) return;

    document.body.style.overflow = previousOverflow.current;
    previousOverflow.current = null;
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
    restoreScroll();
  }, [restoreScroll]);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open || window.matchMedia(desktopQuery).matches)
      return;

    dialog.showModal();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  };

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    close();
  }, [pathname, close]);

  useEffect(() => {
    const query = window.matchMedia(desktopQuery);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [desktopQuery, close]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      if (!dialog.open) restoreScroll();
    };

    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      restoreScroll();
    };
  }, [restoreScroll]);

  return { dialogRef, open, close };
}
