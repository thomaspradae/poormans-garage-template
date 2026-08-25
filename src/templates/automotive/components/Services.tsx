import React from "react";
import Image from "next/image";
import { NormalizedClientConfig } from "@/lib/config";

interface ServicesProps {
  config: NormalizedClientConfig;
}

export const Services: React.FC<ServicesProps> = ({ config }) => {
  const { services, links } = config;

  if (!services || services.length === 0) {
    return null;
  }

  return (
    <section id="servicios" className="py-12 md:py-16 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Nuestros Servicios
          </h2>
          <p className="mt-2 text-slate-600 text-base">
            Mantenimiento y reparación profesional con total garantía para tu vehículo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id || `service-${index}`}
              className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col justify-between"
            >
              <div>
                {service.image && (
                  <div className="relative aspect-16/9 rounded-md overflow-hidden bg-slate-200 mb-4 border border-slate-200">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  {service.price && (
                    <span className="shrink-0 text-sm font-medium bg-slate-200 text-slate-800 px-2 py-0.5 rounded">
                      {service.price}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200">
                <a
                  href={links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
                >
                  Consultar sobre este servicio &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
