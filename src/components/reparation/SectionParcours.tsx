import React from "react";
import { motion } from "framer-motion";

const etapes = [
  {
    titre: "Sélection du module",
    texte:
      "Choix du calculateur, symptômes et options d'expédition sécurisée.",
  },
  {
    titre: "Paiement du diagnostic",
    texte: "Paiement en ligne mocké : Stripe à intégrer ultérieurement sur la version finale.",
  },
  {
    titre: "Envoi du matériel",
    texte: "Emballage antistatique recommandé, étiquette colis et preuve de dépôt.",
  },
  {
    titre: "Suivi & devis",
    texte:
      "Photos d'atelier, devis accepté ou refusé, puis réparation et QA complète.",
  },
];

export function SectionParcours() {
  return (
    <section id="parcours" className="scroll-mt-24 bg-[#05070f] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C62828]">Parcours client</p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">De la commande au retour du module</h2>
          <p className="mt-3 text-sm text-[#B0B0B0]">
            Navigation fluide entre les sections : chaque étape est pensée pour rassurer et accélérer la prise de
            décision.
          </p>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2">
          <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-[#C62828] via-white/20 to-[#0D47A1] md:block" />
          {etapes.map((e, i) => (
            <motion.div
              key={e.titre}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-6 backdrop-blur-md md:pl-12"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0D47A1]/40 text-sm font-semibold text-white md:absolute md:left-0 md:top-6 md:-translate-x-1/2">
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold text-white">{e.titre}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B0B0B0]">{e.texte}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
