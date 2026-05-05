"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Star, ArrowRight, Shield, Clock, Users } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { packs, services } from "@/lib/data";
import { WHATSAPP_NUMBER } from "@/lib/data";

const faqTarifs = [
  { q: "Comment se déroule le paiement ?", a: "Paiement mensuel via Mobile Money (Orange Money, MTN MoMo), virement bancaire ou espèces." },
  { q: "Y a-t-il un engagement minimum ?", a: "Nos packs sont sans engagement. Vous pouvez arrêter ou changer de formule à tout moment." },
  { q: "Peut-on combiner plusieurs services ?", a: "Oui, nos packs peuvent être combinés. Contactez-nous pour une offre sur-mesure." },
  { q: "Les publicités (budget ads) sont-elles incluses ?", a: "Le budget publicitaire (Meta Ads) est à part. Nous gérons les campagnes, vous payez les ads directement à Facebook." },
  { q: "Y a-t-il une garantie de résultats ?", a: "Nous garantissons un travail de qualité et une transparence totale. Les résultats dépendent aussi du marché." },
];

export default function OffresPage() {
  const [isMonthly, setIsMonthly] = useState(true);

  const whatsappUrl = (packName: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Bonjour Walker's Agency, je suis intéressé(e) par le ${packName}. Pouvez-vous me contacter ?`
    )}`;

  const customUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Bonjour Walker's Agency, je souhaite un pack sur-mesure. Pouvez-vous me contacter pour en discuter ?"
  )}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Offres & Tarifs" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Nos Tarifs
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Des offres pour <span className="gradient-text">chaque ambition</span>
            </h1>
            <div className="gold-line mx-auto mb-6" />
            <p className="text-gray-300 text-lg">
              Transparence totale. Choisissez l&apos;offre qui correspond à votre budget et vos objectifs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Toggle */}
      <section className="bg-[#1A1A1A] pb-6">
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${isMonthly ? "text-white" : "text-gray-500"}`}>Mensuel</span>
          <button
            onClick={() => setIsMonthly(!isMonthly)}
            className={`relative w-12 h-6 rounded-full transition-all ${isMonthly ? "bg-[#C9A84C]" : "bg-gray-600"}`}
          >
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isMonthly ? "left-1" : "left-7"}`} />
          </button>
          <span className={`text-sm font-medium ${!isMonthly ? "text-white" : "text-gray-500"}`}>Ponctuel</span>
        </div>
      </section>

      {/* Packs */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {packs.map((pack, i) => (
              <motion.div
                key={pack.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl p-7 flex flex-col ${
                  pack.highlight
                    ? "bg-gradient-to-br from-[#C9A84C] to-[#A07830] shadow-2xl shadow-[#C9A84C]/20 scale-105"
                    : "bg-white border border-gray-200 shadow-sm"
                }`}
              >
                {pack.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-[#C9A84C] text-xs font-bold font-heading px-5 py-1.5 rounded-full flex items-center gap-1.5">
                    <Star size={12} fill="currentColor" /> Le plus populaire
                  </div>
                )}
                <div className="mb-6">
                  <p className={`text-xs font-semibold uppercase tracking-wider font-heading mb-2 ${pack.highlight ? "text-white/70" : "text-[#C9A84C]"}`}>
                    {pack.tagline}
                  </p>
                  <h2 className={`font-heading font-bold text-2xl mb-3 ${pack.highlight ? "text-white" : "text-[#1A1A1A]"}`}>
                    {pack.name}
                  </h2>
                  <div className="flex items-end gap-1">
                    <span className={`font-heading font-bold text-4xl ${pack.highlight ? "text-white" : "text-[#C9A84C]"}`}>
                      {pack.price}
                    </span>
                    <span className={`text-sm mb-1.5 ${pack.highlight ? "text-white/70" : "text-gray-500"}`}>/mois</span>
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1">
                  {pack.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check size={16} className={`shrink-0 mt-0.5 ${pack.highlight ? "text-white" : "text-[#C9A84C]"}`} />
                      <span className={pack.highlight ? "text-white/90" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl(pack.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-center py-3.5 rounded-xl font-heading font-bold text-sm transition-all ${
                    pack.highlight
                      ? "bg-white text-[#C9A84C] hover:bg-white/90"
                      : "btn-gold"
                  }`}
                >
                  {pack.cta}
                </a>
              </motion.div>
            ))}
          </div>

          {/* Custom pack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1A1A1A] rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-6"
          >
            <div>
              <div className="text-[#C9A84C] text-xs font-semibold uppercase tracking-wider font-heading mb-2">Sur mesure</div>
              <h3 className="font-heading font-bold text-white text-2xl mb-2">Pack Sur-Mesure Elite</h3>
              <p className="text-gray-400 text-sm max-w-xl">
                4+ plateformes, 40 publications/mois, automatisation complète, 4 campagnes/mois, stratégie 360°.
                Idéal pour les entreprises avec des besoins importants.
              </p>
            </div>
            <div className="text-center shrink-0">
              <div className="text-[#C9A84C] font-heading font-bold text-3xl mb-1">Dès 250 000 FCFA</div>
              <p className="text-gray-500 text-xs mb-4">/mois</p>
              <a href={customUrl} target="_blank" rel="noopener noreferrer" className="btn-gold px-8 py-3 text-sm inline-flex items-center gap-2 whitespace-nowrap">
                Demander un devis <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* À la carte */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Services indépendants" title="Services " highlight="À la Carte" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1A1A1A] text-white">
                  <th className="text-left px-6 py-4 font-heading font-600 rounded-tl-xl">Service</th>
                  <th className="text-left px-6 py-4 font-heading font-600">Description</th>
                  <th className="text-right px-6 py-4 font-heading font-600 rounded-tr-xl">Tarif</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s, i) => (
                  <tr key={s.slug} className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-[#F5F5F5]" : "bg-white"}`}>
                    <td className="px-6 py-4 font-heading font-600 text-[#1A1A1A]">{s.title}</td>
                    <td className="px-6 py-4 text-gray-500">{s.shortDesc}</td>
                    <td className="px-6 py-4 text-right font-semibold text-[#C9A84C] font-heading">{s.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Satisfaction garantie", desc: "30 jours pour évaluer nos services. Si vous n'êtes pas satisfait, on trouve une solution ensemble." },
              { icon: Clock, title: "Réactivité 24/7", desc: "Notre équipe est disponible 7j/7 pour répondre à vos questions urgentes via WhatsApp." },
              { icon: Users, title: "Interlocuteur dédié", desc: "Un responsable de compte attitré vous accompagne tout au long de notre collaboration." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <div className="w-14 h-14 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center text-[#C9A84C] mx-auto mb-4">
                  <item.icon size={28} />
                </div>
                <h3 className="font-heading font-700 text-[#1A1A1A] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Questions fréquentes" title="FAQ " highlight="Tarifs & Conditions" />
          </div>
          <div className="space-y-4">
            {faqTarifs.map((item, i) => (
              <details
                key={i}
                className="group bg-[#F5F5F5] rounded-xl border border-transparent open:border-[#C9A84C]/30 transition-all"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-heading font-600 text-[#1A1A1A] text-sm list-none">
                  {item.q}
                  <span className="text-[#C9A84C] text-xl font-bold group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
