"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-6 z-50 w-10 h-10 bg-[#C9A84C] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#A07830] transition-all duration-300 hover:scale-110"
      aria-label="Retour en haut"
    >
      <ChevronUp size={20} />
    </button>
  );
}
