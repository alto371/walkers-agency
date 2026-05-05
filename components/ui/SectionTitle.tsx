"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  label,
  title,
  highlight,
  subtitle,
  centered = true,
  light = false,
}: SectionTitleProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      {label && (
        <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
          {label}
        </span>
      )}
      <h2
        className={`font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight mb-4 ${
          light ? "text-white" : "text-[#1A1A1A]"
        }`}
      >
        {highlight ? (
          <>
            {parts[0]}
            <span className="gradient-text">{highlight}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      <div className={`gold-line mb-4 ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p
          className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-gray-300" : "text-gray-600"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
