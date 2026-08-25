// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";
import { parseConfig } from "../../../lib/config";
import { AutomotiveTemplate } from "../AutomotiveTemplate";

describe("AutomotiveTemplate Component Tests", () => {
  afterEach(() => {
    cleanup();
  });

  const fullConfigInput = {
    id: "garage-123",
    businessName: "Taller Mecánico Hermanos García",
    slogan: "Tu taller de confianza en Madrid",
    description: "Especialistas en electromecánica, revisiones y frenos.",
    logo: "/assets/logo.png",
    contact: {
      phone: "+34 912 345 678",
      whatsapp: "+34 612 345 678",
      whatsappMessage: "Hola, quisiera pedir cita para una revisión.",
      email: "contacto@garciataller.es",
      address: {
        street: "Calle Mayor 12",
        city: "Madrid",
        postalCode: "28001",
        province: "Madrid",
      },
      googleMapsUrl: "https://maps.google.com/?q=Madrid",
      openingHours: [
        { days: "Lunes - Viernes", hours: "08:00 - 19:00" },
        { days: "Sábado", hours: "09:00 - 13:00" },
      ],
    },
    branding: {
      primaryColor: "#0f172a",
      secondaryColor: "#2563eb",
      accentColor: "#dc2626",
      backgroundColor: "#ffffff",
      textColor: "#020617",
    },
    services: [
      {
        id: "mantenimiento",
        title: "Mantenimiento Preventivo",
        description: "Cambio de aceite, filtros y revisión de 20 puntos.",
        price: "Desde 89€",
      },
    ],
    trustMetrics: {
      rating: {
        score: 4.9,
        count: 120,
        platform: "Google Reviews",
      },
      warranty: "1 año de garantía en todas las reparaciones",
      certifications: ["Taller Certificado ISO 9001"],
      yearsInBusiness: 25,
    },
    hero: {
      title: "Reparación Profesional de Vehículos",
      subtitle: "Garantía y transparencia en cada intervención.",
      ctaText: "Pedir Cita",
      image: "/assets/hero.jpg",
    },
    about: {
      title: "Sobre Nosotros",
      paragraphs: ["Más de 25 años al servicio de nuestros clientes en Madrid."],
      image: "/assets/about.jpg",
    },
    gallery: [
      {
        src: "/assets/gallery1.jpg",
        alt: "Instalaciones del taller",
        caption: "Nuestras instalaciones principales",
      },
    ],
  };

  const minimalConfigInput = {
    businessName: "Taller Rápido",
    contact: {
      phone: "910000000",
    },
  };

  it("renders all sections when provided with full normalized config", () => {
    const normalized = parseConfig(fullConfigInput);
    render(<AutomotiveTemplate config={normalized} />);

    // Header & Business Name
    expect(screen.getAllByText("Taller Mecánico Hermanos García").length).toBeGreaterThan(0);

    // Hero section
    expect(screen.getByText("Reparación Profesional de Vehículos")).toBeDefined();
    expect(screen.getByText("Garantía y transparencia en cada intervención.")).toBeDefined();

    // Trust metrics
    expect(screen.getByText("25+")).toBeDefined();
    expect(screen.getByText("4.9")).toBeDefined();
    expect(screen.getByText("1 año de garantía en todas las reparaciones")).toBeDefined();

    // Services section
    expect(screen.getByText("Mantenimiento Preventivo")).toBeDefined();
    expect(screen.getByText("Desde 89€")).toBeDefined();

    // About section
    expect(screen.getByText("Sobre Nosotros")).toBeDefined();
    expect(screen.getByText("Más de 25 años al servicio de nuestros clientes en Madrid.")).toBeDefined();

    // Gallery section
    expect(screen.getByText("Nuestras Instalaciones y Trabajos")).toBeDefined();
    expect(screen.getByText("Nuestras instalaciones principales")).toBeDefined();

    // Location & Hours section
    expect(screen.getByText("Dónde Estamos y Horario")).toBeDefined();
    expect(screen.getByText("Lunes - Viernes")).toBeDefined();

    // WhatsApp and Call action links
    const phoneLinks = screen.getAllByRole("link", { name: /llamar/i });
    expect(phoneLinks.length).toBeGreaterThan(0);
    expect(phoneLinks[0].getAttribute("href")).toBe("tel:+34912345678");

    const waLinks = screen.getAllByRole("link", { name: /whatsapp/i });
    expect(waLinks.length).toBeGreaterThan(0);
    expect(waLinks[0].getAttribute("href")).toContain("https://wa.me/34612345678");
  });

  it("disappears optional sections cleanly when omitted in minimal config", () => {
    const normalized = parseConfig(minimalConfigInput);
    render(<AutomotiveTemplate config={normalized} />);

    // Business name rendered
    expect(screen.getAllByText("Taller Rápido").length).toBeGreaterThan(0);

    // Optional sections should NOT be rendered
    expect(screen.queryByText("Nuestros Servicios")).toBeNull();
    expect(screen.queryByText("Sobre Nosotros")).toBeNull();
    expect(screen.queryByText("Nuestras Instalaciones y Trabajos")).toBeNull();
    expect(screen.queryByText("Años de experiencia")).toBeNull();

    // Persistent phone link derived correctly
    const phoneLinks = screen.getAllByRole("link", { name: /llamar/i });
    expect(phoneLinks.length).toBeGreaterThan(0);
    expect(phoneLinks[0].getAttribute("href")).toBe("tel:910000000");
  });
});
