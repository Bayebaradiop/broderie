"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, FileImage, FileText, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { formatDate } from "@/lib/format";
import { openWhatsapp, requestWhatsappUrl } from "@/lib/whatsapp";
import { normalizeSnPhone, snPhoneSchema } from "@/lib/phone";
import { savedProfile, useCustomer } from "@/store/customer";
import { embroideryTypes, threadOptions } from "@/data/embroideryServices";
import { useAdmin } from "@/store/admin";
import { Field, SelectInput, TextArea, TextInput } from "./fields";
import { isoDateInDays, makeId, makeReference, nowIso } from "@/lib/ids";
import { VoiceNoteHint } from "@/components/shared/trust";

const MAX_SIZE = 10 * 1024 * 1024;

const schema = z.object({
  type: z.string().min(1, "Choisissez un type de broderie"),
  quantity: z.string().regex(/^[1-9]\d{0,3}$/, "Entre 1 et 9999 pièces"),
  thread: z.string().min(1),
  fabricProvided: z.enum(["oui", "non"]),
  size: z.string().max(40),
  date: z.string().min(1, "Indiquez le délai souhaité"),
  workshop: z.string().min(2, "Indiquez votre nom ou celui de l'atelier"),
  phone: snPhoneSchema,
  email: z.union([z.literal(""), z.email("Adresse e-mail invalide")]),
  district: z.string().min(2, "Indiquez votre quartier"),
  message: z.string().max(800, "800 caractères maximum"),
});

type FormValues = z.infer<typeof schema>;

