import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { services } from "@/lib/data";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/data";

export default function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );

  const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m0 22.468C6.477 22.468 2.002 17.993 2.002 12.472 2.002 6.95 6.477 2.475 12 2.475c5.521 0 9.996 4.475 9.996 9.997 0 5.521-4.475 9.996-9.996 9.996m5.678-15.807a1.348 1.348 0 11-2.697 0 1.348 1.348 0 012.697 0m6.215.329h-12.337a2.467 2.467 0 00-2.467 2.466v12.337a2.467 2.467 0 002.467 2.467h12.337a2.468 2.468 0 002.468-2.467V9.456a2.468 2.468 0 00-2.468-2.466m.656 14.803a1.812 1.812 0 01-1.812 1.812H9.456a1.811 1.811 0 01-1.811-1.812V9.456a1.811 1.811 0 011.811-1.811h12.386a1.812 1.812 0 011.812 1.811v12.346z" />
    </svg>
  );

  return (
    <footer className="bg-[#1A1A1A] text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#C9A84C] to-[#A07830] rounded-lg flex items-center justify-center text-white font-bold text-lg font-heading">
                W
              </div>
              <div>
                <span className="block font-heading font-bold text-white tracking-wide">WALKERS</span>
                <span className="block text-[10px] text-[#C9A84C] font-semibold tracking-[0.15em]">AGENCY</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Agence de communication et marketing digital à Yaoundé, Cameroun.{" "}
              <span className="text-[#C9A84C] italic">Your Digital Growth, Our Priority.</span>
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/walkersagency"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#2D2D2D] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://instagram.com/walkersagency"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#2D2D2D] rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
              >
                <InstagramIcon />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#25D366] rounded-lg flex items-center justify-center text-white hover:bg-[#20BA5A] transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-700 text-white text-sm uppercase tracking-wider mb-4">
              Nos Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-gray-400 hover:text-[#C9A84C] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-700 text-white text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Accueil", href: "/" },
                { label: "À propos", href: "/agence" },
                { label: "Services", href: "/services" },
                { label: "Offres & Tarifs", href: "/offres" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
                { label: "Mentions légales", href: "/mentions-legales" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#C9A84C] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-700 text-white text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#C9A84C] shrink-0" />
                <div>
                  <a href="tel:+237621233390" className="block text-sm text-gray-400 hover:text-[#C9A84C] transition-colors">
                    +237 621-23-33-90
                  </a>
                  <a href="tel:+237678810425" className="block text-sm text-gray-400 hover:text-[#C9A84C] transition-colors">
                    +237 678-81-04-25
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#C9A84C] shrink-0" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-gray-400 hover:text-[#C9A84C] transition-colors break-all">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">Newsletter</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 bg-[#2D2D2D] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-[#C9A84C] transition-colors"
                />
                <button type="submit" className="btn-gold px-3 py-2 text-sm">
                  OK
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Walker&apos;s Agency. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-600">
            Made with ♥ in Yaoundé, Cameroun
          </p>
        </div>
      </div>
    </footer>
  );
}
