"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { CONTACT_EMAIL } from "@/lib/data";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#1A1A1A] pt-28 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[{ label: "Mentions Légales" }]} />
            <h1 className="font-heading font-bold text-3xl text-white mt-8 mb-2">
              Mentions Légales
            </h1>
            <div className="gold-line mb-2" />
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-sm max-w-none">
            <div className="space-y-8 text-gray-600">
              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">1. Informations légales</h2>
                <p><strong>Nom de l&apos;entreprise :</strong> Walker&apos;s Agency</p>
                <p><strong>Activité :</strong> Agence de Communication et Marketing Digital</p>
                <p><strong>Siège social :</strong> Yaoundé, Cameroun</p>
                <p><strong>Email :</strong> <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#C9A84C]">{CONTACT_EMAIL}</a></p>
                <p><strong>Téléphone :</strong> +237 621-23-33-90 / 678-81-04-25</p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">2. Collecte des données personnelles</h2>
                <p>Walker&apos;s Agency collecte des données personnelles uniquement dans le cadre de ses activités commerciales et de communication avec ses clients et prospects. Les données collectées via les formulaires du site (nom, email, téléphone) sont utilisées exclusivement pour :</p>
                <ul className="list-disc pl-5 space-y-1 mt-2">
                  <li>Répondre à vos demandes de devis et d&apos;information</li>
                  <li>Gérer la relation client</li>
                  <li>Envoyer des informations sur nos services si vous y avez consenti</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">3. Cookies</h2>
                <p>Ce site utilise des cookies techniques nécessaires à son fonctionnement et des cookies analytiques (Google Analytics 4) pour mesurer l&apos;audience. Vous pouvez accepter ou refuser ces cookies via la bannière affichée lors de votre première visite.</p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">4. Droits des utilisateurs</h2>
                <p>Conformément aux lois en vigueur, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et de portabilité de vos données. Pour exercer ces droits, contactez-nous à : <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#C9A84C]">{CONTACT_EMAIL}</a></p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">5. Propriété intellectuelle</h2>
                <p>Tous les contenus présents sur ce site (textes, images, logos, graphismes) sont la propriété exclusive de Walker&apos;s Agency et sont protégés par les lois applicables en matière de propriété intellectuelle. Toute reproduction sans autorisation écrite préalable est strictement interdite.</p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">6. Hébergement</h2>
                <p>Ce site est hébergé par Vercel Inc., 340 Pine Street, Suite 701, San Francisco, California 94104, États-Unis.</p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">7. Limitation de responsabilité</h2>
                <p>Walker&apos;s Agency s&apos;efforce de maintenir les informations de ce site à jour et exactes. Toutefois, l&apos;agence ne peut être tenue responsable des erreurs ou omissions éventuelles dans le contenu du site.</p>
              </div>

              <div>
                <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">8. Contact</h2>
                <p>Pour toute question relative aux présentes mentions légales, contactez-nous :</p>
                <p><strong>Email :</strong> <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#C9A84C]">{CONTACT_EMAIL}</a></p>
                <p><strong>Téléphone :</strong> +237 621-23-33-90</p>
                <p className="text-sm text-gray-400 mt-4">Dernière mise à jour : Mai 2025</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
