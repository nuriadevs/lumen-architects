"use client";

import { X } from "lucide-react";
import { useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { ProjectInfoDialogProps } from "@/types/project";

/**
 * Renders a button that opens a modal dialog with the project's description
 * and technical specifications.
 */
export function ProjectInfoDialog({
  title,
  meta,
  details,
  specs,
  openLabel,
  closeLabel,
}: ProjectInfoDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const openDialog = () => {
    const dialog = ref.current;

    if (!dialog) return;

    dialog.setAttribute("closedby", "any");
    dialog.showModal();
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        aria-haspopup="dialog"
        onClick={openDialog}
      >
        {openLabel}
        <span className="sr-only">: {title}</span>
      </Button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-lg border border-border bg-popover text-popover-foreground backdrop:bg-footer/70"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h4 id={titleId} className="font-serif text-item">
              {title}
            </h4>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => ref.current?.close()}
              aria-label={closeLabel}
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>

          <p className="mt-1 text-sm text-lumen-muted">{meta}</p>

          <p className="mt-5 leading-relaxed">{details}</p>

          <dl className="mt-6 border-border border-t text-sm">
            {specs.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[7rem_1fr] gap-4 border-border border-b py-3"
              >
                <dt className="text-lumen-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </dialog>
    </>
  );
}
