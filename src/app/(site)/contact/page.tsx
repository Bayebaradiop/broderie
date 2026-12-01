import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { siteConfig, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Atelier-boutique à Sicap Liberté 6, Dakar. Téléphone, WhatsApp, e-mail et horaires d'ouverture.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Parlons de votre projet" description="Une question, un devis, un conseil ? Notre équipe vous répond du lundi au samedi.">
        <Breadcrumbs items={[{ label: "Contact" }]} />
      </PageHeader>
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <a href={whatsappLink("Bonjour Maison Teranga !")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-[#25D366] p-5 text-white transition hover:brightness-105">
            <WhatsAppIcon className="size-9" />
            <div>
              <p className="font-semibold">WhatsApp, le plus rapide</p>
              <p className="text-sm text-white/85">Écrivez ou envoyez un vocal, en {siteConfig.languages}. Réponse {siteConfig.responseTime}.</p>
            </div>
          </a>
          {[
            { icon: Phone, label: "Téléphone", value: siteConfig.phone, href: siteConfig.phoneHref },
            { icon: Mail, label: "E-mail", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
            { icon: MapPin, label: "Atelier-boutique", value: siteConfig.address },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-4 rounded-2xl border bg-card p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                {href ? (
                  <a href={href} className="break-words font-semibold hover:text-brand">{value}</a>
                ) : (
                  <p className="font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex items-start gap-4 rounded-2xl border bg-card p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
              <Clock className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Horaires</p>
              {siteConfig.hours.map((h) => (
                <p key={h.days} className="font-semibold">
                  {h.days} : <span className="font-normal">{h.time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <ContactForm />
          <div className="overflow-hidden rounded-3xl border">
            <iframe
              title="Carte : Maison Teranga, Sicap Liberté 6, Dakar"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-17.4700%2C14.7080%2C-17.4420%2C14.7260&layer=mapnik&marker=14.7172%2C-17.4560"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
}
