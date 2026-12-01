import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { EmbroideryPattern } from "@/components/shared/pattern";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative flex flex-1 items-center overflow-hidden py-24">
        <EmbroideryPattern className="text-brand opacity-[0.05]" id="nf-pattern" />
        <div className="container-page relative text-center">
          <p className="font-serif text-[9rem] font-semibold leading-none text-brand sm:text-[12rem]">
            4<span className="text-gold">◆</span>4
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-brand sm:text-5xl">Ce fil s’est perdu en chemin</h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            La page que vous cherchez n’existe pas ou a été déplacée. Reprenons ensemble depuis le début.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory">
              Retour à l’accueil <ArrowRight className="size-4" />
            </Link>
            <Link href="/boutique" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand/20 px-7 font-medium text-brand">
              <Search className="size-4" /> Explorer la boutique
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
