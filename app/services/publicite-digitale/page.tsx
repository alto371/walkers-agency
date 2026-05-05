"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ServiceDetailPage from "@/components/ui/ServiceDetailPage";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <ServiceDetailPage slug="publicite-digitale" />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}
