import { z } from "zod";

// ============================================================================
// Base Schemas
// ============================================================================

/**
 * A non-empty string that will be trimmed.
 */
export const nonEmptyString = z
  .string()
  .min(1, "String must not be empty")
  .transform((s) => s.trim());

/**
 * A string that may be empty or undefined, but if present will be trimmed.
 * Empty strings are converted to undefined.
 */
export const optionalNonEmptyString = z
  .union([z.string(), z.null, z.undefined])
  .transform((s) => {
    if (s === null || s === undefined) return undefined;
    const trimmed = s.trim();
    return trimmed === "" ? undefined : trimmed;
  });

/**
 * A URL string that must be a valid HTTP/HTTPS URL.
 */
export const urlString = z
  .string()
  .min(1, "URL must not be empty")
  .url("Invalid URL format")
  .transform((s) => s.trim());

/**
 * An optional URL string.
 */
export const optionalUrlString = z
  .union([z.string().url(), z.null, z.undefined])
  .transform((s) => {
    if (s === null || s === undefined) return undefined;
    const trimmed = s.trim();
    return trimmed === "" ? undefined : trimmed;
  });

// ============================================================================
// Contact Schemas
// ============================================================================

/**
 * Phone number schema - accepts various formats, normalizes to E.164-ish.
 * We don't enforce strict E.164 validation since business phones may have
 * extensions, but we do clean common formats.
 */
export const phoneSchema = z
  .union([z.string(), z.null, z.undefined])
  .min(1, "Phone number must not be empty")
  .transform((s) => {
    if (s === null || s === undefined) return undefined;
    // Remove all non-digit characters except leading +
    const cleaned = s.replace(/[^\d+]/g, "");
    // If it starts with 00, replace with +
    if (cleaned.startsWith("00")) {
      return `+${cleaned.substring(2)}`;
    }
    // If it starts with 0 and doesn't have a +, assume local and add country code placeholder
    // This will be handled by the normalization function
    return cleaned;
  })
  .transform((s) => (s === null || s === "" || s === undefined) ? undefined : s);

export const optionalPhoneSchema = phoneSchema;

/**
 * WhatsApp number schema - same as phone but explicitly for WhatsApp.
 */
export const whatsappSchema = phoneSchema;
export const optionalWhatsappSchema = whatsappSchema;

/**
 * Email schema with basic validation.
 */
export const emailSchema = z
  .union([z.string(), z.null, z.undefined])
  .min(1, "Email must not be empty")
  .email("Invalid email format")
  .transform((s) => {
    if (s === null || s === undefined) return undefined;
    return s.trim().toLowerCase();
  })
  .transform((s) => (s === null || s === "" || s === undefined) ? undefined : s);

export const optionalEmailSchema = emailSchema;

// ============================================================================
// Address Schema
// ============================================================================

export const addressSchema = z.object({
  street: optionalNonEmptyString,
  city: optionalNonEmptyString,
  state: optionalNonEmptyString,
  zipCode: optionalNonEmptyString,
  country: optionalNonEmptyString.default("US"),
});

// ============================================================================
// Social Media Schemas
// ============================================================================

export const socialMediaSchema = z.object({
  facebook: optionalUrlString,
  instagram: optionalUrlString,
  twitter: optionalUrlString,
  youtube: optionalUrlString,
  tiktok: optionalUrlString,
});

// ============================================================================
// Business Hours Schema
// ============================================================================

export const timeSlotSchema = z.object({
  open: z.string().min(1, "Open time must not be empty").transform((s) => s.trim()),
  close: z.string().min(1, "Close time must not be empty").transform((s) => s.trim()),
});

export const dayHoursSchema = z.object({
  day: nonEmptyString,
  isOpen: z.boolean().default(true),
  slots: z.array(timeSlotSchema).default([]),
});

export const businessHoursSchema = z.array(dayHoursSchema);

// ============================================================================
// Gallery / Images Schema
// ============================================================================

