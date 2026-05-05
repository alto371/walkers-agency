"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight, Star } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { packs } from "@/lib/data";
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/data";

export default function PricingPreview() {
  const whatsappUrl = (packName: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Bonjour Walker's Agency, je suis intéressé(e) par le ${packName}.`
    )}`;

  return (
    <section className="section-padding bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            label="Nos tarifs"
            title="Des offres pour "
            highlight="chaque ambition"
            subtitle="Choisissez le pack adapté à vos besoins et commencez à croître dès aujourd'hui."
            light
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packs.map((pack, i) => (
            <motion.div
              key={pack.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 flex flex-col ${
                pack.highlight
                  ? "bg-gradient-to-br from-[#C9A84C] to-[#A07830] text-white scale-105 shadow-2xl shadow-[#C9A84C]/20"
                  : "bg-[#2D2D2D] text-gray-300 border border-white/10"
              }`}
            >
              {pack.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#C9A84C] text-xs font-bold font-heading px-4 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> Le plus populaire
                </div>
              )}

              <div className="mb-6">
                <p className={`text-xs font-semibold uppercase tracking-wider font-heading mb-1 ${pack.highlight ? "text-white/70" : "text-[#C9A84C]"}`}>
                  {pack.tagline}
                </p>
                <h3 className={`font-heading font-bold text-xl mb-3 ${pack.highlight ? "text-white" : "text-white"}`}>
                  {pack.name}
                </h3>
                <div className="flex items-end gap-1">
                  <span className={`font-heading font-bold text-4xl ${pack.highlight ? "text-white" : "text-[#C9A84C]"}`}>
                    {pack.price}
                  </span>
                  <span className={`text-sm mb-1 ${pack.highlight ? "text-white/70" : "text-gray-500"}`}>
                    {pack.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pack.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className={`shrink-0 mt-0.5 ${pack.highlight ? "text-white" : "text-[#C9A84C]"}`}
                    />
                    <span className={pack.highlight ? "text-white/90" : "text-gray-400"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappUrl(pack.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center py-3 rounded-xl font-heading font-semibold text-sm transition-all duration-300 ${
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link
            href="/offres"
            className="text-[#C9A84C] hover:text-[#E2C97E] text-sm font-medium inline-flex items-center gap-2 group"
          >
            Voir tous les packs & tarifs détaillés
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
