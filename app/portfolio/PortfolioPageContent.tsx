"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ExternalLink } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { portfolioItems } from "@/lib/data";
import { WHATSAPP_NUMBER } from "@/lib/data";

const categories = ["Tous", "Réseaux Sociaux", "Sites Web", "Visuels", "Publicité"];

const caseStudies = [
  {
    title: "Campagne 360° pour un Restaurant",
    client: "La Terrasse Yaoundé",
    challenge: "Faible visibilité en ligne, aucune présence sur les réseaux sociaux, perte de clients face à la concurrence.",
    solution: "Création de pages Facebook/Instagram professionnelles, campagnes Facebook Ads ciblées, création de visuels menus hebdomadaires, réponse aux avis clients.",
    results: ["3x ROI en 30 jours", "+1 500 abonnés Facebook en 45 jours", "20+ réservations/semaine via messages directs"],
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "Site Web + Automatisation WhatsApp",
    client: "Institut de Beauté Royale",
    challenge: "Clients perdus car aucun suivi automatisé. Impossible de répondre à tous les messages 24h/24.",
    solution: "Création site vitrine responsive, mise en place chatbot WhatsApp Business avec FAQ automatique et prise de RDV.",
    results: ["50 leads qualifiés/semaine automatiques", "+300 visites/mois sur le site", "80% de réduction du temps de réponse"],
    color: "from-pink-500 to-rose-600",
  },
  {
    title: "Identité Visuelle Complète",
    client: "Startup TechCam Solutions",
    challenge: "Nouvelle startup sans identité de marque. Besoin d'une image professionnelle pour attirer des investisseurs.",
    solution: "Création logo, charte graphique complète, templates réseaux sociaux, carte de visite et papeterie digitale.",
    results: ["Identité cohérente sur tous les supports", "Pitch deck professionnel", "Levée de fonds facilitée"],
    color: "from-purple-500 to-violet-600",
  },
];

export default function PortfolioPageContent() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedCase, setSelectedCase] = useState<typeof caseStudies[0] | null>(null);

  const filtered = activeFilter === "Tous"
    ? portfolioItems
    : portfolioItems.filter((p) => p.category === activeFilter);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Walker's Agency, j'ai vu votre portfolio et je souhaite discuter d'un projet similaire.")}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Portfolio" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-3xl"
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Nos Réalisations
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Des projets qui <span className="gradient-text">parlent d&apos;eux-mêmes</span>
            </h1>
            <div className="gold-line mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              Chaque projet est une histoire de transformation digitale. Découvrez comment
              nous aidons les entreprises camerounaises à atteindre leurs objectifs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className={`h-48 bg-gradient-to-br ${item.color} relative flex items-center justify-center`}>
                    <div className="text-white font-heading font-bold text-5xl opacity-20 select-none">
                      {item.title[0]}
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                      <ExternalLink size={24} className="text-white" />
                      <span className="text-white text-sm font-medium">Voir le projet</span>
                    </div>
                    <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-700 text-[#1A1A1A] text-base mb-1 group-hover:text-[#C9A84C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-xs mb-3">Client : {item.client}</p>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#25D366] rounded-full" />
                      <span className="text-[#25D366] text-xs font-semibold">{item.result}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="En profondeur" title="Études de " highlight="Cas" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#F5F5F5] rounded-2xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => setSelectedCase(study)}
              >
                <div className={`h-32 bg-gradient-to-br ${study.color}` }/>
                <div className="p-6">
                  <p className="text-[#C9A84C] text-xs font-semibold font-heading mb-2">Étude de cas</p>
                  <h3 className="font-heading font-bold text-[#1A1A1A] text-lg mb-1 group-hover:text-[#C9A84C] transition-colors">{study.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">Client : {study.client}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.results.map((r) => (
                      <span key={r} className="text-xs bg-[#C9A84C]/10 text-[#C9A84C] px-2 py-1 rounded-full font-medium">{r}</span>
                    ))}
                  </div>
                  <button className="text-[#C9A84C] text-sm font-semibold font-heading flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lire le cas <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className={`h-40 bg-gradient-to-br ${selectedCase.color} rounded-t-2xl`} />
              <div className="p-8">
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white"
                >
                  <X size={16} />
                </button>
                <p className="text-[#C9A84C] text-xs font-semibold font-heading mb-1">Étude de cas</p>
                <h2 className="font-heading font-bold text-2xl text-[#1A1A1A] mb-1">{selectedCase.title}</h2>
                <p className="text-gray-500 text-sm mb-6">Client : {selectedCase.client}</p>

                <div className="space-y-5">
                  <div>
                    <h4 className="font-heading font-700 text-[#1A1A1A] mb-2">Le Problème</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{selectedCase.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-heading font-700 text-[#1A1A1A] mb-2">Notre Solution</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{selectedCase.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-heading font-700 text-[#1A1A1A] mb-3">Résultats</h4>
                    <ul className="space-y-2">
                      {selectedCase.results.map((r) => (
                        <li key={r} className="flex items-center gap-2 text-sm">
                          <span className="w-2 h-2 bg-[#25D366] rounded-full shrink-0" />
                          <span className="text-gray-700 font-medium">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 py-3 w-full text-center inline-block text-sm">
                  Projet similaire ? Discutons-en
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl text-white mb-4">
            Votre projet sera le prochain à <span className="gradient-text">briller</span>
          </h2>
          <p className="text-gray-400 mb-8">Discutons de votre projet et de comment nous pouvons vous aider.</p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold px-8 py-4 text-base inline-flex items-center gap-2">
            Lancer mon projet <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
