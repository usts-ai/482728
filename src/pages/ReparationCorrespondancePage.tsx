import React from "react";
import { MailReparationFooter } from "../components/reparation/MailReparationFooter";
import { MailReparationHeader } from "../components/reparation/MailReparationHeader";
import { SectionCatalogue } from "../components/reparation/SectionCatalogue";
import { SectionHero } from "../components/reparation/SectionHero";
import { SectionIndicateurs } from "../components/reparation/SectionIndicateurs";
import { SectionLaboratoire } from "../components/reparation/SectionLaboratoire";
import { SectionParcours } from "../components/reparation/SectionParcours";
import { motion } from "framer-motion";

export default function ReparationCorrespondancePage() {
  return (
    <div className="reparation-root min-h-screen bg-[#05070f] text-white antialiased">
      <MailReparationHeader />
      <main>
        <SectionHero />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl px-4 md:px-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center text-xs text-[#B0B0B0] backdrop-blur-md sm:text-sm">
            <span className="rounded-full bg-[#0D47A1]/30 px-3 py-1 text-white">Multilingue</span>
            <span>Conformité RGPD & export données (prévu)</span>
            <span className="hidden sm:inline">·</span>
            <span>Emails automatiques à chaque étape (prévu)</span>
          </div>
        </motion.div>
        <SectionCatalogue />
        <SectionParcours />
        <SectionLaboratoire />
        <SectionIndicateurs />
      </main>
      <MailReparationFooter />
    </div>
  );
}
