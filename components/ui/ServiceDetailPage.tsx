"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { services } from "@/lib/data";
import { WHATSAPP_NUMBER } from "@/lib/data";

interface ServiceDetailProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailProps) {
  const service = services.find((s) => s.slug === slug);
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  if (!service) return null;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Bonjour Walker's Agency, je suis intéressé(e) par votre service : ${service.title}. Pouvez-vous me donner plus d'informations ?`
  )}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <div className="mt-8 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
                Nos Services
              </span>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
                {service.title}
              </h1>
              <div className="gold-line mb-6" />
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{service.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-3.5 text-sm inline-flex items-center gap-2 group">
                  Demander un devis
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <Link href="/offres" className="btn-outline-gold px-6 py-3.5 text-sm inline-flex items-center gap-2">
                  Voir nos packs
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className={`bg-gradient-to-br ${service.color} rounded-3xl p-10 flex items-center justify-center min-h-[280px]`}>
                <div className="text-white text-8xl font-heading font-bold opacity-30 select-none">
                  {service.title[0]}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Includes */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionTitle
                label="Ce que vous obtenez"
                title="Ce qui est "
                highlight="inclus"
                centered={false}
              />
              <ul className="space-y-4 mt-8">
                {service.includes.map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle size={20} className="text-[#C9A84C] shrink-0 mt-0.5" />
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Price card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#1A1A1A] rounded-2xl p-8 sticky top-24"
            >
              <p className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase font-heading mb-2">Tarif</p>
              <div className="font-heading font-bold text-4xl text-white mb-1">{service.price}</div>
              <p className="text-gray-400 text-sm mb-6">Devis personnalisé selon votre projet</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-4 text-base inline-flex items-center justify-center gap-2 group mb-4"
              >
                Commencer maintenant
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-gray-500 text-xs text-center">Devis gratuit · Réponse sous 24h · Sans engagement</p>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <CheckCircle size={14} className="text-[#C9A84C]" /> Prise en charge rapide
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <CheckCircle size={14} className="text-[#C9A84C]" /> Interlocuteur dédié
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <CheckCircle size={14} className="text-[#C9A84C]" /> Rapport de performance mensuel
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Aller plus loin" title="Services " highlight="Complémentaires" />
          <div className="grid sm:grid-cols-3 gap-6 mt-10">
            {related.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="group block bg-[#F5F5F5] rounded-xl p-5 hover:bg-[#1A1A1A] transition-all duration-300 border border-transparent hover:border-[#C9A84C]/30 h-full"
                >
                  <h3 className="font-heading font-700 text-[#1A1A1A] group-hover:text-white text-base mb-1 transition-colors">{s.title}</h3>
                  <p className="text-gray-500 group-hover:text-gray-400 text-sm mb-3 transition-colors">{s.shortDesc}</p>
                  <span className="text-[#C9A84C] text-sm font-semibold">{s.price}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
