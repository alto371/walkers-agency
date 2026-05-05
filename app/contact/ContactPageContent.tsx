"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, CONTACT_EMAIL } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export default function ContactPageContent() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  const onSubmit = async (data: FormData) => {
    setSending(true);
    // Build WhatsApp message from form data
    const msg = `Bonjour Walker's Agency !

Nom : ${data.name}
Email : ${data.email}
Téléphone : ${data.phone || "Non renseigné"}
Service souhaité : ${data.service}
Budget estimé : ${data.budget}

Message : ${data.message}`;

    // Simulate sending (replace with EmailJS in production)
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
    setSubmitted(true);
    reset();

    // Open WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Téléphone",
      values: ["+237 621-23-33-90", "+237 678-81-04-25"],
      links: ["tel:+237621233390", "tel:+237678810425"],
    },
    {
      icon: Mail,
      label: "Email",
      values: [CONTACT_EMAIL],
      links: [`mailto:${CONTACT_EMAIL}`],
    },
    {
      icon: MapPin,
      label: "Adresse",
      values: ["Yaoundé, Cameroun"],
      links: [],
    },
    {
      icon: Clock,
      label: "Délai de réponse",
      values: ["Réponse garantie sous 24h", "WhatsApp : disponible 7j/7"],
      links: [],
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-2xl"
          >
            <span className="inline-block text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-heading">
              Parlons de votre projet
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Contactez <span className="gradient-text">Walker&apos;s Agency</span>
            </h1>
            <div className="gold-line mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              Devis gratuit, réponse sous 24h. Décrivez votre projet et nous vous
              proposerons la solution la mieux adaptée à vos objectifs et votre budget.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="section-padding bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <div className="space-y-5">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center text-[#C9A84C] shrink-0">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1 font-heading">{item.label}</p>
                      {item.values.map((val, j) => (
                        item.links[j] ? (
                          <a key={val} href={item.links[j]} className="block text-[#1A1A1A] font-medium text-sm hover:text-[#C9A84C] transition-colors">
                            {val}
                          </a>
                        ) : (
                          <p key={val} className="text-[#1A1A1A] font-medium text-sm">{val}</p>
                        )
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366] rounded-2xl p-5 text-white hover:bg-[#20BA5A] transition-all group"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">Chat WhatsApp</p>
                  <p className="text-white/80 text-xs">Réponse immédiate disponible</p>
                </div>
              </motion.a>

              {/* Map placeholder */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="bg-[#1A1A1A] rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[160px]"
              >
                <MapPin size={32} className="text-[#C9A84C] mb-3" />
                <p className="text-white font-heading font-bold text-sm mb-1">Yaoundé, Cameroun</p>
                <p className="text-gray-400 text-xs">Nous intervenons dans tout le Cameroun</p>
                <a
                  href="https://maps.google.com/?q=Yaoundé+Cameroun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-[#C9A84C] text-xs hover:underline"
                >
                  Voir sur Google Maps
                </a>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <CheckCircle2 size={64} className="text-[#25D366] mb-4" />
                  <h3 className="font-heading font-bold text-2xl text-[#1A1A1A] mb-2">Message envoyé !</h3>
                  <p className="text-gray-500 mb-6">
                    Merci ! Une fenêtre WhatsApp a été ouverte avec votre message.
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-gold px-6 py-3 text-sm"
                  >
                    Envoyer un nouveau message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-heading font-bold text-2xl text-[#1A1A1A] mb-6">
                    Décrivez votre projet
                  </h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                          Nom complet *
                        </label>
                        <input
                          {...register("name", { required: "Ce champ est requis" })}
                          placeholder="Jean Dupont"
                          className={`form-field ${errors.name ? "border-red-400" : "border-gray-200"}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                          Email *
                        </label>
                        <input
                          type="email"
                          {...register("email", {
                            required: "Email requis",
                            pattern: { value: /^\S+@\S+\.\S+$/, message: "Email invalide" },
                          })}
                          placeholder="votre@email.com"
                          className={`form-field ${errors.email ? "border-red-400" : "border-gray-200"}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                          Téléphone / WhatsApp
                        </label>
                        <input
                          {...register("phone")}
                          placeholder="+237 6XX XX XX XX"
                          className="form-field border-gray-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                          Service souhaité *
                        </label>
                        <select
                          {...register("service", { required: "Choisissez un service" })}
                          className={`form-field ${errors.service ? "border-red-400" : "border-gray-200"}`}
                        >
                          <option value="">Sélectionner...</option>
                          <option>Gestion Réseaux Sociaux</option>
                          <option>Création de Visuels</option>
                          <option>Publicité Digitale (Ads)</option>
                          <option>Automatisation WhatsApp</option>
                          <option>Audit Digital / IA</option>
                          <option>Site Web Vitrine</option>
                          <option>Application Mobile</option>
                          <option>Pack complet sur-mesure</option>
                        </select>
                        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                        Budget estimé
                      </label>
                      <select {...register("budget")} className="form-field border-gray-200">
                        <option value="">Sélectionner une fourchette</option>
                        <option>Moins de 30 000 FCFA</option>
                        <option>30 000 – 100 000 FCFA</option>
                        <option>100 000 – 300 000 FCFA</option>
                        <option>300 000 – 500 000 FCFA</option>
                        <option>Plus de 500 000 FCFA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">
                        Votre message *
                      </label>
                      <textarea
                        {...register("message", { required: "Décrivez votre projet" })}
                        rows={4}
                        placeholder="Décrivez votre projet, vos objectifs, votre secteur d'activité..."
                        className={`form-field resize-none ${errors.message ? "border-red-400" : "border-gray-200"}`}
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-gold w-full py-4 text-base inline-flex items-center justify-center gap-2 group disabled:opacity-70"
                    >
                      {sending ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Envoyer ma demande
                        </>
                      )}
                    </button>

                    <p className="text-gray-400 text-xs text-center">
                      🔒 Vos données sont confidentielles et ne seront jamais partagées avec des tiers.
                      Délai de réponse garanti : <span className="text-[#C9A84C]">sous 24h</span>.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
