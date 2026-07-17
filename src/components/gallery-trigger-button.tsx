"use client";

export function GalleryTriggerButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={className}
      onClick={() => window.dispatchEvent(new Event("plumguide:open-gallery"))}
      type="button"
    >
      {children}
    </button>
  );
}
