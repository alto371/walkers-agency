"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Tag, ArrowRight, Rss } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import NewsletterForm from "@/components/blog/NewsletterForm";
import { blogPosts } from "@/lib/data";

const categories = ["Tous", "Réseaux Sociaux", "Site Web", "Automatisation", "Publicité", "SEO"];

const allPosts = [
  ...blogPosts,
  {
    title: "Facebook Ads en 2025 : Guide Complet pour les Entreprises Camerounaises",
    excerpt: "Maîtrisez la publicité Facebook et Instagram pour cibler précisément vos clients locaux et maximiser votre retour sur investissement au Cameroun.",
    category: "Publicité",
    date: "20 Février 2025",
    readTime: "8 min",
    slug: "facebook-ads-guide-entreprises-camerounaises",
  },
  {
    title: "SEO Local au Cameroun : Comment Apparaître en Premier sur Google",
    excerpt: "Stratégies SEO spécifiques pour les entreprises camerounaises : Google My Business, mots-clés locaux et optimisation technique pour le marché africain.",
    category: "SEO",
    date: "5 Février 2025",
    readTime: "9 min",
    slug: "seo-local-cameroun-google",
  },
  {
    title: "TikTok pour les Commerces : La Nouvelle Opportunité Digitale en Afrique",
    excerpt: "TikTok explose en Afrique. Découvrez comment les commerces camerounais peuvent tirer parti de cette plateforme pour toucher une audience massive.",
    category: "Réseaux Sociaux",
    date: "18 Janvier 2025",
    readTime: "5 min",
    slug: "tiktok-commerces-afrique-cameroun",
  },
];

export default function BlogPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              <Rss size={14} /> Le Blog Walker&apos;s Agency
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Conseils & <span className="gradient-text">Stratégies Digitales</span>
            </h1>
            <div className="gold-line mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              Restez informé des dernières tendances du marketing digital en Afrique. Conseils pratiques,
              études de cas et stratégies pour développer votre business au Cameroun.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button key={cat} className="filter-btn text-sm">
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <Link
              href={`/blog/${allPosts[0].slug}`}
              className="group grid md:grid-cols-2 gap-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-60 md:h-auto bg-gradient-to-br from-[#1A1A1A] to-[#2D2D2D] relative flex items-center justify-center">
                <div className="text-[#C9A84C] font-heading font-bold text-7xl opacity-20">{allPosts[0].category[0]}</div>
                <span className="absolute top-4 left-4 bg-[#C9A84C] text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <Tag size={10} /> {allPosts[0].category}
                </span>
                <span className="absolute top-4 right-4 bg-white/10 text-white text-xs px-3 py-1 rounded-full">À la une</span>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-gray-400 text-xs mb-3">
                  <span>{allPosts[0].date}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {allPosts[0].readTime}</span>
                </div>
                <h2 className="font-heading font-bold text-[#1A1A1A] text-2xl leading-snug mb-3 group-hover:text-[#C9A84C] transition-colors">
                  {allPosts[0].title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-5">{allPosts[0].excerpt}</p>
                <span className="text-[#C9A84C] font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Lire l&apos;article <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </motion.article>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPosts.slice(1).map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <div className="h-44 bg-gradient-to-br from-[#1A1A1A] to-[#2D2D2D] relative flex items-center justify-center">
                    <div className="text-[#C9A84C] font-heading font-bold text-5xl opacity-20">{post.category[0]}</div>
                    <span className="absolute top-4 left-4 bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-gray-400 text-xs mb-3">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                    </div>
                    <h3 className="font-heading font-700 text-[#1A1A1A] text-base leading-snug mb-2 group-hover:text-[#C9A84C] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                    <span className="text-[#C9A84C] text-sm font-semibold inline-flex items-center gap-1">
                      Lire <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  );
}
