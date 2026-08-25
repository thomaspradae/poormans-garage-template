import React from "react";
import Image from "next/image";
import { NormalizedClientConfig } from "@/lib/config";

interface GalleryProps {
  config: NormalizedClientConfig;
}

export const Gallery: React.FC<GalleryProps> = ({ config }) => {
  const { gallery } = config;

  if (!gallery || gallery.length === 0) {
    return null;
  }

  return (
    <section id="galeria" className="py-12 md:py-16 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Nuestras Instalaciones y Trabajos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item, idx) => (
            <div key={idx} className="flex flex-col border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
              <div className="relative aspect-4/3 bg-slate-200">
                <Image
                  src={item.src}
                  alt={item.alt || item.caption || `Imagen ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              {item.caption && (
                <p className="p-3 text-sm text-slate-600 font-medium text-center border-t border-slate-200 bg-white">
                  {item.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