export function EmbroideryForm() {
  const addRequest = useAdmin((s) => s.addRequest);
  const saveProfile = useCustomer((s) => s.save);
  const [profile] = useState(savedProfile);
  const [moreDetails, setMoreDetails] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState<{ reference: string; url: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [minDate] = useState(() => isoDateInDays(2));

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      type: "Plastron de boubou",
      quantity: "1",
      thread: "Or",
      fabricProvided: "oui",
      size: "",
      date: "",
      workshop: profile.name,
      phone: profile.phone,
      email: "",
      district: profile.district,
      message: "",
    },
  });

  const fabricProvided = useWatch({ control, name: "fabricProvided" });

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const pickFile = (f: File | undefined) => {
    setFileError(null);
    if (!f) return;
    const okType = /\.(png|jpe?g|webp|pdf|dst|pes|svg)$/i.test(f.name);
    if (!okType) return setFileError("Formats acceptés : JPG, PNG, WEBP, SVG, PDF, DST, PES");
    if (f.size > MAX_SIZE) return setFileError("Fichier trop volumineux (10 Mo maximum)");
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(f.type.startsWith("image/") ? URL.createObjectURL(f) : null);
  };

  const removeFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const onSubmit = async (values: FormValues) => {
    const reference = makeReference("BR", 2233, 700);
    const url = requestWhatsappUrl({
      title: "🧵 *Demande de devis broderie*",
      reference,
      fields: [
        ["Type", values.type],
        ["Nombre de pièces", values.quantity],
        ["Couleur de fil", values.thread],
        ["Tissu fourni", values.fabricProvided === "oui" ? "oui, j’apporte mes tissus" : "non, devis tissu compris"],
        ["Dimensions du motif", values.size],
        ["Date souhaitée", formatDate(values.date)],
        ["Nom / atelier", values.workshop],
        ["Téléphone", normalizeSnPhone(values.phone)!],
        ["E-mail", values.email],
        ["Quartier", values.district],
        ["Message", values.message],
        ["Fichier du motif", file ? `${file.name} (je l’envoie juste après ce message)` : undefined],
      ],
      footer: "Merci de m’envoyer le devis et un aperçu de la broderie.",
    });
    addRequest({
      id: makeId("req"),
      reference,
      kind: "broderie",
      customerName: values.workshop,
      phone: normalizeSnPhone(values.phone)!,
      summary: `${values.quantity} × ${values.type.toLowerCase()}, fil ${values.thread.toLowerCase()}`,
      details: {
        Type: values.type,
        Fil: values.thread,
        "Tissu fourni": values.fabricProvided === "oui" ? "Oui" : "Non, à fournir par l'atelier",
        ...(values.size ? { Dimensions: values.size } : {}),
        ...(file ? { Fichier: file.name } : {}),
        Quartier: values.district,
        ...(values.message ? { Message: values.message } : {}),
      },
      quantity: Number(values.quantity),
      desiredDate: values.date,
      status: "Nouvelle",
      createdAt: nowIso(),
    });
    saveProfile({ name: values.workshop, phone: normalizeSnPhone(values.phone)!, district: values.district });
    // Envoi de la demande sur WhatsApp (message pré-rempli vers le numéro de l'atelier)
    openWhatsapp(url);
    setDone({ reference, url });
    toast.success("Demande prête dans WhatsApp", { description: `Référence ${reference} : appuyez sur « Envoyer »` });
  };

  if (done) {
    return (
      <div className="rounded-3xl border bg-card p-10 text-center">
        <CheckCircle2 className="mx-auto size-14 text-brand-500" aria-hidden />
        <h3 className="mt-4 text-3xl font-semibold text-brand">Demande {done.reference} prête</h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Le récapitulatif s’est ouvert dans WhatsApp : appuyez sur <strong className="text-foreground">« Envoyer »</strong>.
          {file && (
            <>
              {" "}Pensez à joindre votre fichier <strong className="text-foreground">{file.name}</strong> dans la conversation.
            </>
          )}{" "}
          Nous vous répondons avec un devis et un aperçu de la broderie sous 24 h.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={done.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" /> WhatsApp ne s’est pas ouvert ? Envoyer
          </a>
          <button
            type="button"
            onClick={() => {
              setDone(null);
              reset();
              removeFile();
            }}
            className="inline-flex h-12 items-center justify-center rounded-full border px-6 font-medium"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8 rounded-3xl border bg-card p-5 sm:p-8 lg:p-10">
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl font-semibold text-brand">1. Votre broderie</legend>
        <Field label="Type de broderie" required error={errors.type?.message}>
          {(a) => (
            <SelectInput {...a} {...register("type")}>
              {embroideryTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </SelectInput>
          )}
        </Field>
        <Field label="Nombre de pièces" required error={errors.quantity?.message} hint="Tarif dégressif dès 20 pièces">
          {(a) => <TextInput {...a} inputMode="numeric" {...register("quantity")} />}
        </Field>
        <Field label="Couleur de fil" error={errors.thread?.message}>
          {(a) => (
            <SelectInput {...a} {...register("thread")}>
              {threadOptions.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </SelectInput>
          )}
        </Field>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium">Fournissez-vous le tissu ?</legend>
          <div className="flex flex-wrap gap-3">
            {[
              ["oui", "Oui, j'apporte mes tissus coupés"],
              ["non", "Non, je souhaite un devis tissu compris"],
            ].map(([val, label]) => (
              <label
                key={val}
                className={`flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2.5 text-sm transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-gold/30 ${fabricProvided === val ? "border-brand bg-brand-50" : "border-border"}`}
              >
                <input type="radio" value={val} {...register("fabricProvided")} className="size-5 accent-[#0f3d2e]" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </fieldset>

      <fieldset>
        <legend className="mb-4 font-serif text-2xl font-semibold text-brand">2. Votre motif</legend>
        {!file ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pickFile(e.dataTransfer.files?.[0]);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${dragging ? "border-gold bg-gold-100/40" : "border-input bg-sand/40"}`}
          >
            <UploadCloud className="size-10 text-gold-600" aria-hidden />
            <p className="mt-3 font-medium">Glissez votre fichier ici</p>
            <p className="text-sm text-muted-foreground">Logo, photo, dessin ou fichier machine (DST, PES), 10 Mo max</p>
            <button type="button" onClick={() => inputRef.current?.click()} className="mt-4 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ivory">
              Parcourir mes fichiers
            </button>
            <input
              ref={inputRef}
              type="file"
              className="sr-only"
              aria-label="Choisir un fichier de motif"
              accept=".png,.jpg,.jpeg,.webp,.svg,.pdf,.dst,.pes"
              onChange={(e) => pickFile(e.target.files?.[0])}
            />
          </div>
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border bg-sand/40 p-4">
            <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-card">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element -- aperçu local (blob:), non optimisable par next/image
                <img src={preview} alt="Aperçu du motif envoyé" className="size-full object-cover" />
              ) : file.name.match(/\.pdf$/i) ? (
                <FileText className="size-8 text-brand" aria-hidden />
              ) : (
                <FileImage className="size-8 text-brand" aria-hidden />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(0)} Ko · prêt à l’envoi</p>
            </div>
            <button type="button" onClick={removeFile} aria-label="Retirer le fichier" className="flex size-10 items-center justify-center rounded-full hover:bg-card">
              <X className="size-5" />
            </button>
          </div>
        )}
        {fileError && (
          <p role="alert" className="mt-2 text-sm font-medium text-destructive">
            {fileError}
          </p>
        )}
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl font-semibold text-brand">3. Délai et contact</legend>
        <Field label="Date souhaitée" required error={errors.date?.message} hint="48 h minimum">
          {(a) => <TextInput {...a} type="date" min={minDate} {...register("date")} />}
        </Field>
        <Field label="Nom ou atelier" required error={errors.workshop?.message}>
          {(a) => <TextInput {...a} {...register("workshop")} placeholder="Atelier Ndèye Couture" />}
        </Field>
        <Field label="Téléphone (WhatsApp)" required error={errors.phone?.message}>
          {(a) => <TextInput {...a} type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} placeholder="Votre numéro WhatsApp" />}
        </Field>
        <Field label="Quartier / ville" required error={errors.district?.message}>
          {(a) => <TextInput {...a} {...register("district")} placeholder="Médina, Dakar" />}
        </Field>
        {moreDetails ? (
          <>
            <Field label="Dimensions du motif" error={errors.size?.message} hint="Ex. 25 × 40 cm">
              {(a) => <TextInput {...a} {...register("size")} placeholder="25 × 40 cm" />}
            </Field>
            <Field label="E-mail" error={errors.email?.message}>
              {(a) => <TextInput {...a} type="email" autoComplete="email" {...register("email")} />}
            </Field>
            <Field label="Message" error={errors.message?.message} className="sm:col-span-2">
              {(a) => <TextArea {...a} {...register("message")} placeholder="Emplacement de la broderie, couleurs précises, références…" />}
            </Field>
          </>
        ) : (
          <button type="button" onClick={() => setMoreDetails(true)} className="justify-self-start text-sm font-medium text-brand underline-offset-4 hover:underline sm:col-span-2">
            + Ajouter des précisions (dimensions, message, e-mail) · facultatif
          </button>
        )}
      </fieldset>

      <div>
        <button type="submit" disabled={isSubmitting} className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition hover:brightness-105 disabled:opacity-60 sm:w-auto sm:px-10">
          <WhatsAppIcon className="size-5" /> Envoyer ma demande sur WhatsApp
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          Votre demande s’ouvre dans WhatsApp, prête à être envoyée à notre atelier. Devis gratuit sous 24 h.
        </p>
        <VoiceNoteHint className="mt-1 justify-start text-left" />
      </div>
    </form>
  );
}
