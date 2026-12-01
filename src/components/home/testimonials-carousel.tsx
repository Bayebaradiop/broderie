"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Rating } from "@/components/shared/misc";
import type { Testimonial } from "@/types";

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const t = items[index];
  const go = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  const initials = t.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div className="relative mx-auto max-w-3xl text-center">
      <Quote className="mx-auto size-10 text-gold" aria-hidden />
      <div className="min-h-[220px] sm:min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <blockquote className="mt-6 font-serif text-2xl leading-snug text-brand sm:text-3xl">« {t.quote} »</blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand font-serif text-lg font-semibold text-gold">
                {initials}
              </span>
              <span className="text-left">
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-muted-foreground">
                  {t.role} · {t.city} · {t.activity}
                </span>
              </span>
              <span className="hidden sm:block">
                <Rating value={t.rating} />
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Témoignage précédent"
          className="flex size-11 items-center justify-center rounded-full border border-brand/20 text-brand transition hover:bg-brand hover:text-ivory"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Témoignage ${i + 1}`}
              aria-current={i === index}
              className="flex h-11 min-w-6 items-center justify-center px-1"
            >
              <span className={`block h-2 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-2 bg-brand/20"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Témoignage suivant"
          className="flex size-11 items-center justify-center rounded-full border border-brand/20 text-brand transition hover:bg-brand hover:text-ivory"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
