import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/misc";
import { EmbroideryPattern } from "@/components/shared/pattern";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "./newsletter-form";
import { SocialIcon, type SocialName } from "./social-icons";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-brand text-ivory/80">
      <EmbroideryPattern className="text-gold opacity-[0.05]" id="footer-pattern" />
      <div className="container-page relative">
        {/* Newsletter */}
        <div className="grid gap-8 border-b border-ivory/10 py-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow text-gold">Newsletter</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory sm:text-4xl">Les nouvelles collections en avant-première</h2>
            <p className="mt-2 text-sm">Offres réservées, nouveautés et conseils d’entretien. Pas plus d’un e-mail par mois.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Depuis 2012, notre atelier dakarois habille les hommes pour les grands moments, brode pour les tailleurs et
              équipe les ateliers et les éleveurs avec des machines fiables.
            </p>
            <div className="mt-6 flex gap-2">
              {(Object.entries(siteConfig.socials) as [SocialName, string][]).map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex size-10 items-center justify-center rounded-full border border-ivory/15 transition hover:border-gold hover:text-gold"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Boutique" links={footerNav.boutique} className="lg:col-span-2" />
          <FooterColumn title="Services" links={footerNav.services} className="lg:col-span-2" />
          <FooterColumn title="Aide" links={footerNav.aide} className="lg:col-span-2" />

          <div className="space-y-4 text-sm sm:col-span-2 lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">Contact</h3>
            <p className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {siteConfig.address}
            </p>
            <a href={siteConfig.phoneHref} className="flex gap-2.5 hover:text-gold">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex gap-2.5 break-all hover:text-gold">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {siteConfig.email}
            </a>
            <div className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <div>
                {siteConfig.hours.map((h) => (
                  <p key={h.days}>
                    {h.days} : {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ivory/10 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
          <p className="flex items-center gap-3">
            <span>Paiement à la livraison</span>
            <span className="text-gold">◆</span>
            <span>Wave</span>
            <span className="text-gold">◆</span>
            <span>Orange Money</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="transition hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
