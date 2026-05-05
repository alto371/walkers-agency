"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { services } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Accueil", href: "/" },
    { label: "Agence", href: "/agence" },
    { label: "Offres", href: "/offres" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#1A1A1A] shadow-2xl"
          : "bg-[#1A1A1A]/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C9A84C] to-[#A07830] rounded-lg flex items-center justify-center font-heading font-800 text-white text-lg">
              W
            </div>
            <div className="leading-tight">
              <span className="block font-heading font-bold text-white text-base tracking-wide">
                WALKERS
              </span>
              <span className="block text-[10px] text-[#C9A84C] font-semibold tracking-[0.15em] uppercase">
                AGENCY
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium font-heading transition-colors ${
                  isActive(link.href)
                    ? "text-[#C9A84C]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium font-heading transition-colors ${
                  pathname.startsWith("/services")
                    ? "text-[#C9A84C]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-[#2D2D2D] rounded-xl shadow-2xl border border-white/10 overflow-hidden z-50"
                >
                  <Link
                    href="/services"
                    className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] font-semibold border-b border-white/10 transition-colors"
                  >
                    Tous les Services
                  </Link>
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block px-4 py-2.5 text-sm text-gray-400 hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+237621233390"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#C9A84C] transition-colors"
            >
              <Phone size={14} />
              <span className="font-medium">+237 621 23 33 90</span>
            </a>
            <Link
              href="/contact"
              className="btn-gold px-5 py-2.5 text-sm inline-block"
            >
              Nous contacter
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1A1A1A] border-t border-white/10 pb-4">
          <div className="max-w-7xl mx-auto px-4 pt-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                  isActive(link.href)
                    ? "text-[#C9A84C] bg-[#C9A84C]/10"
                    : "text-gray-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/services"
              className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                pathname.startsWith("/services") ? "text-[#C9A84C] bg-[#C9A84C]/10" : "text-gray-300"
              }`}
            >
              Services
            </Link>
            <div className="pl-4 space-y-1 border-l-2 border-[#C9A84C]/30 ml-4">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="block px-3 py-2 text-sm text-gray-400 hover:text-[#C9A84C] transition-colors"
                >
                  {s.title}
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-white/10">
              <Link
                href="/contact"
                className="btn-gold w-full text-center block py-3 text-sm"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
