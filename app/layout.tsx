import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Walker's Agency — Agence Marketing Digital Yaoundé, Cameroun",
    template: "%s | Walker's Agency",
  },
  description:
    "Walker's Agency, agence de communication et marketing digital à Yaoundé, Cameroun. Gestion réseaux sociaux, publicité Facebook/Instagram, création de sites web, audit digital et automatisation WhatsApp.",
  keywords: [
    "agence marketing digital Yaoundé",
    "agence communication Cameroun",
    "gestion réseaux sociaux Cameroun",
    "publicité Facebook Cameroun",
    "création site web Yaoundé",
    "audit digital Cameroun",
    "Walker's Agency",
  ],
  authors: [{ name: "Walker's Agency" }],
  creator: "Walker's Agency",
  openGraph: {
    type: "website",
    locale: "fr_CM",
    siteName: "Walker's Agency",
    title: "Walker's Agency — Your Digital Growth, Our Priority",
    description:
      "Agence de communication et marketing digital à Yaoundé, Cameroun. Transformez votre visibilité digitale en clients réels.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Walker's Agency — Marketing Digital Cameroun",
    description: "Agence marketing digital à Yaoundé. Your Digital Growth, Our Priority.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
