import React from "react";
import { NormalizedClientConfig } from "@/lib/config";

interface TrustMetricsProps {
  config: NormalizedClientConfig;
}

export const TrustMetrics: React.FC<TrustMetricsProps> = ({ config }) => {
  const { trustMetrics } = config;

  if (
    !trustMetrics ||
    (!trustMetrics.rating &&
      !trustMetrics.warranty &&
      (!trustMetrics.certifications || trustMetrics.certifications.length === 0) &&
      !trustMetrics.yearsInBusiness)
  ) {
    return null;
  }

  return (
    <section className="py-10 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {trustMetrics.yearsInBusiness !== undefined && (
            <div className="border border-slate-800 rounded-lg p-4 bg-slate-800/50">
              <div className="text-3xl font-bold text-amber-400">
                {trustMetrics.yearsInBusiness}+
              </div>
              <div className="text-sm text-slate-300 mt-1 font-medium">
                Años de experiencia
              </div>
            </div>
          )}

          {trustMetrics.rating && (
            <div className="border border-slate-800 rounded-lg p-4 bg-slate-800/50">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-3xl font-bold text-amber-400">
                  {trustMetrics.rating.score}
                </span>
                <span className="text-amber-400 text-xl">★</span>
              </div>
              <div className="text-sm text-slate-300 mt-1 font-medium">
                {trustMetrics.rating.count} opiniones ({trustMetrics.rating.platform || "Reseñas"})
              </div>
            </div>
          )}

          {trustMetrics.warranty && (
            <div className="border border-slate-800 rounded-lg p-4 bg-slate-800/50">
              <div className="text-lg font-bold text-emerald-400">Garantía</div>
              <div className="text-sm text-slate-300 mt-1">{trustMetrics.warranty}</div>
            </div>
          )}

          {trustMetrics.certifications && trustMetrics.certifications.length > 0 && (
            <div className="border border-slate-800 rounded-lg p-4 bg-slate-800/50">
              <div className="text-lg font-bold text-slate-200">Certificaciones</div>
              <ul className="text-sm text-slate-300 mt-1 list-disc list-inside">
                {trustMetrics.certifications.map((cert, idx) => (
                  <li key={idx}>{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
