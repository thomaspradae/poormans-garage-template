import React from "react";
import { NormalizedClientConfig } from "@/lib/config";

interface FooterProps {
  config: NormalizedClientConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const { businessName, slogan, contact, links } = config;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-10 border-t border-slate-900 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-center md:text-left">
        <div>
          <p className="font-semibold text-slate-200 text-base">{businessName}</p>
          {slogan && <p className="text-slate-400 mt-0.5">{slogan}</p>}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a href={links.phoneUrl} className="hover:text-slate-200 transition-colors">
            Tel: {contact.phone}
          </a>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="hover:text-slate-200 transition-colors">
              {contact.email}
            </a>
          )}
        </div>

        <div>
          <p>&copy; {currentYear} {businessName}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
