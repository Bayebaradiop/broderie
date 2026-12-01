"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * next/image + repli élégant : si la photo ne charge pas, on affiche un
 * dégradé aux couleurs de la marque avec une icône, jamais une image cassée.
 */
export function SmartImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-linear-to-br from-brand-600 via-brand to-brand-700 text-gold/70",
          props.fill ? "absolute inset-0" : "",
          className,
        )}
      >
        <ImageOff className="size-8" aria-hidden />
      </div>
    );
  }

  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
