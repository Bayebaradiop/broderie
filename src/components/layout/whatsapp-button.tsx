"use client";

import { motion } from "framer-motion";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./social-icons";

export function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink("Bonjour Maison Teranga, je souhaite avoir des informations.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous contacter sur WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-5 right-5 z-30 hidden items-center lg:flex gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.55)] transition hover:pr-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20" aria-hidden />
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">
        Une question ?
      </span>
    </motion.a>
  );
}
