"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Home, Ruler, Shirt, Store } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { openWhatsapp, requestWhatsappUrl } from "@/lib/whatsapp";
import { normalizeSnPhone, snPhoneSchema } from "@/lib/phone";
import { savedProfile, useCustomer } from "@/store/customer";
import { formatDate, formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";
import { ChoiceCard, Field, SelectInput, Stepper, TextArea, TextInput } from "./fields";
import { MEASURES, MeasurementDiagram, type MeasureKey } from "./measurement-diagram";
import { isoDateInDays, makeId, makeReference, nowIso } from "@/lib/ids";

const MODELS = [
  { value: "Grand boubou", base: 120000, desc: "Ample et majestueux, 3 pièces" },
  { value: "Kaftan", base: 55000, desc: "Coupe droite, élégante et moderne" },
  { value: "Tunique et pantalon", base: 60000, desc: "Ensemble deux pièces pratique" },
  { value: "Djellaba", base: 45000, desc: "Longue et fluide, à capuche ou non" },
] as const;

const FABRICS = [
  { value: "Bazin riche", extra: 35000 },
  { value: "Gabardine satinée", extra: 15000 },
  { value: "Coton peigné", extra: 5000 },
  { value: "Lin", extra: 12000 },
  { value: "Je fournis mon tissu", extra: -10000 },
];

const EMBROIDERY = [
  { value: "Fil d'or", extra: 25000 },
  { value: "Ton sur ton", extra: 15000 },
  { value: "Argent", extra: 20000 },
  { value: "Sans broderie", extra: 0 },
];

const measureSchema = z.string().refine((v) => v === "" || (/^\d{2,3}(,\d)?$/.test(v.replace(".", ",")) && Number(v.replace(",", ".")) > 0), "Indiquez une valeur en cm, ex. 104");

const schema = z
  .object({
    model: z.enum(["Grand boubou", "Kaftan", "Tunique et pantalon", "Djellaba"], "Choisissez un modèle"),
    fabric: z.string().min(1, "Choisissez un tissu"),
    color: z.string().min(2, "Indiquez la couleur souhaitée"),
    embroidery: z.string().min(1, "Choisissez une broderie"),
    cap: z.boolean(),
    quantity: z.string().regex(/^[1-9]\d?$/, "Entre 1 et 99"),
    measureMode: z.enum(["saisie", "atelier", "domicile"]),
    cou: measureSchema,
    epaules: measureSchema,
    poitrine: measureSchema,
    taille: measureSchema,
    bras: measureSchema,
    longueur: measureSchema,
    pantalon: measureSchema,
    date: z.string().min(1, "Choisissez une date"),
    occasion: z.string(),
    name: z.string().min(3, "Indiquez votre nom complet"),
    phone: snPhoneSchema,
    email: z.union([z.literal(""), z.email("Adresse e-mail invalide")]),
    district: z.string().min(2, "Indiquez votre quartier"),
    notes: z.string().max(600, "600 caractères maximum"),
    consent: z.boolean().refine((v) => v, "Merci de confirmer pour envoyer votre demande"),
  })
  .superRefine((v, ctx) => {
    if (v.measureMode !== "saisie") return;
    for (const m of MEASURES) {
      if (m.key === "pantalon" && v.model !== "Tunique et pantalon" && v.model !== "Grand boubou") continue;
      const raw = v[m.key as MeasureKey];
      if (!raw) {
        ctx.addIssue({ code: "custom", path: [m.key], message: "Mesure requise" });
        continue;
      }
      const n = Number(raw.replace(",", "."));
      if (n < m.min || n > m.max) ctx.addIssue({ code: "custom", path: [m.key], message: `Entre ${m.min} et ${m.max} cm` });
    }
  });

type FormValues = z.infer<typeof schema>;

const STEPS = ["Modèle et tissu", "Mensurations", "Délai et contact", "Récapitulatif"];
const STEP_FIELDS: FieldPath<FormValues>[][] = [
  ["model", "fabric", "color", "embroidery", "quantity"],
  ["measureMode", ...MEASURES.map((m) => m.key as FieldPath<FormValues>)],
  ["date", "name", "phone", "email", "district", "notes"],
  ["consent"],
];

export function CustomOrderForm({ initialModel }: { initialModel?: string }) {
  const addRequest = useAdmin((s) => s.addRequest);
  const saveProfile = useCustomer((s) => s.save);
  const [profile] = useState(savedProfile);
  const [step, setStep] = useState(0);
  const [activeMeasure, setActiveMeasure] = useState<MeasureKey | null>(null);
  const [submitted, setSubmitted] = useState<{ reference: string; values: FormValues; url: string } | null>(null);

  const validModel = MODELS.find((m) => m.value === initialModel)?.value ?? "Grand boubou";

  const [minDate] = useState(() => isoDateInDays(5));

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      model: validModel,
      fabric: "Bazin riche",
      color: "",
      embroidery: "Fil d'or",
      cap: true,
      quantity: "1",
      measureMode: "domicile",
      cou: "", epaules: "", poitrine: "", taille: "", bras: "", longueur: "", pantalon: "",
      date: "",
      occasion: "Tabaski",
      name: profile.name,
      phone: profile.phone,
      email: "",
      district: profile.district,
      notes: "",
      consent: false,
    },
  });

  const v = useWatch({ control }) as FormValues;
  const model = MODELS.find((m) => m.value === v.model)!;
  const unit =
    model.base +
    (FABRICS.find((f) => f.value === v.fabric)?.extra ?? 0) +
    (EMBROIDERY.find((e) => e.value === v.embroidery)?.extra ?? 0) +
    (v.cap ? 5000 : 0);
  const qty = Number(v.quantity) || 1;
  const estimate = unit * qty;

  const next = async () => {
    const ok = await trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (ok) {
      setStep((s) => s + 1);
      window.scrollTo({ top: document.getElementById("formulaire")!.offsetTop - 100, behavior: "smooth" });
    }
  };
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const onSubmit = async (values: FormValues) => {
    const reference = makeReference("SM", 1049, 900);
    const details: Record<string, string> = {
      Modèle: values.model,
      Tissu: values.fabric,
      Couleur: values.color,
      Broderie: values.embroidery,
      Bonnet: values.cap ? "Oui" : "Non",
      Mensurations: values.measureMode === "saisie" ? "Saisies en ligne" : values.measureMode === "atelier" ? "À l'atelier" : "À domicile",
      Occasion: values.occasion,
      Quartier: values.district,
    };
    if (values.measureMode === "saisie") for (const m of MEASURES) if (values[m.key as MeasureKey]) details[m.label] = `${values[m.key as MeasureKey]} cm`;
    addRequest({
      id: makeId("req"),
      reference,
      kind: "sur-mesure",
      customerName: values.name,
      phone: normalizeSnPhone(values.phone)!,
      summary: `${values.model} ${values.fabric.toLowerCase()}, ${values.color}, broderie ${values.embroidery.toLowerCase()}`,
      details,
      quantity: Number(values.quantity),
      desiredDate: values.date,
      status: "Nouvelle",
      createdAt: nowIso(),
    });
    const url = requestWhatsappUrl({
      title: "✂️ *Demande de confection sur mesure*",
      reference,
      fields: [
        ...Object.entries(details),
        ["Quantité", values.quantity],
        ["Livraison souhaitée", formatDate(values.date)],
        ["Estimation du site", formatPrice(estimate)],
        ["Nom", values.name],
        ["Téléphone", normalizeSnPhone(values.phone)!],
        ["E-mail", values.email],
        ["Précisions", values.notes],
      ],
      footer: "Merci de me confirmer le devis et le délai.",
    });
    saveProfile({ name: values.name, phone: normalizeSnPhone(values.phone)!, district: values.district });
    // Envoi de la demande sur WhatsApp (message pré-rempli vers le numéro de l'atelier)
    openWhatsapp(url);
    setSubmitted({ reference, values, url });
    toast.success("Demande prête dans WhatsApp", { description: `Référence ${reference} : appuyez sur « Envoyer »` });
    window.scrollTo({ top: document.getElementById("formulaire")!.offsetTop - 100, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border bg-card p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto size-16 text-brand-500" aria-hidden />
        <h2 className="mt-5 text-4xl font-semibold text-brand">Merci {submitted.values.name.split(" ")[0]} !</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          Votre demande <strong className="text-foreground">{submitted.reference}</strong> s’est ouverte dans WhatsApp :
          appuyez sur <strong className="text-foreground">« Envoyer »</strong>. Un tailleur vous répond sous 24 h pour
          valider le devis et organiser {submitted.values.measureMode === "saisie" ? "l’essayage" : "la prise de mesures"}.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">Estimation indicative</p>
        <p className="font-serif text-4xl font-semibold text-brand">{formatPrice(estimate)}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={submitted.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" /> WhatsApp ne s’est pas ouvert ? Envoyer
          </a>
          <Link href="/boutique/tenues" className="inline-flex h-12 items-center justify-center rounded-full border px-6 font-medium">
            Continuer mes achats
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-3xl border bg-card p-5 shadow-sm sm:p-8 lg:p-10">
      <Stepper steps={STEPS} current={step} />
      <p className="mt-4 text-sm text-muted-foreground md:hidden">
        Étape {step + 1} sur {STEPS.length} : <span className="font-medium text-foreground">{STEPS[step]}</span>
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
              {/* ---------------- Étape 1 ---------------- */}
              {step === 0 && (
                <div className="space-y-7">
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium">Modèle <span className="text-destructive">*</span></legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {MODELS.map((m) => (
                        <ChoiceCard
                          key={m.value}
                          value={m.value}
                          checked={v.model === m.value}
                          {...register("model")}
                          icon={<Shirt className="size-5" />}
                          title={m.value}
                          description={`${m.desc} · dès ${formatPrice(m.base)}`}
                        />
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Tissu" required error={errors.fabric?.message}>
                      {(a) => (
                        <SelectInput {...a} {...register("fabric")}>
                          {FABRICS.map((f) => (
                            <option key={f.value}>{f.value}</option>
                          ))}
                        </SelectInput>
                      )}
                    </Field>
                    <Field label="Couleur souhaitée" required error={errors.color?.message} hint="Ex. bleu nuit, blanc cassé, bordeaux…">
                      {(a) => <TextInput {...a} {...register("color")} placeholder="Bleu nuit" list="couleurs" />}
                    </Field>
                    <datalist id="couleurs">
                      {["Blanc cassé", "Bleu nuit", "Bleu ciel", "Bordeaux", "Noir", "Crème", "Émeraude", "Gris perle"].map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                    <Field label="Broderie" required error={errors.embroidery?.message}>
                      {(a) => (
                        <SelectInput {...a} {...register("embroidery")}>
                          {EMBROIDERY.map((e) => (
                            <option key={e.value}>{e.value}</option>
                          ))}
                        </SelectInput>
                      )}
                    </Field>
                    <Field label="Quantité" required error={errors.quantity?.message} hint="Pour plusieurs personnes, précisez-le à l'étape 3.">
                      {(a) => <TextInput {...a} {...register("quantity")} inputMode="numeric" />}
                    </Field>
                  </div>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-sand/60 p-4 text-sm">
                    <input type="checkbox" {...register("cap")} className="size-5 accent-[#0f3d2e]" />
                    <span>
                      <strong>Ajouter un bonnet assorti brodé</strong> <span className="text-muted-foreground">(+ 5 000 FCFA)</span>
                    </span>
                  </label>
                </div>
              )}

              {/* ---------------- Étape 2 ---------------- */}
              {step === 1 && (
                <div className="space-y-7">
                  <fieldset>
                    <legend className="mb-1 text-sm font-medium">Vos mesures</legend>
                    <p className="mb-3 text-sm text-muted-foreground">Vous ne les connaissez pas ? Pas de souci : un tailleur les prend pour vous, gratuitement.</p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <ChoiceCard value="domicile" checked={v.measureMode === "domicile"} {...register("measureMode")} icon={<Home className="size-5" />} title="Un tailleur vient chez moi" description="Dakar · gratuit · conseillé" />
                      <ChoiceCard value="atelier" checked={v.measureMode === "atelier"} {...register("measureMode")} icon={<Store className="size-5" />} title="Je passe à l’atelier" description="Sicap Liberté 6" />
                      <ChoiceCard value="saisie" checked={v.measureMode === "saisie"} {...register("measureMode")} icon={<Ruler className="size-5" />} title="Je connais mes mesures" description="Saisie guidée par un schéma" />
                    </div>
                  </fieldset>

                  {v.measureMode === "saisie" ? (
                    <div className="grid gap-6 md:grid-cols-[180px_1fr]">
                      <div className="mx-auto h-72 w-44 rounded-2xl bg-sand/60 p-3 md:sticky md:top-28">
                        <MeasurementDiagram active={activeMeasure} />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {MEASURES.map((m, i) => {
                          const optional = m.key === "pantalon" && v.model !== "Tunique et pantalon" && v.model !== "Grand boubou";
                          const reg = register(m.key as MeasureKey);
                          return (
                            <Field key={m.key} label={`${i + 1}. ${m.label}${optional ? " (facultatif)" : ""}`} required={!optional} hint={m.hint} error={errors[m.key as MeasureKey]?.message}>
                              {(a) => (
                                <div className="relative">
                                  <TextInput
                                    {...a}
                                    {...reg}
                                    inputMode="decimal"
                                    placeholder={String(Math.round((m.min + m.max) / 2))}
                                    className="pr-12"
                                    onFocus={() => setActiveMeasure(m.key)}
                                    onBlur={(e) => {
                                      setActiveMeasure(null);
                                      reg.onBlur(e);
                                    }}
                                  />
                                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">cm</span>
                                </div>
                              )}
                            </Field>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-gold/40 bg-gold-100/40 p-6 text-sm leading-relaxed">
                      {v.measureMode === "atelier" ? (
                        <p>
                          Passez à notre atelier (Rue 10 x Bourguiba, Sicap Liberté 6) du lundi au samedi de 9 h à 20 h. La
                          prise de mesures prend environ 10 minutes. Nous vous appelons pour fixer un créneau.
                        </p>
                      ) : (
                        <p>
                          Un tailleur se déplace chez vous à Dakar pour prendre vos mesures, sans frais supplémentaires.
                          Nous vous appelons pour convenir d’un rendez-vous.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- Étape 3 ---------------- */}
              {step === 2 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Date souhaitée de livraison" required error={errors.date?.message} hint="Minimum 5 jours ouvrés">
                    {(a) => <TextInput {...a} type="date" min={minDate} {...register("date")} />}
                  </Field>
                  <Field label="Occasion" error={errors.occasion?.message}>
                    {(a) => (
                      <SelectInput {...a} {...register("occasion")}>
                        {["Tabaski", "Korité", "Mariage", "Baptême", "Magal", "Cérémonie religieuse", "Autre"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </SelectInput>
                    )}
                  </Field>
                  <Field label="Nom complet" required error={errors.name?.message}>
                    {(a) => <TextInput {...a} autoComplete="name" {...register("name")} placeholder="Moussa Diop" />}
                  </Field>
                  <Field label="Téléphone (WhatsApp)" required error={errors.phone?.message}>
                    {(a) => <TextInput {...a} type="tel" autoComplete="tel" {...register("phone")} placeholder="Votre numéro WhatsApp" />}
                  </Field>
                  <Field label="E-mail" error={errors.email?.message} hint="Facultatif">
                    {(a) => <TextInput {...a} type="email" autoComplete="email" {...register("email")} placeholder="vous@exemple.sn" />}
                  </Field>
                  <Field label="Quartier / ville" required error={errors.district?.message}>
                    {(a) => <TextInput {...a} {...register("district")} placeholder="Mermoz, Dakar" />}
                  </Field>
                  <Field label="Précisions" error={errors.notes?.message} className="sm:col-span-2" hint="Modèle de référence, détails de broderie, personnes à habiller…">
                    {(a) => <TextArea {...a} {...register("notes")} placeholder="Je souhaite un col officier et une broderie discrète sur les manches…" />}
                  </Field>
                </div>
              )}

              {/* ---------------- Étape 4 ---------------- */}
              {step === 3 && (
                <div className="space-y-6">
                  <dl className="grid overflow-hidden rounded-2xl border text-sm sm:grid-cols-2">
                    {[
                      ["Modèle", `${v.model} × ${v.quantity}`],
                      ["Tissu", v.fabric],
                      ["Couleur", v.color],
                      ["Broderie", v.embroidery],
                      ["Bonnet assorti", v.cap ? "Oui" : "Non"],
                      ["Mensurations", v.measureMode === "saisie" ? "Saisies en ligne" : v.measureMode === "atelier" ? "Prise à l'atelier" : "Prise à domicile"],
                      ["Livraison souhaitée", v.date ? formatDate(v.date) : "—"],
                      ["Occasion", v.occasion],
                      ["Contact", `${v.name} · ${v.phone}`],
                      ["Quartier", v.district],
                    ].map(([k, val]) => (
                      <div key={k} className="flex justify-between gap-4 border-b px-4 py-3 odd:sm:border-r">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="text-right font-medium">{val}</dd>
                      </div>
                    ))}
                  </dl>
                  {v.measureMode === "saisie" && (
                    <div className="flex flex-wrap gap-2">
                      {MEASURES.filter((m) => v[m.key as MeasureKey]).map((m) => (
                        <span key={m.key} className="rounded-full bg-sand px-3 py-1 text-xs">
                          {m.label} : <strong>{v[m.key as MeasureKey]} cm</strong>
                        </span>
                      ))}
                    </div>
                  )}
                  <label className="flex cursor-pointer gap-3 text-sm">
                    <input type="checkbox" {...register("consent")} className="mt-0.5 size-5 shrink-0 accent-[#0f3d2e]" aria-invalid={!!errors.consent} />
                    <span>
                      Je confirme l’exactitude de ces informations et j’accepte d’être recontacté(e) pour valider le devis.
                      Un acompte de 50 % sera demandé à la validation, hors du site.
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="text-sm font-medium text-destructive">
                      {errors.consent.message}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Récap prix */}
        <aside className="h-fit rounded-2xl bg-brand p-6 text-ivory lg:sticky lg:top-28">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Estimation</p>
          <p className="mt-2 font-serif text-4xl font-semibold">{formatPrice(estimate)}</p>
          <p className="mt-1 text-xs text-ivory/60">Prix indicatif, confirmé par devis</p>
          <ul className="mt-5 space-y-2 border-t border-ivory/15 pt-5 text-sm text-ivory/80">
            <li className="flex justify-between"><span>{v.model}</span><span>{formatPrice(model.base)}</span></li>
            <li className="flex justify-between"><span>{v.fabric}</span><span>{formatPrice(FABRICS.find((f) => f.value === v.fabric)?.extra ?? 0)}</span></li>
            <li className="flex justify-between"><span>Broderie</span><span>{formatPrice(EMBROIDERY.find((e) => e.value === v.embroidery)?.extra ?? 0)}</span></li>
            {v.cap && <li className="flex justify-between"><span>Bonnet</span><span>{formatPrice(5000)}</span></li>}
            <li className="flex justify-between font-medium text-ivory"><span>Quantité</span><span>× {qty}</span></li>
          </ul>
        </aside>
      </div>

      <div className="mt-10 flex items-center justify-between gap-3 border-t pt-6">
        {step > 0 ? (
          <button type="button" onClick={prev} className="inline-flex h-12 items-center gap-2 rounded-full border px-5 font-medium">
            <ArrowLeft className="size-4" /> Retour
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory transition hover:bg-brand-600">
            Continuer <ArrowRight className="size-4" />
          </button>
        ) : (
          <button type="submit" disabled={isSubmitting} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white transition hover:brightness-105 disabled:opacity-60">
            <WhatsAppIcon className="size-5" /> Envoyer sur WhatsApp
          </button>
        )}
      </div>
    </form>
  );
}
