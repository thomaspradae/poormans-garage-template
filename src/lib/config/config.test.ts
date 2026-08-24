import { describe, it, expect } from "vitest";
import {
  parseConfig,
  loadConfigFile,
  ConfigParseError,
  deriveLinks,
  deriveCssVariables,
  cleanPhoneNumber,
} from "./index";
import fs from "fs";
import path from "path";

describe("Client Configuration Foundation", () => {
  const fullValidConfig = {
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
      backgroundColor: "#f8fafc",
      textColor: "#020617",
    },
    seo: {
      title: "Taller García | Mecánica General Madrid",
      description: "Reparación y mantenimiento integral para su vehículo en Madrid.",
      keywords: ["taller", "madrid", "mecánico"],
      ogImage: "/assets/og-image.jpg",
      canonicalUrl: "https://garciataller.es",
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

  const minimalValidConfig = {
    businessName: "Taller Rápido",
    contact: {
      phone: "910000000",
    },
  };

  describe("Validation & Normalization", () => {
    it("parses valid full configuration successfully", () => {
      const normalized = parseConfig(fullValidConfig);
      expect(normalized.businessName).toBe("Taller Mecánico Hermanos García");
      expect(normalized.contact.phone).toBe("+34 912 345 678");
      expect(normalized.branding.primaryColor).toBe("#0f172a");
      expect(normalized.services).toHaveLength(1);
    });

    it("parses minimal configuration and applies default values", () => {
      const normalized = parseConfig(minimalValidConfig);
      expect(normalized.businessName).toBe("Taller Rápido");
      expect(normalized.contact.phone).toBe("910000000");

      // Verify defaults
      expect(normalized.branding.primaryColor).toBe("#1e3a8a");
      expect(normalized.branding.secondaryColor).toBe("#3b82f6");
      expect(normalized.branding.accentColor).toBe("#f59e0b");
      expect(normalized.branding.backgroundColor).toBe("#ffffff");
      expect(normalized.branding.textColor).toBe("#1f2937");
      expect(normalized.services).toEqual([]);

      // Verify optional missing fields are undefined
      expect(normalized.logo).toBeUndefined();
      expect(normalized.trustMetrics).toBeUndefined();
      expect(normalized.hero).toBeUndefined();
      expect(normalized.about).toBeUndefined();
      expect(normalized.gallery).toBeUndefined();
      expect(normalized.seo).toBeUndefined();
    });

    it("parses valid JSON string configuration", () => {
      const jsonString = JSON.stringify(minimalValidConfig);
      const normalized = parseConfig(jsonString);
      expect(normalized.businessName).toBe("Taller Rápido");
    });
  });

  describe("Error Handling", () => {
    it("throws ConfigParseError when missing required businessName", () => {
      const invalid = {
        contact: { phone: "123456789" },
      };
      expect(() => parseConfig(invalid)).toThrow(ConfigParseError);
      try {
        parseConfig(invalid);
      } catch (err) {
        expect(err).toBeInstanceOf(ConfigParseError);
        const parseErr = err as ConfigParseError;
        expect(parseErr.message).toContain("businessName: Business name is required");
        expect(parseErr.details).toBeDefined();
      }
    });

    it("throws ConfigParseError when missing required contact phone", () => {
      const invalid = {
        businessName: "Taller Incompleto",
        contact: {},
      };
      expect(() => parseConfig(invalid)).toThrow(ConfigParseError);
      try {
        parseConfig(invalid);
      } catch (err) {
        const parseErr = err as ConfigParseError;
        expect(parseErr.message).toContain("contact.phone: Phone number is required");
      }
    });

    it("throws ConfigParseError on malformed JSON string", () => {
      const invalidJson = "{ businessName: 'Bad JSON' ";
      expect(() => parseConfig(invalidJson)).toThrow(ConfigParseError);
      try {
        parseConfig(invalidJson);
      } catch (err) {
        const parseErr = err as ConfigParseError;
        expect(parseErr.message).toContain("Failed to parse configuration JSON");
      }
    });

    it("throws ConfigParseError for invalid email or URL format", () => {
      const invalid = {
        businessName: "Taller Bad Data",
        contact: {
          phone: "123456789",
          email: "not-an-email",
          googleMapsUrl: "not-a-url",
        },
      };
      expect(() => parseConfig(invalid)).toThrow(ConfigParseError);
      try {
        parseConfig(invalid);
      } catch (err) {
        const parseErr = err as ConfigParseError;
        expect(parseErr.message).toContain("contact.email: Invalid email format");
        expect(parseErr.message).toContain("contact.googleMapsUrl: Invalid Google Maps URL");
      }
    });
  });

  describe("Derived Phone and WhatsApp Links", () => {
    it("cleans phone numbers properly", () => {
      expect(cleanPhoneNumber("+34 (91) 234-5678")).toBe("+34912345678");
      expect(cleanPhoneNumber("912 34 56 78")).toBe("912345678");
    });

    it("derives telephone and default Spanish WhatsApp links", () => {
      const contact = {
        phone: "+34 912 345 678",
      };
      const links = deriveLinks(contact, "Taller Sur");

      expect(links.phoneUrl).toBe("tel:+34912345678");
      expect(links.whatsappUrl).toBe(
        "https://wa.me/34912345678?text=" +
          encodeURIComponent("Hola, me gustaría solicitar información o pedir cita en Taller Sur.")
      );
    });

    it("uses separate whatsapp phone and custom whatsapp message when specified", () => {
      const contact = {
        phone: "+34 912 345 678",
        whatsapp: "+34 600 111 222",
        whatsappMessage: "Consulta rápida por WhatsApp",
      };
      const links = deriveLinks(contact, "Taller Sur");

      expect(links.phoneUrl).toBe("tel:+34912345678");
      expect(links.whatsappUrl).toBe(
        "https://wa.me/34600111222?text=" + encodeURIComponent("Consulta rápida por WhatsApp")
      );
    });
  });

  describe("Branding CSS Variables", () => {
    it("generates CSS variable mappings from branding config", () => {
      const branding = {
        primaryColor: "#111111",
        secondaryColor: "#222222",
        accentColor: "#333333",
        backgroundColor: "#444444",
        textColor: "#555555",
      };
      const cssVars = deriveCssVariables(branding);

      expect(cssVars).toEqual({
        "--color-primary": "#111111",
        "--color-secondary": "#222222",
        "--color-accent": "#333333",
        "--color-background": "#444444",
        "--color-text": "#555555",
      });
    });
  });

  describe("SEO Normalization", () => {
    it("derives default SEO values when optional SEO is omitted", () => {
      const parsed = parseConfig(minimalValidConfig);
      expect(parsed.normalizedSeo.title).toBe("Taller Rápido");
      expect(parsed.normalizedSeo.description).toContain("Servicios mecánicos y reparación de vehículos en Taller Rápido");
      expect(parsed.normalizedSeo.keywords).toContain("Taller Rápido");
      expect(parsed.normalizedSeo.ogImage).toBeUndefined();
    });

    it("uses custom SEO values when provided", () => {
      const parsed = parseConfig(fullValidConfig);
      expect(parsed.normalizedSeo.title).toBe("Taller García | Mecánica General Madrid");
      expect(parsed.normalizedSeo.description).toBe(
        "Reparación y mantenimiento integral para su vehículo en Madrid."
      );
      expect(parsed.normalizedSeo.keywords).toEqual(["taller", "madrid", "mecánico"]);
      expect(parsed.normalizedSeo.ogImage).toBe("/assets/og-image.jpg");
      expect(parsed.normalizedSeo.canonicalUrl).toBe("https://garciataller.es");
    });

    it("falls back to slogan for title and logo/hero image for ogImage if SEO block is absent", () => {
      const config = {
        businessName: "AutoTaller",
        slogan: "Expertos en motores",
        logo: "/logo.svg",
        contact: { phone: "123456789" },
      };
      const parsed = parseConfig(config);
      expect(parsed.normalizedSeo.title).toBe("AutoTaller - Expertos en motores");
      expect(parsed.normalizedSeo.ogImage).toBe("/logo.svg");
    });
  });

  describe("File Loading Helper", () => {
    it("loads and parses config from file path", () => {
      const tmpPath = path.join(__dirname, "test-temp-config.json");
      fs.writeFileSync(tmpPath, JSON.stringify(minimalValidConfig), "utf-8");

      try {
        const loaded = loadConfigFile(tmpPath);
        expect(loaded.businessName).toBe("Taller Rápido");
      } finally {
        if (fs.existsSync(tmpPath)) {
          fs.unlinkSync(tmpPath);
        }
      }
    });

    it("throws ConfigParseError when reading non-existent file", () => {
      const nonExistentPath = path.join(__dirname, "non-existent-config.json");
      expect(() => loadConfigFile(nonExistentPath)).toThrow(ConfigParseError);
    });
  });
});
