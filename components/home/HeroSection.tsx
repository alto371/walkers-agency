"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/data";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section className="relative min-h-screen flex items-center bg-[#1A1A1A] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #C9A84C 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      {/* Gradient blobs */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#C9A84C]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 bg-[#C9A84C] rounded-full animate-pulse" />
              <span className="text-[#C9A84C] text-xs font-semibold tracking-wider uppercase font-heading">
                Agence Marketing Digital — Yaoundé
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
            >
              Transformez votre{" "}
              <span className="gradient-text">visibilité digitale</span>
              {" "}en clients réels
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Walker&apos;s Agency accompagne les entreprises camerounaises ambitieuses vers
              une présence digitale de référence — réseaux sociaux, publicité, sites web et automatisation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/services"
                className="btn-gold px-8 py-4 text-base font-semibold inline-flex items-center justify-center gap-2 group"
              >
                Voir nos services
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold px-8 py-4 text-base font-semibold inline-flex items-center justify-center gap-2"
              >
                <Play size={16} fill="currentColor" />
                Devis gratuit
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-4 mt-10 pt-8 border-t border-white/10"
            >
              <div className="flex -space-x-3">
                {["ME", "JM", "SN", "PO"].map((initials) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#A07830] border-2 border-[#1A1A1A] flex items-center justify-center text-white text-xs font-bold font-heading"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-[#C9A84C] text-sm">★★★★★</div>
                <p className="text-gray-400 text-xs mt-0.5">
                  <span className="text-white font-semibold">120+ clients</span> nous font confiance
                </p>
              </div>
            </motion.div>
          </div>

          {/* Stats grid (right side) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:grid grid-cols-2 gap-5"
          >
            {[
              { value: "120+", label: "Clients accompagnés", icon: "👥" },
              { value: "350+", label: "Projets réalisés", icon: "🚀" },
              { value: "98%", label: "Satisfaction client", icon: "⭐" },
              { value: "3+", label: "Ans d'expérience", icon: "🏆" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-[#2D2D2D] border border-white/10 rounded-2xl p-6 hover:border-[#C9A84C]/40 transition-all duration-300 group"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-heading font-bold text-3xl text-[#C9A84C] mb-1">
                  {item.value}
                </div>
                <div className="text-gray-400 text-sm">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-500 text-xs tracking-widest uppercase">Découvrir</span>
        <div className="w-5 h-8 border-2 border-gray-600 rounded-full flex items-start justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-[#C9A84C] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
