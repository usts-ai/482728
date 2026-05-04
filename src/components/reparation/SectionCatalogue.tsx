import React from "react";
import { motion } from "framer-motion";
import { MODULES_CATALOGUE } from "../../data/reparationCorrespondanceMock";

export function SectionCatalogue() {
  return (
    <section id="catalogue" className="scroll-mt-24 bg-[#03050c] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0D47A1]">Catalogue</p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Modules électroniques pris en charge</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#B0B0B0]">
            Fiches techniques synthétiques : symptômes fréquents, diagnostic payant et délais moyens de traitement.
            Sélection visuelle pour guider le client avant expédition.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MODULES_CATALOGUE.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1f] shadow-xl shadow-black/50"
              style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
            >
              <div className="relative h-44 overflow-hidden">
                <motion.img
                  src={m.image}
                  alt={m.nom}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[11px] text-white backdrop-blur-md">
                  {m.prixDiag} diagnostic
                </span>
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-lg font-semibold text-white">{m.nom}</h3>
                <p className="text-sm text-[#B0B0B0]">{m.symptomes}</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#B0B0B0]">
                  <span>Délai indicatif</span>
                  <span className="font-medium text-white">{m.delai}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C62828]/50 hover:bg-[#C62828]/10"
                >
                  Voir la fiche (démo)
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
