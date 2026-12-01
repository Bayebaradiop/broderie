import { cn } from "@/lib/utils";

/**
 * Motif géométrique inspiré des plastrons brodés : losanges et entrelacs.
 * Utilisé en décoration de fond, très discret.
 */
export function EmbroideryPattern({ className, id = "emb" }: { className?: string; id?: string }) {
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M28 4 L52 28 L28 52 L4 28 Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <path d="M28 16 L40 28 L28 40 L16 28 Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="28" cy="28" r="2" fill="currentColor" />
          <circle cx="0" cy="0" r="1.5" fill="currentColor" />
          <circle cx="56" cy="0" r="1.5" fill="currentColor" />
          <circle cx="0" cy="56" r="1.5" fill="currentColor" />
          <circle cx="56" cy="56" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Séparateur ornemental : ligne – losange – ligne */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-3 text-gold", className)}>
      <span className="h-px w-12 bg-current opacity-60" />
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path d="M9 1 L17 9 L9 17 L1 9 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M9 5 L13 9 L9 13 L5 9 Z" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  );
}
