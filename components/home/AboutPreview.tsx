"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function AboutPreview() {
  const highlights = [
    "Équipe jeune, créative et passionnée par le digital",
    "Experts du marché camerounais et africain",
    "Solutions adaptées à tous les budgets",
    "Accompagnement personnalisé et réactif",
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2D2D2D] rounded-3xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-[#C9A84C] to-[#A07830] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-heading font-bold text-4xl shadow-xl">
                  W
                </div>
                <h3 className="text-white font-heading font-bold text-xl">Walker&apos;s Agency</h3>
                <p className="text-[#C9A84C] text-sm font-medium tracking-wider">Digital Marketing Agency</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Fondée", value: "2022" },
                  { label: "Yaoundé", value: "📍 CM" },
                  { label: "Clients", value: "120+" },
                  { label: "Projets", value: "350+" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-[#C9A84C] font-heading font-bold text-xl">{item.value}</div>
                    <div className="text-gray-400 text-xs mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-[#C9A84C] rounded-2xl px-5 py-3 shadow-xl">
              <div className="text-white font-heading font-bold text-2xl">98%</div>
              <div className="text-white/80 text-xs">Satisfaction</div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Qui sommes-nous
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1A1A] leading-tight mb-4">
              Votre partenaire digital de{" "}
              <span className="gradient-text">confiance</span>
            </h2>
            <div className="gold-line mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Walker&apos;s Agency est une agence de communication et marketing digital basée à Yaoundé, Cameroun.
              Fondée par une équipe jeune et dynamique, nous accompagnons les entreprises camerounaises
              souhaitant développer leur visibilité et attirer plus de clients grâce aux outils numériques.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Notre slogan — <span className="text-[#C9A84C] font-semibold italic">&quot;Your Digital Growth, Our Priority&quot;</span> —
              traduit notre engagement quotidien : chaque action que nous menons est orientée vers un seul
              objectif, votre croissance.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-[#C9A84C] mt-0.5 shrink-0" />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/agence"
              className="btn-gold px-7 py-3.5 text-sm inline-flex items-center gap-2 group"
            >
              Découvrir l&apos;agence
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
