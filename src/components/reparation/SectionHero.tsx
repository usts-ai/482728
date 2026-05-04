import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useScroll, useTransform } from "framer-motion";

const IMG_HERO =
  "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=2400&q=85";

export function SectionHero() {
  const root = useRef<HTMLElement | null>(null);
  const titre = useRef<HTMLHeadingElement | null>(null);
  const sous = useRef<HTMLParagraphElement | null>(null);
  const badges = useRef<HTMLDivElement | null>(null);
  const cta = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.2]);

  useLayoutEffect(() => {
    const elTitre = titre.current;
    const elSous = sous.current;
    const elBadges = badges.current;
    const elCta = cta.current;
    if (!elTitre || !elSous || !elBadges || !elCta) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        elTitre,
        { y: 48, opacity: 0, rotateX: 12 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(
        elSous,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: "power2.out" }
      );
      gsap.fromTo(
        elBadges.children,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.55, delay: 0.35, ease: "power2.out" }
      );
      gsap.fromTo(
        elCta.children,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, delay: 0.55, ease: "back.out(1.4)" }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="accueil"
      className="relative isolate min-h-[92vh] overflow-hidden bg-[#05070f] px-4 pb-20 pt-10 md:px-6"
    >
      <motion.div style={{ opacity: opacityBg }} className="pointer-events-none absolute inset-0 bg-[#0D47A1]/30" />
      <motion.div
        style={{ y: yImg, scale: scaleImg }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG_HERO})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#05070f] via-[#05070f]/90 to-[#0D47A1]/70" />
      </motion.div>

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-8" style={{ perspective: "1200px" }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-[#B0B0B0]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C62828]" />
            Atelier certifié — flux colis assurés
          </p>
          <h1
            ref={titre}
            className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            Réparation de modules auto{" "}
            <span className="bg-gradient-to-r from-[#C62828] via-[#ff5252] to-[#0D47A1] bg-clip-text text-transparent">
              par correspondance
            </span>
          </h1>
          <p ref={sous} className="max-w-xl text-base leading-relaxed text-[#B0B0B0] sm:text-lg">
            Un parcours premium du diagnostic à la remise en route : suivi temps réel, photos d&apos;atelier,
            devis validables en ligne et retour sécurisé du calculateur.
          </p>
          <div ref={badges} className="flex flex-wrap gap-2">
            {["RGPD", "Multilingue", "Paiement sécurisé", "Photos haute définition"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-[#B0B0B0] backdrop-blur-md"
              >
                {b}
              </span>
            ))}
          </div>
          <div ref={cta} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-gradient-to-r from-[#C62828] to-[#8B0000] px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-[#C62828]/35"
            >
              Découvrir le catalogue
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => document.getElementById("parcours")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-medium text-white backdrop-blur-md"
            >
              Voir le parcours complet
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#C62828]/25 via-transparent to-[#0D47A1]/40 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/60 backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B0B0B0]">Suivi colis</p>
                <p className="text-lg font-semibold text-white">Réparation #MP-2048</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                En atelier
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {[
                { etape: "Réception & photos", statut: "Terminé" },
                { etape: "Diagnostic électronique", statut: "En cours" },
                { etape: "Devis client", statut: "À venir" },
                { etape: "Réparation & tests", statut: "À venir" },
              ].map((row, i) => (
                <div key={row.etape} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-xs text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#B0B0B0]">{row.etape}</span>
                  </div>
                  <span
                    className={`text-xs ${
                      row.statut === "Terminé"
                        ? "text-emerald-300"
                        : row.statut === "En cours"
                          ? "text-amber-300"
                          : "text-white/40"
                    }`}
                  >
                    {row.statut}
                  </span>
                </div>
              ))}
            </div>
            <motion.div
              className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#C62828] to-[#0D47A1]"
                initial={{ width: "0%" }}
                whileInView={{ width: "45%" }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                viewport={{ once: true }}
              />
            </motion.div>
            <p className="mt-3 text-[11px] text-[#B0B0B0]">
              Données fictives — démo visuelle sans synchronisation serveur.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
