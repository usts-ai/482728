import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const IMG_ATELIER =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=85";
const IMG_DETAIL =
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80";

export function SectionLaboratoire() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-6%", "8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["8%", "-6%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  return (
    <section
      ref={ref}
      id="laboratoire"
      className="relative scroll-mt-24 overflow-hidden bg-[#020308] px-4 py-24 md:px-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(13,71,161,0.35),_transparent_55%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B0B0B0]">Ambiance atelier</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Laboratoire &quot;clean room&quot; évocateur</h2>
          <p className="text-sm leading-relaxed text-[#B0B0B0]">
            Bancs de test, oscilloscopes et stations micro-soudure : le design s&apos;inspire des environnements
            électroniques haute précision pour renforcer la confiance du client final.
          </p>
          <ul className="space-y-3 text-sm text-[#B0B0B0]">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C62828]" />
              Flux antistatique, double contrôle qualité et photos macro systématiques.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0D47A1]" />
              Archivage EEPROM, restauration firmware et traçabilité complète des opérations.
            </li>
          </ul>
        </div>

        <div className="relative h-[420px] sm:h-[480px]">
          <motion.div style={{ y: y1, rotate }} className="absolute inset-x-6 top-0 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/60">
            <img src={IMG_ATELIER} alt="Atelier automobile" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020308] via-transparent to-transparent" />
          </motion.div>
          <motion.div
            style={{ y: y2 }}
            className="absolute -bottom-4 left-0 w-[55%] overflow-hidden rounded-2xl border border-white/15 shadow-xl shadow-black/50 sm:w-1/2"
          >
            <img src={IMG_DETAIL} alt="Détail véhicule" className="h-40 w-full object-cover sm:h-48" loading="lazy" />
          </motion.div>
          <motion.div
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-10 hidden h-32 w-32 rounded-full bg-[#C62828]/30 blur-3xl md:block"
          />
        </div>
      </div>
    </section>
  );
}
