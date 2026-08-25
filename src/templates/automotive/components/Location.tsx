import React from "react";
import { NormalizedClientConfig } from "@/lib/config";

interface LocationProps {
  config: NormalizedClientConfig;
}

export const Location: React.FC<LocationProps> = ({ config }) => {
  const { contact, links } = config;
  const address = contact.address;

  let formattedAddress = "";
  if (typeof address === "string") {
    formattedAddress = address;
  } else if (address) {
    if (address.fullAddress) {
      formattedAddress = address.fullAddress;
    } else {
      const parts = [address.street, address.postalCode, address.city, address.province].filter(Boolean);
      formattedAddress = parts.join(", ");
    }
  }

  return (
    <section id="contacto" className="py-12 md:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Dónde Estamos y Horario
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="border border-slate-200 rounded-lg p-6 bg-white space-y-6">
            {formattedAddress && (
              <div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">Dirección</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{formattedAddress}</p>
                {contact.googleMapsUrl && (
                  <a
                    href={contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    Ver en Google Maps &rarr;
                  </a>
                )}
              </div>
            )}

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Teléfono y WhatsApp</h3>
              <div className="flex flex-col gap-1 text-sm text-slate-700">
                <p>
                  Teléfono:{" "}
                  <a href={links.phoneUrl} className="font-medium text-slate-900 underline">
                    {contact.phone}
                  </a>
                </p>
                {contact.whatsapp && (
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={links.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-900 underline"
                    >
                      {contact.whatsapp}
                    </a>
                  </p>
                )}
                {contact.email && (
                  <p>
                    Email:{" "}
                    <a href={`mailto:${contact.email}`} className="font-medium text-slate-900 underline">
                      {contact.email}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          {contact.openingHours && contact.openingHours.length > 0 && (
            <div className="border border-slate-200 rounded-lg p-6 bg-white">
              <h3 className="text-base font-semibold text-slate-900 mb-4">Horario de Atención</h3>
              <div className="divide-y divide-slate-200">
                {contact.openingHours.map((item, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center text-sm">
                    <span className="font-medium text-slate-900">{item.days}</span>
                    <span className="text-slate-600">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
