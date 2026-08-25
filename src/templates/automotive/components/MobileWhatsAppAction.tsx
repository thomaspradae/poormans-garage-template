import React from "react";
import { NormalizedClientConfig } from "@/lib/config";

interface MobileWhatsAppActionProps {
  config: NormalizedClientConfig;
}

export const MobileWhatsAppAction: React.FC<MobileWhatsAppActionProps> = ({ config }) => {
  const { links, contact } = config;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-3 shadow-lg md:hidden">
      <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
        <a
          href={links.phoneUrl}
          className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold rounded-md bg-slate-100 text-slate-900 border border-slate-300 hover:bg-slate-200 transition-colors min-h-[44px]"
          aria-label={`Llamar por teléfono a ${contact.phone}`}
        >
          Llamar
        </a>
        <a
          href={links.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors min-h-[44px]"
          aria-label="Contactar por WhatsApp"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
};
