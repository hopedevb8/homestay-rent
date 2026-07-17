"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useState } from "react";

type HeroSlide = {
  src: string;
  alt: string;
};

export function HeroMediaSlider({ slides }: { slides: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayCycle, setAutoplayCycle] = useState(0);

  const rotateSlide = useEffectEvent(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  });

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      rotateSlide();
    }, 4200);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoplayCycle, slides.length]);

  function activateSlide(index: number) {
    setActiveIndex(index);
    setAutoplayCycle((current) => current + 1);
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] md:h-[99vh]">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          aria-hidden={index !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            alt={slide.alt}
            className={`object-cover object-center transition-transform duration-[7000ms] ${index === activeIndex ? "scale-100" : "scale-[1.04]"}`}
            fill
            priority={index === 0}
            sizes="100vw"
            src={slide.src}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent to-black/36 md:from-black/12 md:to-black/28" />

      {slides.length > 1 ? (
        <div className="absolute inset-x-0 bottom-4 z-[15] flex justify-center px-4 md:bottom-5">
          <div className="flex items-center gap-1.5 rounded-full bg-white/14 px-2.5 py-2 backdrop-blur-md md:gap-2 md:px-3">
            {slides.map((slide, index) => (
              <button
                key={`${slide.src}-dot`}
                aria-label={`Go to slide ${index + 1}`}
                aria-pressed={index === activeIndex}
                className={`flex h-6 w-6 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer`}
                onClick={() => activateSlide(index)}
                type="button"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${index === activeIndex ? "w-7 bg-white" : "w-2 bg-white/55 hover:bg-white/75"}`}
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
