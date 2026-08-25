import React from "react";
import Image from "next/image";
import { NormalizedClientConfig } from "@/lib/config";

interface AboutProps {
  config: NormalizedClientConfig;
}

export const About: React.FC<AboutProps> = ({ config }) => {
  const { about } = config;

  if (!about || (!about.paragraphs || about.paragraphs.length === 0)) {
    return null;
  }

  const title = about.title || "Sobre Nosotros";

  return (
    <section id="nosotros" className="py-12 md:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {about.image && (
          <div className="relative aspect-4/3 rounded-lg overflow-hidden bg-slate-200 border border-slate-300">
            <Image
              src={about.image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        )}
        <div className={`flex flex-col gap-4 ${!about.image ? "md:col-span-2 max-w-3xl" : ""}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="flex flex-col gap-3 text-slate-700 text-base leading-relaxed">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
