"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

type HomePhotoGalleryProps = {
  title: string;
  images: string[];
  photoCount: number;
  ctaLabel: string;
};

export function HomePhotoGallery({
  title,
  images,
  photoCount,
  ctaLabel,
}: HomePhotoGalleryProps) {
  const [open, setOpen] = useState(false);
  const heroImages = images.slice(0, 2);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const handleOpen = () => setOpen(true);

    window.addEventListener("plumguide:open-gallery", handleOpen);

    return () => {
      window.removeEventListener("plumguide:open-gallery", handleOpen);
    };
  }, []);

  return (
    <>
      <section className="px-0 sm:px-4 sm:pt-4">
        <div className="plum-container">
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="group relative aspect-[1.28] overflow-hidden bg-[#ece7e2]">
              <Image
                alt={`${title} hero image 1`}
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 58vw"
                src={heroImages[0]}
                unoptimized
              />
            </div>

            <div className="relative hidden sm:block">
              <div className="group relative aspect-[1.28]  overflow-hidden bg-[#ece7e2]">
                <Image
                  alt={`${title} hero image 2`}
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  fill
                  sizes="46vw"
                  src={heroImages[1] ?? heroImages[0]}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/28 via-black/0 to-transparent" />
              </div>

              <button
                className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-[0.78rem] font-medium text-[#1d1d1d] shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition hover:bg-[#f7f3ef]"
                onClick={() => setOpen(true)}
                type="button"
              >
                View {photoCount} photos
              </button>
            </div>
          </div>

          <div className="mt-2 sm:hidden">
            <div className="relative overflow-hidden bg-[#ece7e2]">
              <div className="relative aspect-[1.18]">
                <Image
                  alt={`${title} mobile image 2`}
                  className="object-cover"
                  fill
                  sizes="100vw"
                  src={heroImages[1] ?? heroImages[0]}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/28 via-black/0 to-transparent" />
              </div>
              <button
                className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-[0.78rem] font-medium text-[#1d1d1d] shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                onClick={() => setOpen(true)}
                type="button"
              >
                View {photoCount} photos
              </button>
            </div>
          </div>
        </div>
      </section>

      {open ? (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-4 py-6 sm:px-6"
          role="dialog"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-4 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-[0.78rem] uppercase tracking-[0.18em] text-white/70">
                  {ctaLabel}
                </p>
                <h2 className="mt-2 font-serif text-[2rem]">{title}</h2>
              </div>
              <button
                aria-label="Close gallery"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/18"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative aspect-[1.12] overflow-hidden rounded-[8px] bg-[#2f2c29]"
                >
                  <Image
                    alt={`${title} gallery image ${index + 1}`}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    src={image}
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
