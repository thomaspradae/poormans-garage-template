import { parseConfig } from "@/lib/config";
import { AutomotiveTemplate } from "@/templates/automotive";

const defaultConfig = {
  businessName: "Taller Mecánico Hermanos García",
  slogan: "Tu taller de confianza en Madrid",
  description: "Especialistas en electromecánica, revisiones y frenos.",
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
    {
      id: "frenos",
      title: "Sistema de Frenos",
      description: "Sustitución de pastillas, discos y líquido de frenos.",
      price: "Desde 59€",
    },
    {
      id: "electromecanica",
      title: "Electromecánica y Diagnosis",
      description: "Diagnosis electrónica multimarca y reparación de averías.",
      price: "Consultar",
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
  },
  about: {
    title: "Sobre Nosotros",
    paragraphs: [
      "Más de 25 años al servicio de nuestros clientes en Madrid.",
      "Contamos con instalaciones equipadas con la última tecnología y un equipo de profesionales altamente cualificados.",
    ],
  },
};

export default function Home() {
  const normalizedConfig = parseConfig(defaultConfig);
  return <AutomotiveTemplate config={normalizedConfig} />;
}
