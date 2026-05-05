"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Phone, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, CONTACT_EMAIL } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  service: string;
}

export default function CTAFinal() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const msg = `Bonjour Walker's Agency ! Je m'appelle ${data.name}, mon email est ${data.email}. Je suis intéressé(e) par : ${data.service}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    reset();
  };

  return (
    <section className="section-padding bg-[#1A1A1A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #C9A84C 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }} />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A84C]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
            Prêt à passer à l&apos;action ?
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4">
            Développez votre business{" "}
            <span className="gradient-text">dès aujourd&apos;hui</span>
          </h2>
          <div className="gold-line mx-auto mb-6" />
          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Contactez-nous maintenant pour un audit gratuit de votre présence digitale.
            Notre équipe vous répond sous <span className="text-[#C9A84C] font-semibold">24 heures</span>.
          </p>

          {/* Quick form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-[#2D2D2D] rounded-2xl p-6 sm:p-8 text-left border border-white/10 mb-8"
          >
            <h3 className="font-heading font-700 text-white text-lg mb-5">
              Demandez votre audit gratuit
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  {...register("name", { required: true })}
                  placeholder="Votre nom"
                  className="form-field bg-[#1A1A1A] text-white placeholder-gray-500 border-white/20"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">Ce champ est requis</p>}
              </div>
              <div>
                <input
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="Votre email"
                  className="form-field bg-[#1A1A1A] text-white placeholder-gray-500 border-white/20"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">Email requis</p>}
              </div>
            </div>
            <div className="mb-5">
              <select
                {...register("service", { required: true })}
                className="form-field bg-[#1A1A1A] text-gray-300 border-white/20"
              >
                <option value="">Quel service vous intéresse ?</option>
                <option>Gestion Réseaux Sociaux</option>
                <option>Création de Visuels</option>
                <option>Publicité Digitale (Ads)</option>
                <option>Automatisation WhatsApp</option>
                <option>Audit Digital / IA</option>
                <option>Site Web Vitrine</option>
                <option>Pack complet sur-mesure</option>
              </select>
              {errors.service && <p className="text-red-400 text-xs mt-1">Choisissez un service</p>}
            </div>
            <button type="submit" className="btn-gold w-full py-3.5 text-base inline-flex items-center justify-center gap-2 group">
              Envoyer via WhatsApp
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Alternative CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#20BA5A] transition-all hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat WhatsApp
            </a>
            <a
              href="tel:+237621233390"
              className="flex items-center gap-2 text-gray-400 hover:text-[#C9A84C] transition-colors text-sm"
            >
              <Phone size={16} />
              +237 621-23-33-90
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-gray-400 hover:text-[#C9A84C] transition-colors text-sm"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
