import { ClientConfig } from "./schema";

export interface DerivedLinks {
  phoneUrl: string;
  whatsappUrl: string;
}

export interface DerivedCssVariables {
  [key: string]: string;
}

export interface NormalizedSeo {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface NormalizedClientConfig extends ClientConfig {
  links: DerivedLinks;
  cssVariables: DerivedCssVariables;
  normalizedSeo: NormalizedSeo;
}

/**
 * Strips non-digit characters except leading plus if present.
 */
export function cleanPhoneNumber(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

/**
 * Derives telephone tel: URL and WhatsApp URL with custom/default Spanish message.
 */
export function deriveLinks(contact: ClientConfig["contact"], businessName: string): DerivedLinks {
  const cleanPhone = cleanPhoneNumber(contact.phone);
  const phoneUrl = `tel:${cleanPhone}`;

  const waRaw = contact.whatsapp || contact.phone;
  const waClean = cleanPhoneNumber(waRaw).replace(/^\+/, "");

  const defaultMsg = `Hola, me gustaría solicitar información o pedir cita en ${businessName}.`;
  const message = contact.whatsappMessage || defaultMsg;
  const whatsappUrl = `https://wa.me/${waClean}?text=${encodeURIComponent(message)}`;

  return {
    phoneUrl,
    whatsappUrl,
  };
}

/**
 * Derives CSS variable key-value record for client branding.
 */
export function deriveCssVariables(branding: ClientConfig["branding"]): DerivedCssVariables {
  return {
    "--color-primary": branding.primaryColor,
    "--color-secondary": branding.secondaryColor,
    "--color-accent": branding.accentColor,
    "--color-background": branding.backgroundColor,
    "--color-text": branding.textColor,
  };
}

/**
 * Derives normalized SEO values with fallback defaults.
 */
export function normalizeSeo(
  config: ClientConfig
): NormalizedSeo {
  const defaultTitle = config.slogan
    ? `${config.businessName} - ${config.slogan}`
    : config.businessName;

  const defaultDescription =
    config.description ||
    `Servicios mecánicos y reparación de vehículos en ${config.businessName}. Contacta con nosotros.`;

  return {
    title: config.seo?.title || defaultTitle,
    description: config.seo?.description || defaultDescription,
    keywords: config.seo?.keywords || ["taller mecánico", "reparación de coches", config.businessName],
    ogImage: config.seo?.ogImage || config.logo || config.hero?.image,
    canonicalUrl: config.seo?.canonicalUrl,
  };
}

/**
 * Normalizes validated ClientConfig by appending derived helper properties.
 */
export function normalizeConfig(config: ClientConfig): NormalizedClientConfig {
  const links = deriveLinks(config.contact, config.businessName);
  const cssVariables = deriveCssVariables(config.branding);
  const normalizedSeo = normalizeSeo(config);

  return {
    ...config,
    links,
    cssVariables,
    normalizedSeo,
  };
}
