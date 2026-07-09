import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone } from "react-icons/hi2";
import { COMPANY } from "@/constants/company";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Floating actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a
          href={`https://wa.me/919392207839`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Samrik Solutions on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform"
        >
          <FaWhatsapp className="h-6 w-6" />
        </a>
        <a
          href={COMPANY.phoneHref}
          aria-label={`Call Samrik Solutions at ${COMPANY.phone}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 transition-transform"
        >
          <HiOutlinePhone className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
