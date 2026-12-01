"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Field, TextInput } from "@/components/forms/fields";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store/auth";
import { snPhoneSchema } from "@/lib/phone";

const loginSchema = z.object({
  identifier: z.string().min(5, "Indiquez votre e-mail ou téléphone"),
  password: z.string().min(6, "6 caractères minimum"),
});
const registerSchema = z
  .object({
    name: z.string().min(3, "Indiquez votre nom complet"),
    phone: snPhoneSchema,
    email: z.email("Adresse e-mail invalide"),
    password: z.string().min(8, "8 caractères minimum").regex(/\d/, "Au moins un chiffre"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Les mots de passe ne correspondent pas" });

export function AuthPanel() {
  const [mode, setMode] = useState<"login" | "register">("login");
  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border bg-card lg:grid-cols-2">
      <div className="relative hidden min-h-[560px] lg:block">
        <SmartImage src={images.grandBoubouMarine.src} alt={images.grandBoubouMarine.alt} fill sizes="40vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-brand/90 via-brand/30 to-transparent" />
        <div className="absolute bottom-0 p-10 text-ivory">
          <p className="font-serif text-3xl font-semibold leading-snug">« Votre espace pour suivre commandes, demandes sur mesure et broderies. »</p>
        </div>
      </div>
      <div className="p-6 sm:p-10">
        <div role="tablist" className="grid grid-cols-2 rounded-full bg-sand p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              type="button"
              onClick={() => setMode(m)}
              className={cn("h-11 rounded-full text-sm font-semibold transition", mode === m ? "bg-card text-brand shadow" : "text-muted-foreground")}
            >
              {m === "login" ? "Connexion" : "Créer un compte"}
            </button>
          ))}
        </div>
        {mode === "login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}

function PasswordInput(props: React.ComponentProps<"input">) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <TextInput {...props} type={show ? "text" : "password"} className="pr-12" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"} className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground">
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

function LoginForm() {
  const login = useAuth((s) => s.login);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "pape.diallo@exemple.sn", password: "teranga2026" },
  });
  return (
    <form
      noValidate
      className="mt-8 space-y-5"
      onSubmit={handleSubmit(async () => {
        await new Promise((r) => setTimeout(r, 700));
        login({ name: "Pape Moussa Diallo", email: "pape.diallo@exemple.sn", phone: "+221 77 412 33 21" });
        toast.success("Bienvenue Pape Moussa !");
      })}
    >
      <div>
        <h1 className="text-3xl font-semibold text-brand">Bon retour parmi nous</h1>
        <p className="mt-1 text-sm text-muted-foreground">Démo : les identifiants sont pré-remplis.</p>
      </div>
      <Field label="E-mail ou téléphone" required error={errors.identifier?.message}>
        {(a) => <TextInput {...a} autoComplete="username" {...register("identifier")} />}
      </Field>
      <Field label="Mot de passe" required error={errors.password?.message}>
        {(a) => <PasswordInput {...a} autoComplete="current-password" {...register("password")} />}
      </Field>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked className="size-5 accent-[#0f3d2e]" /> Se souvenir de moi
        </label>
        <button type="button" onClick={() => toast.info("Un lien de réinitialisation vous a été envoyé (démo).")} className="font-medium text-brand hover:underline">
          Mot de passe oublié ?
        </button>
      </div>
      <button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-full bg-brand font-semibold text-ivory transition hover:bg-brand-600 disabled:opacity-60">
        {isSubmitting ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}

function RegisterForm() {
  const login = useAuth((s) => s.login);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", password: "", confirm: "" },
  });
  return (
    <form
      noValidate
      className="mt-8 grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit(async (v) => {
        await new Promise((r) => setTimeout(r, 800));
        login({ name: v.name, email: v.email, phone: v.phone });
        toast.success("Compte créé avec succès", { description: `Bienvenue ${v.name.split(" ")[0]} !` });
      })}
    >
      <div className="sm:col-span-2">
        <h1 className="text-3xl font-semibold text-brand">Créer mon compte</h1>
        <p className="mt-1 text-sm text-muted-foreground">Suivez vos commandes et enregistrez vos mensurations.</p>
      </div>
      <Field label="Nom complet" required error={errors.name?.message} className="sm:col-span-2">
        {(a) => <TextInput {...a} autoComplete="name" {...register("name")} />}
      </Field>
      <Field label="Téléphone" required error={errors.phone?.message}>
        {(a) => <TextInput {...a} type="tel" autoComplete="tel" {...register("phone")} placeholder="Votre numéro WhatsApp" />}
      </Field>
      <Field label="E-mail" required error={errors.email?.message}>
        {(a) => <TextInput {...a} type="email" autoComplete="email" {...register("email")} />}
      </Field>
      <Field label="Mot de passe" required error={errors.password?.message} hint="8 caractères dont un chiffre">
        {(a) => <PasswordInput {...a} autoComplete="new-password" {...register("password")} />}
      </Field>
      <Field label="Confirmation" required error={errors.confirm?.message}>
        {(a) => <PasswordInput {...a} autoComplete="new-password" {...register("confirm")} />}
      </Field>
      <button type="submit" disabled={isSubmitting} className="h-12 rounded-full bg-brand font-semibold text-ivory transition hover:bg-brand-600 disabled:opacity-60 sm:col-span-2">
        {isSubmitting ? "Création…" : "Créer mon compte"}
      </button>
    </form>
  );
}
