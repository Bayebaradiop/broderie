"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-input bg-card px-4 text-[15px] outline-none transition placeholder:text-muted-foreground/70 focus:border-gold focus:ring-3 focus:ring-gold/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15 disabled:opacity-60";

type FieldProps = {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

/** Enveloppe accessible : libellé, aide et message d'erreur reliés au champ. */
export function Field({ label, error, hint, required, className, children }: FieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-destructive" aria-hidden> *</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-28 py-3", className)} {...props} />;
}

export function SelectInput({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select className={cn(control, "h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", className)} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235c635f' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} {...props}>
      {children}
    </select>
  );
}

/** Carte de choix (radio stylisé) */
export function ChoiceCard({
  checked,
  title,
  description,
  icon,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type" | "title"> & { title: ReactNode; description?: ReactNode; icon?: ReactNode; checked?: boolean }) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer gap-3 rounded-2xl border-2 bg-card p-4 transition hover:border-brand/40 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-gold/30",
        checked ? "border-brand bg-brand-50/60" : "border-border",
        className,
      )}
    >
      <input type="radio" className="sr-only" checked={checked} {...props} />
      {icon && <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", checked ? "bg-brand text-ivory" : "bg-sand text-brand")}>{icon}</span>}
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        {description && <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>}
      </span>
      <span
        aria-hidden
        className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border-2", checked ? "border-brand bg-brand text-ivory" : "border-input")}
      >
        {checked && <Check className="size-3" />}
      </span>
    </label>
  );
}

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Étapes">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s} className="flex flex-1 items-center gap-2" aria-current={active ? "step" : undefined}>
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition",
                done && "border-brand bg-brand text-ivory",
                active && "border-gold bg-gold text-brand",
                !done && !active && "border-border bg-card text-muted-foreground",
              )}
            >
              {done ? <Check className="size-4" /> : i + 1}
            </span>
            <span className={cn("hidden text-sm font-medium md:block", active ? "text-brand" : "text-muted-foreground")}>{s}</span>
            {i < steps.length - 1 && <span className={cn("h-0.5 flex-1 rounded-full", done ? "bg-brand" : "bg-border")} />}
          </li>
        );
      })}
    </ol>
  );
}
