import React from "react";
import Image from "next/image";
import { NormalizedClientConfig } from "@/lib/config";

interface HeroProps {
  config: NormalizedClientConfig;
}

export const Hero: React.FC<HeroProps> = ({ config }) => {
  const { hero, businessName, slogan, description, links } = config;

  // Optional section: if hero is omitted or empty title/subtitle/image, return null cleanly if appropriate or handle defaults
  if (!hero && !slogan && !description) {
    return null;
  }

  const title = hero?.title || businessName;
  const subtitle = hero?.subtitle || slogan || description;
  const ctaText = hero?.ctaText || "Pedir Cita";

  return (
    <section className="bg-slate-900 text-white py-12 md:py-20 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-slate-300 text-lg leading-relaxed">
              {subtitle}
            </p>
          )}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={links.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition-colors min-h-[48px]"
            >
              {ctaText}
            </a>
            <a
              href={links.phoneUrl}
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors min-h-[48px]"
            >
              Llamar directamente
            </a>
          </div>
        </div>

        {hero?.image && (
          <div className="relative aspect-16/9 md:aspect-4/3 rounded-lg overflow-hidden bg-slate-800 border border-slate-700">
            <Image
              src={hero.image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
};
