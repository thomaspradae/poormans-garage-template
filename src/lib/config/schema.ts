import { z } from "zod";

export const BusinessContactSchema = z.object({
  phone: z
    .string({
      message: "Phone number is required",
    })
    .min(1, "Phone number is required"),
  whatsapp: z.string().optional(),
  whatsappMessage: z.string().optional(),
  email: z.string().email("Invalid email format").optional().or(z.literal("")),
  address: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      postalCode: z.string().optional(),
      province: z.string().optional(),
      fullAddress: z.string().optional(),
    })
    .or(z.string())
    .optional(),
  googleMapsUrl: z.string().url("Invalid Google Maps URL").optional().or(z.literal("")),
  openingHours: z
    .array(
      z.object({
        days: z.string(),
        hours: z.string(),
      })
    )
    .optional(),
});

export const BrandingSchema = z.object({
  primaryColor: z.string().default("#1e3a8a"),
  secondaryColor: z.string().default("#3b82f6"),
  accentColor: z.string().default("#f59e0b"),
  backgroundColor: z.string().default("#ffffff"),
  textColor: z.string().default("#1f2937"),
});

export const SeoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  ogImage: z.string().optional(),
  canonicalUrl: z.string().optional(),
});

export const ServiceSchema = z.object({
  id: z.string().optional(),
  title: z
    .string({ message: "Service title is required" })
    .min(1, "Service title is required"),
  description: z.string(),
  icon: z.string().optional(),
  image: z.string().optional(),
  price: z.string().optional(),
});

export const TrustMetricsSchema = z.object({
  rating: z
    .object({
      score: z.number(),
      count: z.number(),
      platform: z.string().optional(),
    })
    .optional(),
  warranty: z.string().optional(),
  certifications: z.array(z.string()).optional(),
  yearsInBusiness: z.number().optional(),
});

export const HeroSchema = z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  ctaText: z.string().optional(),
  image: z.string().optional(),
});

export const AboutSchema = z.object({
  title: z.string().optional(),
  paragraphs: z.array(z.string()).optional(),
  image: z.string().optional(),
});

export const GalleryItemSchema = z.object({
  src: z.string(),
  alt: z.string().optional(),
  caption: z.string().optional(),
});

export const ClientConfigSchema = z.object({
  id: z.string().optional(),
  businessName: z
    .string({
      message: "Business name is required",
    })
    .min(1, "Business name is required"),
  slogan: z.string().optional(),
  description: z.string().optional(),
  logo: z.string().optional(),
  contact: BusinessContactSchema,
  branding: z.preprocess((val) => val ?? {}, BrandingSchema),
  seo: SeoSchema.optional(),
  services: z.array(ServiceSchema).default([]),
  trustMetrics: TrustMetricsSchema.optional(),
  hero: HeroSchema.optional(),
  about: AboutSchema.optional(),
  gallery: z.array(GalleryItemSchema).optional(),
});

export type RawClientConfig = z.input<typeof ClientConfigSchema>;
export type ClientConfig = z.infer<typeof ClientConfigSchema>;
