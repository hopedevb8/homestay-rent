"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

export function AppModal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#1d1d1d]/54 px-4 py-6">
      <button
        aria-label="Close modal"
        className="absolute inset-0"
        onClick={onClose}
        type="button"
      />
      <div className="relative z-[121] w-full max-w-md rounded-[30px] border border-[#e7dfd8] bg-white p-6 shadow-[0_30px_80px_rgba(24,24,24,0.24)] sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 className="font-serif text-[2rem] leading-[0.96] text-[#1d1d1d]">
            {title}
          </h2>
          <button
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd5cf] bg-[#fcfaf7] text-[#1d1d1d] transition hover:bg-white"
            onClick={onClose}
            type="button"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
