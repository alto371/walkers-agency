"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#1A1A1A] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="font-heading font-bold text-[180px] leading-none text-[#C9A84C]/10 select-none">
            404
          </div>
          <div className="-mt-12 relative z-10">
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
              Page introuvable
            </h1>
            <div className="gold-line mx-auto mb-5" />
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              La page que vous cherchez n&apos;existe pas ou a été déplacée.
              Retournez à l&apos;accueil ou explorez nos services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-gold px-8 py-3.5 text-sm inline-block">
                Retour à l&apos;accueil
              </Link>
              <Link href="/contact" className="btn-outline-gold px-8 py-3.5 text-sm inline-block">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
