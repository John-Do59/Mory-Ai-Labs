"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const miratOudViews = [
  {
    id: "home",
    label: "Accueil",
    src: "/images/mirat-oud/home.webp",
    alt: "Mir'at Oud — Interface Dark Mode Liquid Glass et Duel Olfactif Instantané",
  },
  {
    id: "dupes",
    label: "Dupes IA",
    src: "/images/mirat-oud/dupes.webp",
    alt: "Mir'at Oud — Champion Oriental Prédit N°1 avec score de ressemblance 97%",
  },
  {
    id: "shap",
    label: "SHAP",
    src: "/images/mirat-oud/shap.webp",
    alt: "Mir'at Oud — Prédiction de tenue, sillage, saisonnalité et explicabilité TreeSHAP",
  },
  {
    id: "explorer",
    label: "140k Parfums",
    src: "/images/mirat-oud/explorer.webp",
    alt: "Mir'at Oud — Encyclopédie olfactive de 140 237 fragrances avec filtres intelligents",
  },
];

export default function ProjectsSection() {
  const [activeMiratView, setActiveMiratView] = useState(0);
  const currentMiratSlide = miratOudViews[activeMiratView];

  return (
    <section id="solutions" className="py-32 px-6 relative bg-[var(--bg-primary)] overflow-hidden transition-colors duration-500">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[var(--accent-glow)] rounded-full blur-[180px] pointer-events-none -z-10 transition-all duration-700" />
      <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-[var(--accent-secondary)]/15 rounded-full blur-[180px] pointer-events-none -z-10 transition-all duration-700" />

      <div className="max-w-screen-2xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neomorph-pill text-xs font-integral font-normal text-[var(--accent-primary)] mb-6 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            MES RÉALISATIONS
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white mb-6 font-integral">
            CE QUE J&apos;AI <br />
            <span className="title-gradient">
              CONSTRUIT.
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg font-normal transition-colors duration-500">
            Des applications IA conçues et développées de A à Z — de l&apos;architecture Machine Learning explicable aux produits métier nés de mon expérience terrain.
          </p>
        </div>

        {/* Alternating Layout Cards */}
        <div className="space-y-24">

          {/* Card 1: Mir'at Oud (Image Interactive à Gauche, Texte à Droite) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center neomorph-card p-6 sm:p-10 md:p-12 group hover:border-[#F59E0B]/50 transition-colors duration-300">
            {/* Visual Column (Left) */}
            <div className="lg:col-span-6 order-1 flex flex-col gap-4">
              <div className="relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0A0C12] border border-[#F59E0B]/40 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(245,158,11,0.18)] transition-all duration-300 group/img group-hover:border-[#F59E0B]/70 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(245,158,11,0.32)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMiratSlide.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentMiratSlide.src}
                      alt={currentMiratSlide.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top select-none"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Overlay Dégradé Subtil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full neomorph-pill text-xs font-integral font-normal text-[#FBBF24] uppercase tracking-wider backdrop-blur-md border border-[#F59E0B]/40 bg-black/50">
                    Projet Actuel · IA &amp; Parfumerie
                  </span>
                </div>
              </div>

              {/* Interactive Screenshot Switcher */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                {miratOudViews.map((view, idx) => {
                  const isActive = idx === activeMiratView;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveMiratView(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-integral uppercase tracking-wider transition-all duration-200 border ${
                        isActive
                          ? "bg-[#F59E0B]/20 text-[#FBBF24] border-[#F59E0B]/70 shadow-[0_0_16px_rgba(245,158,11,0.25)]"
                          : "neomorph-pill text-[var(--text-secondary)] border-[var(--card-border)] hover:text-white hover:border-[#F59E0B]/40"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Column (Right) */}
            <div className="lg:col-span-6 order-2 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-integral font-normal text-[#FBBF24] uppercase tracking-widest">
                    PROJET PHARE · FULL-STACK ML &amp; MLOPS
                  </span>
                  <span dir="rtl" lang="ar" className="text-sm text-[#FBBF24]/90 font-serif">
                    مِرْآة العُود
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mb-4 font-integral">
                  Mir&apos;at Oud · Intelligence Olfactive &amp; Dupes IA
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-6 font-sans transition-colors duration-500">
                  Une plateforme d&apos;intelligence olfactive complète en architecture microservices (Next.js 15 Liquid Glass, FastAPI, DuckDB, Supabase &amp; Docker). Elle identifie les meilleures alternatives orientales parmi 140 237 fragrances et prédit tenue, sillage et saisonnalité grâce au Machine Learning explicable.
                </p>

                {/* Features Pill List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#FBBF24] shrink-0" />
                    <span>Moteur de dupes Two-Stage LTR (LightGBM) sur 140 237 parfums et 71 maisons orientales</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#FBBF24] shrink-0" />
                    <span>Prédicteur CatBoost + explicabilité TreeSHAP des notes qui portent la tenue et le sillage</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#FBBF24] shrink-0" />
                    <span>Architecture hybride DuckDB OLAP (&lt; 15 ms) + Supabase Auth/RLS &amp; conformité RGPD</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#FBBF24] shrink-0" />
                    <span>Industrialisation MLOps : Docker multi-stage, Prometheus/Grafana, MLflow &amp; CI/CD (69 tests)</span>
                  </div>
                </div>
              </div>

              {/* ROI & CTA Footnote */}
              <div className="pt-6 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-integral font-normal uppercase tracking-widest text-[#FBBF24] block mb-1">
                    Échelle &amp; Latence ML
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-white font-integral">
                    140 237 fragrances · Inférence en 1,13 ms
                  </span>
                </div>
                <div className="flex items-center gap-5">
                  <a
                    href="https://github.com/John-Do59/mirat-oud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-integral font-normal uppercase tracking-wider text-white hover:text-[#FBBF24] transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>GitHub</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-integral font-normal uppercase tracking-wider text-[#FBBF24] hover:text-white transition-colors group/btn"
                  >
                    <span>Étudier ce cas</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: ArboResilience (Texte à Gauche, Image à Droite) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center neomorph-card p-6 sm:p-10 md:p-12 group hover:border-[var(--accent-primary)]/40 transition-colors duration-300">
            {/* Content Column (Left on Desktop) */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-integral font-normal text-[var(--accent-primary)] uppercase tracking-widest block mb-2">
                  PRODUIT PROPRE
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mb-4 font-integral">
                  ArboResilience · Prédiction Climatique &amp; Viabilité des Arbres (2026-2100)
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-6 font-sans transition-colors duration-500">
                  Quand tu as entretenu des espaces verts pendant des années, tu sais que planter la mauvaise essence au mauvais endroit coûte cher. J&apos;ai conçu ArboResilience pour permettre aux collectivités, arboriculteurs et gestionnaires d&apos;anticiper la survie de leurs espèces et adapter leurs plantations au changement climatique.
                </p>

                {/* Features Pill List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                    <span>Sélection par adresse précise ou commune partout en France</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                    <span>Prédiction de viabilité de chaque essence d&apos;arbre de 2026 à 2100</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                    <span>Intégration des caractéristiques &amp; traits botaniques (bases TRY, GBIF)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                    <span>Modélisation croisant données météo historiques et scénarios climatiques futurs</span>
                  </div>
                </div>
              </div>

              {/* ROI & CTA Footnote */}
              <div className="pt-6 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-integral font-normal uppercase tracking-widest text-[var(--accent-secondary)] block mb-1">
                    Politiques de Plantation &amp; Budgets
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-white font-integral">
                    Sécuriser l&apos;investissement sur chaque arbre planté (500€ à 2 000€ / sujet)
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-integral font-normal uppercase tracking-wider text-[var(--accent-primary)] hover:text-white transition-colors group/btn"
                >
                  <span>Étudier ce cas</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Visual Column (Right on Desktop) */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative w-full h-[320px] sm:h-[420px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--emblem-bg)] border border-[#FFA18A]/35 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(255,161,138,0.22)] transition-all duration-300 group/img group-hover:border-[#FFA18A]/60 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(255,161,138,0.4)]">
                <Image
                  src="/images/ArboResilience.webp"
                  alt="ArboResilience — Diagnostic Arboré IA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none"
                />
                {/* Overlay Dégradé Subtil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full neomorph-pill text-xs font-integral font-normal text-[var(--accent-primary)] uppercase tracking-wider backdrop-blur-md">
                    Mon Produit · Nature &amp; Climat
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: GreenOps AI (Image à Gauche, Texte à Droite) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center neomorph-card p-6 sm:p-10 md:p-12 group hover:border-[var(--accent-secondary)]/40 transition-colors duration-300">
            {/* Visual Column (Left) */}
            <div className="lg:col-span-6 order-1">
              <div className="relative w-full h-[320px] sm:h-[420px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--emblem-bg)] border border-[#FFA18A]/35 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(255,161,138,0.22)] transition-all duration-500 group/img group-hover:border-[#FFA18A]/60 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(255,161,138,0.4)]">
                <Image
                  src="/images/greenopq-ai10.webp"
                  alt="GreenOps AI Platform Paysagiste"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none"
                />
                {/* Overlay Dégradé Subtil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full neomorph-pill text-xs font-integral font-normal text-[var(--accent-secondary)] uppercase tracking-wider backdrop-blur-md">
                    Mon Produit · Paysage &amp; Devis IA
                  </span>
                </div>
              </div>
            </div>

            {/* Content Column (Right) */}
            <div className="lg:col-span-6 order-2 flex flex-col justify-between">
              <div>
                <span className="text-xs font-integral font-normal text-[var(--accent-secondary)] uppercase tracking-widest block mb-2">
                  PRODUIT PROPRE
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white mb-4 font-integral">
                  GreenOps AI · L&apos;IA du Paysagiste
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-6 font-sans transition-colors duration-500">
                  Ancien paysagiste, je sais qu&apos;un devis précis prend des heures. GreenOps AI fait le même travail en 3 minutes — parce que le moteur est alimenté par une vraie connaissance du métier. Devis automatiques, chiffrage des végétaux et matériaux, coordination terrain.
                </p>

                {/* Features Pill List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                    <span>Génération automatisée de devis précis à partir de notes vocales ou de plans</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                    <span>Moteur RAG connecté aux catalogues fournisseurs, pépinières et grilles tarifaires</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                    <span>Planning dynamique et suivi des chantiers pour solopreneurs et équipes paysagères</span>
                  </div>
                </div>
              </div>

              {/* ROI & CTA Footnote */}
              <div className="pt-6 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-integral font-normal uppercase tracking-widest text-[var(--accent-secondary)] block mb-1">
                    ROI &amp; Avantage Compétitif
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-white font-integral">
                    Devis finalisé en moins de 3 minutes
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-integral font-normal uppercase tracking-wider text-[var(--accent-secondary)] hover:text-white transition-colors group/btn"
                >
                  <span>Étudier ce cas</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
