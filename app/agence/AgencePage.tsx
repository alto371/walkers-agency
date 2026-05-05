"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Target, Eye, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { stats } from "@/lib/data";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const team = [
  { name: "Équipe Walker's Agency", role: "Fondateurs & Directeurs", initials: "WA", color: "from-[#C9A84C] to-[#A07830]" },
  { name: "Département Créatif", role: "Designers & Créateurs de contenu", initials: "DC", color: "from-purple-500 to-pink-600" },
  { name: "Département Digital", role: "Community Managers & Ads Experts", initials: "DD", color: "from-blue-500 to-indigo-600" },
  { name: "Département Tech", role: "Développeurs & Automatisation", initials: "DT", color: "from-teal-500 to-green-600" },
];

const values = [
  { icon: "🎯", title: "Résultats", desc: "Nous ne vendons pas des posts, nous vendons des clients. Chaque action est mesurée." },
  { icon: "💡", title: "Innovation", desc: "Nous intégrons l'IA, l'automatisation et les dernières tendances digitales." },
  { icon: "🤝", title: "Proximité", desc: "Accompagnement personnalisé et réactif pour chaque client." },
  { icon: "⭐", title: "Excellence", desc: "Qualité professionnelle adaptée aux réalités du marché camerounais." },
  { icon: "🔒", title: "Confiance", desc: "Confidentialité totale des données et transparence absolue." },
];

const milestones = [
  { year: "2022", title: "Fondation", desc: "Création de Walker's Agency à Yaoundé par une équipe passionnée." },
  { year: "2023", title: "Croissance", desc: "50+ clients accompagnés, lancement du service Automatisation WhatsApp." },
  { year: "2024", title: "Expansion", desc: "100+ projets réalisés, ouverture aux entreprises de Douala et de la région." },
  { year: "2025", title: "Leadership", desc: "120+ clients, lancement du département Développement Web & Applications." },
];

export default function AgencePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "À propos de l'agence" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-3xl"
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Qui sommes-nous
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              L&apos;agence derrière votre{" "}
              <span className="gradient-text">croissance digitale</span>
            </h1>
            <div className="gold-line mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              Walker&apos;s Agency est une agence de communication et marketing digital basée à Yaoundé, Cameroun.
              Fondée par une équipe jeune, dynamique et créative, nous accompagnons les entreprises,
              commerces et entrepreneurs camerounais vers une présence digitale d&apos;excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-[#C9A84C] to-[#A07830] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-heading font-bold text-4xl text-white mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Notre raison d'être" title="Mission & " highlight="Vision" />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#1A1A1A] rounded-2xl p-8"
            >
              <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center mb-4">
                <Target size={24} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-3">Notre Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                Aider les entreprises camerounaises à se développer grâce au digital en combinant
                créativité, stratégie et innovation technologique pour proposer des solutions modernes,
                adaptées aux réalités du marché actuel.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#1A1A1A] rounded-2xl p-8"
            >
              <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center mb-4">
                <Eye size={24} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-3">Notre Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                Devenir l&apos;agence digitale de référence en Afrique Centrale, reconnue pour son approche
                orientée résultats, son innovation constante et son impact mesurable sur la croissance
                de ses clients.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Ce qui nous guide" title="Nos " highlight="Valeurs Fondamentales" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-transparent hover:border-[#C9A84C]/20"
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-heading font-700 text-[#1A1A1A] text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Notre parcours" title="Notre " highlight="Histoire" light />
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#C9A84C]/20" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-6 pl-0"
                >
                  <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-[#C9A84C] to-[#A07830] rounded-full flex items-center justify-center shrink-0">
                    <span className="font-heading font-bold text-white text-sm">{m.year}</span>
                  </div>
                  <div className="flex-1 pt-3">
                    <h3 className="font-heading font-bold text-white text-lg mb-1">{m.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle label="Les personnes derrière l'agence" title="Notre " highlight="Équipe" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-4 text-white font-heading font-bold text-2xl shadow-lg group-hover:scale-105 transition-transform`}>
                  {member.initials}
                </div>
                <h3 className="font-heading font-700 text-[#1A1A1A] mb-1">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-[#C9A84C] to-[#A07830]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
            Prêt à rejoindre nos 120+ clients satisfaits ?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Contactez-nous pour un audit gratuit de votre présence digitale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-[#C9A84C] px-8 py-4 rounded-xl font-heading font-bold text-sm hover:bg-white/90 transition-all inline-flex items-center gap-2 group">
              Nous contacter
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/offres" className="border-2 border-white text-white px-8 py-4 rounded-xl font-heading font-bold text-sm hover:bg-white/10 transition-all">
              Voir les offres
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
