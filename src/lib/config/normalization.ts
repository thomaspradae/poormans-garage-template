import { BusinessConfig, Address } from "./schema";

// ============================================================================
// Phone Number Normalization
// ============================================================================

/**
 * Normalize a phone number to a standard format.
 * For US numbers without country code, prepend +1.
 * For other numbers starting with 0, try to infer country code.
 */
export function normalizePhone(phone: string | undefined): string | undefined {
  if (!phone) return undefined;

  // Already has + prefix
  if (phone.startsWith("+")) {
    return phone;
  }

  // If it starts with 00, it was cleaned to + already in schema
  // If it starts with 0, assume it needs country code
  // For simplicity, we'll assume US (+1) for numbers starting with 0
  if (phone.startsWith("0")) {
    return `+1${phone.substring(1)}`;
  }

  // If it's 10 digits, assume US
  if (phone.length === 10 && /^\d+$/.test(phone)) {
    return `+1${phone}`;
  }

  // Return as-is (could be international format without +)
  return phone;
}

/**
 * Create a tel: URL from a phone number.
 */
export function createTelLink(phone: string | undefined): string | undefined {
  if (!phone) return undefined;
  const normalized = normalizePhone(phone);
  if (!normalized) return undefined;
  // tel: URLs should use RFC 3966 format - replace + with %2B for the first +
  // Actually, tel: URLs can have + directly
  return `tel:${normalized}`;
}

/**
 * Create a WhatsApp URL from a phone number.
 * WhatsApp requires the number in international format (E.164) without + prefix in the URL.
 */
export function createWhatsAppLink(whatsapp: string | undefined): string | undefined {
  if (!whatsapp) return undefined;
  const normalized = normalizePhone(whatsapp);
  if (!normalized) return undefined;
  // WhatsApp URL uses the number without the + prefix
  const whatsappNumber = normalized.startsWith("+") ? normalized.substring(1) : normalized;
  return `https://wa.me/${whatsappNumber}`;
}

// ============================================================================
// Address Normalization
// ============================================================================

/**
 * Format an address as a single line.
 */
export function formatAddressOneLine(address: Address): string {
  const parts: string[] = [];
  if (address.street) parts.push(address.street);
  if (address.city) parts.push(address.city);
  if (address.state) parts.push(address.state);
  if (address.zipCode) parts.push(address.zipCode);
  if (address.country) parts.push(address.country);
  return parts.join(", ");
}

/**
 * Create a Google Maps URL from an address.
 */
export function createMapsLink(address: Address): string | undefined {
  const parts: string[] = [];
  if (address.street) parts.push(address.street);
  if (address.city) parts.push(address.city);
  if (address.state) parts.push(address.state);
  if (address.zipCode) parts.push(address.zipCode);
  if (address.country) parts.push(address.country);
  
  if (parts.length === 0) return undefined;
  
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts.join(", "))}`;
}

// ============================================================================
// Branding CSS Variables
// ============================================================================

/**
 * Default branding values as CSS custom properties.
 */
export const DEFAULT_BRANDING_CSS = {
  "--color-primary": "#1f2937",
  "--color-secondary": "#3b82f6",
  "--color-background": "#ffffff",
  "--color-foreground": "#171717",
  "--color-accent": "#ef4444",
  "--font-family": "system-ui, -apple-system, sans-serif",
} as const;

/**
 * Convert branding config to CSS custom property declarations.
 * Returns a string suitable for use in a style tag or CSS file.
 */
export function brandingToCssVariables(branding: Partial<BusinessConfig["branding"]>): string {
  const vars: Record<string, string> = {};
  
  // Map branding fields to CSS variables
  if (branding.primaryColor) {
    vars["--color-primary"] = branding.primaryColor;
  }
  if (branding.secondaryColor) {
    vars["--color-secondary"] = branding.secondaryColor;
  }
  if (branding.backgroundColor) {
    vars["--color-background"] = branding.backgroundColor;
  }
  if (branding.foregroundColor) {
    vars["--color-foreground"] = branding.foregroundColor;
  }
  if (branding.accentColor) {
    vars["--color-accent"] = branding.accentColor;
  }
  if (branding.fontFamily) {
    vars["--font-family"] = branding.fontFamily;
  }
  
  // Build CSS variable declarations
  const declarations: string[] = [];
  for (const [key, value] of Object.entries(vars)) {
    declarations.push(`${key}: ${value};`);
  }
  
  return declarations.join(" ");
}

/**
 * Get CSS variable values as a React-style object.
 * Useful for inline styles or passing to components.
 */
export function brandingToStyleObject(branding: Partial<BusinessConfig["branding"]>): Record<string, string> {
  const result: Record<string, string> = {};
  
  if (branding.primaryColor) {
    result["--color-primary"] = branding.primaryColor;
  }
  if (branding.secondaryColor) {
    result["--color-secondary"] = branding.secondaryColor;
  }
  if (branding.backgroundColor) {
    result["--color-background"] = branding.backgroundColor;
  }
  if (branding.foregroundColor) {
    result["--color-foreground"] = branding.foregroundColor;
  }
  if (branding.accentColor) {
    result["--color-accent"] = branding.accentColor;
  }
  if (branding.fontFamily) {
    result["--font-family"] = branding.fontFamily;
  }
  
  return result;
}

// ============================================================================
// SEO Normalization
// ============================================================================

/**
 * Default SEO values.
 */
export const DEFAULT_SEO = {
  title: "Garage Website",
  description: "Professional automotive services",
  ogType: "website",
  twitterCard: "summary_large_image",
} as const;

/**
 * Normalize SEO configuration with fallbacks from business config.
 */
export function normalizeSeo(
  seo: Partial<BusinessConfig["seo"]>,
  businessName: string,
  tagline?: string
): Required<BusinessConfig["seo"]> {
  const title = seo.title ?? businessName;
  const description = seo.description ?? tagline ?? `${businessName} - Professional automotive services`;
  
  return {
    title,
    description,
    keywords: seo.keywords ?? [],
    ogImage: seo.ogImage,
    ogType: seo.ogType ?? DEFAULT_SEO.ogType,
    twitterCard: seo.twitterCard ?? DEFAULT_SEO.twitterCard,
    canonicalUrl: seo.canonicalUrl,
  };
}

/**
 * Create full page title with site name.
 */
export function createPageTitle(pageTitle: string, siteTitle: string): string {
  if (!pageTitle) return siteTitle;
  return `${pageTitle} | ${siteTitle}`;
}

// ============================================================================
// Full Configuration Normalization
// ============================================================================

/**
 * Normalize the entire business configuration.
 * This applies all derived values and ensures consistent formatting.
 */
export function normalizeConfig(config: BusinessConfig): BusinessConfig & {
  links: {
    tel: string | undefined;
    whatsapp: string | undefined;
    maps: string | undefined;
  };
  seo: Required<BusinessConfig["seo"]>;
  brandingCss: string;
} {
  const telLink = createTelLink(config.phone);
  const whatsappLink = createWhatsAppLink(config.whatsapp);
  const mapsLink = createMapsLink(config.address);
  
  const seo = normalizeSeo(config.seo, config.businessName, config.tagline);
  const brandingCss = brandingToCssVariables(config.branding);
  
  return {
    ...config,
    links: {
      tel: telLink,
      whatsapp: whatsappLink,
      maps: mapsLink,
    },
    seo,
    brandingCss,
  };
}

/**
 * Type for the normalized configuration with derived values.
 */
export type NormalizedConfig = ReturnType<typeof normalizeConfig>;
