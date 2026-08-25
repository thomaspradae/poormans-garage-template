import React from "react";
import Image from "next/image";
import { NormalizedClientConfig } from "@/lib/config";

interface HeaderProps {
  config: NormalizedClientConfig;
}

export const Header: React.FC<HeaderProps> = ({ config }) => {
  const { businessName, logo, contact, links } = config;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 font-semibold text-slate-900 text-lg">
          {logo ? (
            <Image
              src={logo}
              alt={businessName}
              width={140}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          ) : (
            <span>{businessName}</span>
          )}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          {config.services && config.services.length > 0 && (
            <a href="#servicios" className="hover:text-slate-900 transition-colors">
              Servicios
            </a>
          )}
          {config.about && (
            <a href="#nosotros" className="hover:text-slate-900 transition-colors">
              Nosotros
            </a>
          )}
          {config.gallery && config.gallery.length > 0 && (
            <a href="#galeria" className="hover:text-slate-900 transition-colors">
              Galería
            </a>
          )}
          <a href="#contacto" className="hover:text-slate-900 transition-colors">
            Ubicación y Contacto
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={links.phoneUrl}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md border border-slate-300 transition-colors min-h-[44px]"
            aria-label={`Llamar a ${businessName}`}
          >
            Llamar: {contact.phone}
          </a>
        </div>
      </div>
    </header>
  );
};
