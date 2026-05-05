"use client";

export default function NewsletterForm() {
  return (
    <section className="py-16 bg-[#1A1A1A]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-heading font-bold text-2xl text-white mb-2">
          Recevez nos conseils directement
        </h2>
        <p className="text-gray-400 text-sm mb-6">Rejoignez 500+ entrepreneurs camerounais qui reçoivent nos conseils marketing chaque semaine.</p>
        <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Votre adresse email"
            className="flex-1 bg-[#2D2D2D] border border-white/10 rounded-xl px-4 py-3 text-gray-300 text-sm placeholder-gray-600 outline-none focus:border-[#C9A84C] transition-colors"
          />
          <button type="submit" className="btn-gold px-5 py-3 text-sm shrink-0">
            S&apos;abonner
          </button>
        </form>
      </div>
    </section>
  );
}
