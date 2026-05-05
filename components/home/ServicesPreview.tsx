"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Share2, Palette, TrendingUp, Bot, Search, Globe, Video, Award } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Share2: <Share2 size={28} />,
  Palette: <Palette size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  Bot: <Bot size={28} />,
  Search: <Search size={28} />,
  Globe: <Globe size={28} />,
  Video: <Video size={28} />,
  Award: <Award size={28} />,
};

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            label="Ce que nous faisons"
            title="Nos "
            highlight="Services"
            subtitle="Des solutions digitales complètes adaptées aux entreprises camerounaises qui veulent croître rapidement."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group block bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-[#C9A84C]/30 h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C9A84C]/10 to-[#C9A84C]/5 flex items-center justify-center text-[#C9A84C] mb-4 group-hover:from-[#C9A84C] group-hover:to-[#A07830] group-hover:text-white transition-all duration-300">
                  {iconMap[service.icon] || <Globe size={28} />}
                </div>
                <h3 className="font-heading font-700 text-[#1A1A1A] text-lg mb-2 group-hover:text-[#C9A84C] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A84C] text-sm font-semibold font-heading">
                    {service.price}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-gray-400 group-hover:text-[#C9A84C] group-hover:translate-x-1 transition-all"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link href="/services" className="btn-gold px-8 py-3.5 text-sm inline-flex items-center gap-2 group">
            Tous nos services
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
