"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Share2, Palette, TrendingUp, Bot, Search, Globe, ArrowRight, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { services } from "@/lib/data";
import { WHATSAPP_NUMBER } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Share2: <Share2 size={32} />,
  Palette: <Palette size={32} />,
  TrendingUp: <TrendingUp size={32} />,
  Bot: <Bot size={32} />,
  Search: <Search size={32} />,
  Globe: <Globe size={32} />,
};

const process = [
  { step: "01", title: "Audit", desc: "Analyse complète de votre situation actuelle et de vos objectifs." },
  { step: "02", title: "Stratégie", desc: "Élaboration d'un plan d'action personnalisé et mesurable." },
  { step: "03", title: "Exécution", desc: "Mise en œuvre avec rigueur et créativité de la stratégie définie." },
  { step: "04", title: "Rapport", desc: "Suivi des performances et optimisation continue des résultats." },
];

const faq = [
  { q: "Quel est le délai de démarrage d'une mission ?", a: "Une fois le contrat signé, nous démarrons sous 48 à 72 heures ouvrées." },
  { q: "Peut-on commencer avec un petit budget ?", a: "Oui, notre Pack Starter à 30 000 FCFA/mois est conçu pour les petits budgets." },
  { q: "Proposez-vous des contrats sans engagement ?", a: "Oui, nos packs sont mensuels. Vous pouvez évoluer ou résilier à tout moment." },
  { q: "Comment mesurez-vous les résultats ?", a: "Rapport mensuel avec KPIs précis : portée, engagement, leads générés, conversions." },
  { q: "Travaillez-vous avec les entreprises hors de Yaoundé ?", a: "Oui, nous accompagnons des clients à Yaoundé, Douala et dans tout le Cameroun (100% digital)." },
  { q: "Combien de temps pour voir des résultats ?", a: "Les premiers résultats apparaissent généralement dès le 1er mois. Les meilleurs résultats se confirment à 3 mois." },
];

export default function ServicesHubPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Walker's Agency, je souhaite demander un devis gratuit.")}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-3xl"
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Ce que nous offrons
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Des services digitaux <span className="gradient-text">sur mesure</span>
            </h1>
            <div className="gold-line mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              De la stratégie réseaux sociaux à la création de sites web, en passant par la publicité digitale
              et l&apos;automatisation, Walker&apos;s Agency couvre tous vos besoins digitaux.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group block bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[#C9A84C]/30 h-full"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-5 group-hover:bg-[#C9A84C] group-hover:text-white transition-all duration-300">
                    {iconMap[service.icon] || <Globe size={32} />}
                  </div>
                  <h2 className="font-heading font-bold text-[#1A1A1A] text-xl mb-2 group-hover:text-[#C9A84C] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description.slice(0, 120)}...</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.includes.slice(0, 3).map((inc) => (
                      <span key={inc} className="flex items-center gap-1 text-xs text-gray-500">
                        <CheckCircle size={11} className="text-[#C9A84C]" /> {inc.slice(0, 35)}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-[#C9A84C] font-semibold font-heading text-sm">{service.price}</span>
                    <span className="flex items-center gap-1 text-[#C9A84C] text-sm font-medium">
                      Détails <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Comment nous travaillons" title="Notre " highlight="Processus" light />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-[#2D2D2D] rounded-2xl p-6 border border-white/5"
              >
                <div className="text-5xl font-heading font-bold text-[#C9A84C]/20 mb-3">{p.step}</div>
                <h3 className="font-heading font-bold text-white text-lg mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 z-10">
                    <ArrowRight size={16} className="text-[#C9A84C]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Questions fréquentes" title="FAQ " highlight="Services" />
          </div>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group bg-[#F5F5F5] rounded-xl border border-transparent open:border-[#C9A84C]/30 transition-all"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-heading font-600 text-[#1A1A1A] text-sm list-none">
                  {item.q}
                  <span className="text-[#C9A84C] text-xl font-bold group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl text-[#1A1A1A] mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-gray-600 mb-8">Devis gratuit sous 24h. Aucun engagement.</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-8 py-4 text-base inline-flex items-center gap-2 group"
          >
            Demander un devis gratuit
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>
    </>
  );
}
