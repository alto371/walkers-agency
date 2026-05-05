"use client";

import { motion } from "framer-motion";
import { Target, Cpu, Users, Award, Shield } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { whyUs } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Target: <Target size={28} />,
  Cpu: <Cpu size={28} />,
  Users: <Users size={28} />,
  Award: <Award size={28} />,
  Shield: <Shield size={28} />,
};

export default function WhyUs() {
  return (
    <section className="section-padding bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            label="Pourquoi nous choisir"
            title="Ce qui nous "
            highlight="différencie"
            subtitle="Nous combinons créativité, stratégie et innovation pour offrir des résultats mesurables."
            light
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-[#2D2D2D] rounded-2xl p-6 border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300 group cursor-default ${
                i === 2 ? "lg:col-start-2" : ""
              }`}
            >
              <div className="w-14 h-14 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] mb-5 group-hover:bg-[#C9A84C] group-hover:text-white transition-all duration-300">
                {iconMap[item.icon]}
              </div>
              <h3 className="font-heading font-700 text-white text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
