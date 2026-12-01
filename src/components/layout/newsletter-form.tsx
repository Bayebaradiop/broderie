"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Adresse e-mail invalide", { description: "Vérifiez le format, par exemple nom@exemple.sn" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast.success("Merci pour votre inscription !", { description: "Vous recevrez nos nouveautés en avant-première." });
    }, 700);
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row md:justify-end" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Adresse e-mail
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Votre adresse e-mail"
        className="h-12 w-full rounded-full border border-ivory/20 bg-ivory/5 px-5 text-ivory outline-none placeholder:text-ivory/50 focus:border-gold sm:max-w-sm"
      />
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 font-semibold text-brand transition hover:bg-gold-100 disabled:opacity-60"
      >
        {loading ? "Inscription…" : "S'inscrire"}
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
