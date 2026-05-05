"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { portfolioItems } from "@/lib/data";

export default function PortfolioPreview() {
  return (
    <section className="section-padding bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            label="Nos réalisations"
            title="Notre "
            highlight="Portfolio"
            subtitle="Découvrez quelques-uns des projets que nous avons réalisés pour nos clients."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Colored top section */}
              <div className={`h-40 bg-gradient-to-br ${item.color} relative flex items-center justify-center`}>
                <div className="text-white text-4xl font-heading font-bold opacity-20 select-none">
                  {item.category[0]}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ArrowUpRight size={32} className="text-white" />
                </div>
                {/* Category badge */}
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link href="/portfolio" className="btn-outline-gold px-8 py-3.5 text-sm inline-flex items-center gap-2 group">
            Voir tout le portfolio
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
