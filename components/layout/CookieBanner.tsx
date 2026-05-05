"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies_accepted");
    if (!accepted) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookies_accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#1A1A1A] border-t border-white/10 px-4 py-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          Nous utilisons des cookies pour améliorer votre expérience.{" "}
          <Link href="/mentions-legales" className="text-[#C9A84C] hover:underline">
            En savoir plus
          </Link>
        </p>
        <button
          onClick={accept}
          className="btn-gold px-5 py-2 text-sm shrink-0"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}
