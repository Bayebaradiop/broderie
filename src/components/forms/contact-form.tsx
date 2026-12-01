"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { openWhatsapp, requestWhatsappUrl } from "@/lib/whatsapp";
import { normalizeSnPhone, snPhoneSchema } from "@/lib/phone";
import { savedProfile } from "@/store/customer";
import { Field, SelectInput, TextArea, TextInput } from "./fields";

const schema = z.object({
  name: z.string().min(2, "Indiquez votre nom"),
  phone: snPhoneSchema,
  email: z.union([z.literal(""), z.email("Adresse e-mail invalide")]),
  subject: z.string().min(1),
  message: z.string().min(10, "Votre message est un peu court (10 caractères minimum)").max(1000, "1000 caractères maximum"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [profile] = useState(savedProfile);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: profile.name, phone: profile.phone, email: "", subject: "Tenues et sur mesure", message: "" },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (v) => {
        openWhatsapp(
          requestWhatsappUrl({
            title: `💬 *${v.subject}*`,
            fields: [
              ["Nom", v.name],
              ["Téléphone", normalizeSnPhone(v.phone)!],
              ["E-mail", v.email],
            ],
            footer: v.message,
          }),
        );
        toast.success("Message prêt dans WhatsApp", { description: "Appuyez sur « Envoyer » dans WhatsApp. Réponse en moins d’une heure." });
        reset({ name: v.name, phone: v.phone, email: "", subject: v.subject, message: "" });
      })}
      className="grid gap-5 rounded-3xl border bg-card p-6 sm:grid-cols-2 sm:p-8"
    >
      <Field label="Nom" required error={errors.name?.message}>
        {(a) => <TextInput {...a} autoComplete="name" {...register("name")} />}
      </Field>
      <Field label="Téléphone" required error={errors.phone?.message}>
        {(a) => <TextInput {...a} type="tel" autoComplete="tel" {...register("phone")} placeholder="Votre numéro WhatsApp" />}
      </Field>
      <Field label="E-mail" error={errors.email?.message} hint="Facultatif">
        {(a) => <TextInput {...a} type="email" autoComplete="email" {...register("email")} />}
      </Field>
      <Field label="Sujet" error={errors.subject?.message}>
        {(a) => (
          <SelectInput {...a} {...register("subject")}>
            {["Tenues et sur mesure", "Broderie", "Machines piqueuses", "Couveuses", "Suivi de commande", "Service après-vente", "Autre"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectInput>
        )}
      </Field>
      <Field label="Message" required error={errors.message?.message} className="sm:col-span-2">
        {(a) => <TextArea {...a} {...register("message")} className="min-h-36" />}
      </Field>
      <button type="submit" disabled={isSubmitting} className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition hover:brightness-105 disabled:opacity-60 sm:col-span-2 sm:justify-self-start sm:px-10">
        <WhatsAppIcon className="size-5" /> Envoyer sur WhatsApp
      </button>
    </form>
  );
}
