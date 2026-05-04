import React, { useMemo, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useSpring } from "framer-motion";
import { GRAPHIQUE_MOCK, KPI_MOCK } from "../../data/reparationCorrespondanceMock";

function CompteurAnime({ valeur, suffixe }: { valeur: number; suffixe: string }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 90, damping: 18 });
  const [affiche, setAffiche] = useState(0);

  React.useEffect(() => {
    mv.set(0);
    const t = window.setTimeout(() => mv.set(valeur), 120);
    return () => window.clearTimeout(t);
  }, [mv, valeur]);

  useMotionValueEvent(spring, "change", (v) => {
    setAffiche(Math.round(v));
  });

  return (
    <span className="tabular-nums">
      {affiche}
      {suffixe}
    </span>
  );
}

export function SectionIndicateurs() {
  const max = useMemo(() => Math.max(...GRAPHIQUE_MOCK.map((g) => g.reparations), 1), []);

  return (
    <section id="indicateurs" className="relative scroll-mt-24 bg-[#05070f] px-4 py-20 md:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C62828]">Indicateurs</p>
            <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Performance atelier (mock)</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#B0B0B0]">
              Visualisation animée des volumes traités — rendu pensé pour un futur tableau de bord administrateur.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {KPI_MOCK.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-6 shadow-xl shadow-black/40"
            >
              <div
                className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full blur-3xl"
                style={{ backgroundColor: `${k.couleur}33` }}
              />
              <p className="text-xs uppercase tracking-widest text-[#B0B0B0]">{k.label}</p>
              <p className="mt-3 text-4xl font-semibold text-white">
                <CompteurAnime valeur={k.valeur} suffixe={k.suffixe} />
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="rounded-3xl border border-white/10 bg-[#080c18] p-6 shadow-inner shadow-black/40 md:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-white">Réparations expédiées / mois</p>
            <p className="text-xs text-[#B0B0B0]">Échelle relative — données de démonstration</p>
          </div>
          <div className="flex h-56 items-end gap-2 sm:gap-3 md:h-64">
            {GRAPHIQUE_MOCK.map((g, i) => {
              const h = Math.round((g.reparations / max) * 100);
              return (
                <div key={g.mois} className="flex flex-1 flex-col items-center justify-end gap-2">
                  <motion.div
                    className="relative w-full max-w-[52px] rounded-t-xl bg-gradient-to-t from-[#0D47A1] via-[#1565C0] to-[#C62828]/90"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${Math.max(h, 12)}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.7, ease: "easeOut" }}
                    whileHover={{ filter: "brightness(1.15)" }}
                  >
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] text-white/80">
                      {g.reparations}
                    </span>
                  </motion.div>
                  <span className="text-[11px] uppercase tracking-wide text-[#B0B0B0]">{g.mois}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
