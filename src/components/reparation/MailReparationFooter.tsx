import React from "react";
import { motion } from "framer-motion";

const colonnes = [
  {
    titre: "Navigation",
    liens: ["Catalogue modules", "Diagnostic", "Suivi colis", "Facturation"],
  },
  {
    titre: "Conformité",
    liens: ["Mentions légales", "Politique RGPD", "Cookies", "CGV"],
  },
  {
    titre: "Atelier",
    liens: ["Horaires", "Adresse d'expédition", "FAQ technique"],
  },
];

const reseaux = ["LinkedIn", "YouTube", "Instagram"];

export function MailReparationFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#020308]">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-0 h-px w-[150%] bg-gradient-to-r from-transparent via-[#C62828] to-transparent"
        animate={{ x: ["-10%", "10%"] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-white">ModulePost</p>
          <p className="max-w-xs text-sm leading-relaxed text-[#B0B0B0]">
            Laboratoire spécialisé dans la micro-réparation de calculateurs automobiles. Expédition sécurisée,
            suivi transparent, conformité européenne.
          </p>
          <div className="flex flex-wrap gap-2">
            {reseaux.map((r) => (
              <motion.span
                key={r}
                whileHover={{ y: -2, scale: 1.03 }}
                className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#B0B0B0] transition-colors hover:border-[#C62828]/50 hover:text-white"
              >
                {r}
              </motion.span>
            ))}
          </div>
        </div>
        {colonnes.map((c) => (
          <div key={c.titre} className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/80">{c.titre}</p>
            <ul className="space-y-2">
              {c.liens.map((lien) => (
                <li key={lien}>
                  <motion.span
                    whileHover={{ x: 4 }}
                    className="inline-block cursor-default text-sm text-[#B0B0B0] transition-colors hover:text-white"
                  >
                    {lien}
                  </motion.span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-[#B0B0B0]">
        © {new Date().getFullYear()} ModulePost — Démo visuelle sans traitement réel de données.
      </div>
    </footer>
  );
}
