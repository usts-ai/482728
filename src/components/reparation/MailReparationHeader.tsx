import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const liensServices = [
  { titre: "Diagnostic express", desc: "Banc de test dédié, rapport photo inclus" },
  { titre: "Micro-soudure BGA", desc: "Intervention niveau composant" },
  { titre: "Reprogrammation", desc: "Sauvegarde EEPROM, restauration usine" },
];

const liensNav = [
  { id: "accueil", libelle: "Accueil" },
  { id: "catalogue", libelle: "Catalogue" },
  { id: "parcours", libelle: "Parcours" },
  { id: "laboratoire", libelle: "Laboratoire" },
  { id: "indicateurs", libelle: "Indicateurs" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function MailReparationHeader() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [servicesOuverts, setServicesOuverts] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070f]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => scrollToId("accueil")}
          className="group flex items-center gap-2 text-left"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C62828] to-[#0D47A1] shadow-lg shadow-[#C62828]/25 transition-transform duration-300 group-hover:scale-105">
            <span className="text-sm font-bold tracking-tight text-white">MP</span>
            <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-white/20 transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold tracking-wide text-white">ModulePost</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B0B0B0]">
              Réparation par correspondance
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {liensNav.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollToId(l.id)}
              className="group relative rounded-full px-3 py-2 text-sm text-[#B0B0B0] transition-colors hover:text-white"
            >
              <span className="relative z-10">{l.libelle}</span>
              <span className="pointer-events-none absolute inset-x-2 bottom-1 z-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#C62828] to-[#0D47A1] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </button>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setServicesOuverts(true)}
            onMouseLeave={() => setServicesOuverts(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-white transition-colors hover:bg-white/5"
            >
              Services
              <motion.span animate={{ rotate: servicesOuverts ? 180 : 0 }} className="inline-block text-xs">
                ▾
              </motion.span>
            </button>
            <AnimatePresence>
              {servicesOuverts && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1f]/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl"
                >
                  {liensServices.map((s) => (
                    <div
                      key={s.titre}
                      className="cursor-default rounded-xl px-3 py-3 transition-colors hover:bg-white/5"
                    >
                      <p className="text-sm font-medium text-white">{s.titre}</p>
                      <p className="text-xs text-[#B0B0B0]">{s.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => scrollToId("catalogue")}
            className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white shadow-inner shadow-white/5 md:inline-flex"
          >
            Espace client (démo)
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => scrollToId("parcours")}
            className="hidden rounded-full bg-gradient-to-r from-[#C62828] to-[#8B0000] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#C62828]/30 sm:inline-flex"
          >
            Envoyer un module
          </motion.button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            onClick={() => setMenuOuvert((v) => !v)}
            aria-label="Ouvrir le menu"
          >
            <span className="text-lg">{menuOuvert ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOuvert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#05070f] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {liensNav.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    scrollToId(l.id);
                    setMenuOuvert(false);
                  }}
                  className="rounded-xl px-3 py-3 text-left text-sm text-white hover:bg-white/5"
                >
                  {l.libelle}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  scrollToId("catalogue");
                  setMenuOuvert(false);
                }}
                className="mt-2 rounded-full bg-gradient-to-r from-[#C62828] to-[#8B0000] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Envoyer un module
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
