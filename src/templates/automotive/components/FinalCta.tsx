import React from "react";
import { NormalizedClientConfig } from "@/lib/config";

interface FinalCtaProps {
  config: NormalizedClientConfig;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ config }) => {
  const { businessName, links, contact } = config;

  return (
    <section className="py-12 md:py-16 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white">
          ¿Necesitas revisar o reparar tu vehículo?
        </h2>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Ponte en contacto con {businessName} hoy mismo. Te ofrecemos atención personalizada y presupuesto sin compromiso.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={links.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition-colors min-h-[48px]"
          >
            Contactar por WhatsApp
          </a>
          <a
            href={links.phoneUrl}
            className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium rounded-md bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors min-h-[48px]"
          >
            Llamar al {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
