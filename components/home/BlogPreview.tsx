"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { blogPosts } from "@/lib/data";

export default function BlogPreview() {
  return (
    <section className="section-padding bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionTitle
            label="Le blog"
            title="Conseils & "
            highlight="Actualités"
            subtitle="Restez informé des dernières tendances du marketing digital en Afrique."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full"
              >
                {/* Image placeholder */}
                <div className="h-44 bg-gradient-to-br from-[#1A1A1A] to-[#2D2D2D] relative flex items-center justify-center">
                  <div className="text-[#C9A84C] font-heading font-bold text-5xl opacity-20 select-none">
                    {post.category[0]}
                  </div>
                  <span className="absolute top-4 left-4 bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Tag size={10} /> {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-gray-400 text-xs mb-3">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-heading font-700 text-[#1A1A1A] text-base leading-snug mb-2 group-hover:text-[#C9A84C] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="text-[#C9A84C] text-sm font-semibold font-heading inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lire l&apos;article <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link href="/blog" className="btn-outline-gold px-8 py-3.5 text-sm inline-flex items-center gap-2 group">
            Voir tous les articles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
