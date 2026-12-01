import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maison-teranga.sn"),
  title: {
    default: `${siteConfig.name} | Tenues traditionnelles, broderie et machines à Dakar`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "grand boubou",
    "kaftan homme",
    "bazin riche",
    "broderie Dakar",
    "broderie automatique",
    "machine piqueuse",
    "couveuse 136 œufs",
    "couveuse 200 œufs",
    "tenue traditionnelle Sénégal",
  ],
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [{ url: "/images/boubou-brode-mannequin.jpg", width: 1280, height: 1920, alt: "Grand boubou brodé" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3d2e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