export const imageAssetSchema = z.object({
  src: urlString,
  alt: nonEmptyString,
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

export const gallerySchema = z.array(imageAssetSchema);

// ============================================================================
// Service Schema
// ============================================================================

export const serviceSchema = z.object({
  id: nonEmptyString,
  name: nonEmptyString,
  description: optionalNonEmptyString,
  price: optionalNonEmptyString,
  icon: optionalNonEmptyString,
});

export const servicesSchema = z.array(serviceSchema);

// ============================================================================
// Rating/Warranty Schema
// ============================================================================

export const ratingSchema = z.object({
  value: z.number().min(0).max(5).default(5),
  count: z.number().int().min(0).default(0),
  source: optionalNonEmptyString,
  sourceUrl: optionalUrlString,
});

export const warrantySchema = z.object({
  enabled: z.boolean().default(false),
  text: optionalNonEmptyString,
  details: optionalNonEmptyString,
});

// ============================================================================
// SEO Schema
// ============================================================================

export const seoSchema = z.object({
  title: optionalNonEmptyString,
  description: optionalNonEmptyString,
  keywords: z.array(nonEmptyString).default([]),
  ogImage: optionalUrlString,
  ogType: optionalNonEmptyString.default("website"),
  twitterCard: optionalNonEmptyString.default("summary_large_image"),
  canonicalUrl: optionalUrlString,
});

// ============================================================================
// Branding Schema
// ============================================================================

export const brandingSchema = z.object({
  primaryColor: optionalNonEmptyString,
  secondaryColor: optionalNonEmptyString,
  backgroundColor: optionalNonEmptyString,
  foregroundColor: optionalNonEmptyString,
  accentColor: optionalNonEmptyString,
  fontFamily: optionalNonEmptyString,
});

// ============================================================================
// Main Business Configuration Schema
// ============================================================================

export const businessConfigSchema = z.object({
  // Core identity
  businessName: nonEmptyString,
  tagline: optionalNonEmptyString,
  logo: optionalUrlString,
  logoAlt: optionalNonEmptyString,
  
  // Contact
  phone: optionalPhoneSchema,
  whatsapp: optionalWhatsappSchema,
  email: optionalEmailSchema,
  
  // Address
  address: addressSchema.default({
    street: undefined,
    city: undefined,
    state: undefined,
    zipCode: undefined,
    country: undefined, // will default to "US" via country field's default
  }),
  
  // Social
  social: socialMediaSchema.default({
    facebook: undefined,
    instagram: undefined,
    twitter: undefined,
    youtube: undefined,
    tiktok: undefined,
  }),
  
  // Business info
  businessType: optionalNonEmptyString.default("Automotive Garage"),
  establishedYear: z.number().int().positive().optional(),
  licenseNumber: optionalNonEmptyString,
  
  // Hours
  hours: businessHoursSchema.default([]),
  
  // Services
  services: servicesSchema.default([]),
  
  // Gallery
  gallery: gallerySchema.default([]),
  
  // About
  aboutTitle: optionalNonEmptyString,
  aboutText: optionalNonEmptyString,
  aboutImage: optionalUrlString,
  
  // Trust signals
  rating: ratingSchema.default({
    value: 5,
    count: 0,
    source: undefined,
    sourceUrl: undefined,
  }),
  warranty: warrantySchema.default({
    enabled: false,
    text: undefined,
    details: undefined,
  }),
  
  // Branding
  branding: brandingSchema.default({
    primaryColor: undefined,
    secondaryColor: undefined,
    backgroundColor: undefined,
    foregroundColor: undefined,
    accentColor: undefined,
    fontFamily: undefined,
  }),
  
  // SEO
  seo: seoSchema.default({
    title: undefined,
    description: undefined,
    keywords: [], // default is [] but we can set undefined and let schema default kick in
    ogImage: undefined,
    ogType: undefined, // will default to "website"
    twitterCard: undefined, // will default to "summary_large_image"
    canonicalUrl: undefined,
  }),
  
  // Metadata
  version: z.string().default("1.0"),
  updatedAt: z.string().datetime().optional(),
});

// ============================================================================
// Type Exports
// ============================================================================

export type BusinessConfig = z.infer<typeof businessConfigSchema>;
export type Address = z.infer<typeof addressSchema>;
export type SocialMedia = z.infer<typeof socialMediaSchema>;
export type TimeSlot = z.infer<typeof timeSlotSchema>;
export type DayHours = z.infer<typeof dayHoursSchema>;
export type BusinessHours = z.infer<typeof businessHoursSchema>;
export type ImageAsset = z.infer<typeof imageAssetSchema>;
export type Gallery = z.infer<typeof gallerySchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Services = z.infer<typeof servicesSchema>;
export type Rating = z.infer<typeof ratingSchema>;
export type Warranty = z.infer<typeof warrantySchema>;
export type SEO = z.infer<typeof seoSchema>;
export type Branding = z.infer<typeof brandingSchema>;

