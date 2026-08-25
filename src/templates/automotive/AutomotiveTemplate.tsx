import React from "react";
import { NormalizedClientConfig } from "@/lib/config";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { TrustMetrics } from "./components/TrustMetrics";
import { Gallery } from "./components/Gallery";
import { Location } from "./components/Location";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { MobileWhatsAppAction } from "./components/MobileWhatsAppAction";

interface AutomotiveTemplateProps {
  config: NormalizedClientConfig;
}

export const AutomotiveTemplate: React.FC<AutomotiveTemplateProps> = ({ config }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900" style={config.cssVariables as React.CSSProperties}>
      <Header config={config} />
      <main className="flex-1">
        <Hero config={config} />
        <TrustMetrics config={config} />
        <Services config={config} />
        <About config={config} />
        <Gallery config={config} />
        <Location config={config} />
        <FinalCta config={config} />
      </main>
      <Footer config={config} />
      <MobileWhatsAppAction config={config} />
    </div>
  );
};
