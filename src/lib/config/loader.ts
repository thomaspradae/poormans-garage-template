import { z } from "zod";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { businessConfigSchema, BusinessConfig } from "./schema";
import { normalizeConfig, NormalizedConfig } from "./normalization";

// ============================================================================
// JSON Loading
// ============================================================================

/**
 * Parse a JSON string safely with Zod validation.
 * Throws a detailed error if validation fails.
 */
export function parseConfigJson(jsonString: string): BusinessConfig {
  try {
    const raw = JSON.parse(jsonString);
    return businessConfigSchema.parse(raw);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON syntax: ${error.message}`);
    }
    if (error instanceof z.ZodError) {
      // Format Zod errors nicely
      const errorMessages = error.errors.map((e) => {
        const path = e.path.length > 0 ? ` at "${e.path.join(".")}"` : "";
        return `- ${e.message}${path}`;
      });
      throw new Error(`Configuration validation failed:\n${errorMessages.join("\n")}`);
    }
    throw error;
  }
}

/**
 * Load and parse a configuration file from disk.
 * Supports both relative and absolute paths.
 */
export async function loadConfigFromFile(filePath: string): Promise<BusinessConfig> {
  try {
    const content = await readFile(filePath, "utf-8");
    return parseConfigJson(content);
  } catch (error) {
    if (error instanceof Error && error.message.includes("ENOENT")) {
      throw new Error(`Configuration file not found: ${filePath}`);
    }
    throw error;
  }
}

/**
 * Load configuration from a file path, with optional fallback.
 * Returns normalized config with derived values.
 */
export async function loadAndNormalizeConfig(
  filePath: string,
  fallback?: BusinessConfig
): Promise<NormalizedConfig> {
  try {
    const config = await loadConfigFromFile(filePath);
    return normalizeConfig(config);
  } catch (error) {
    if (fallback) {
      return normalizeConfig(fallback);
    }
    throw error;
  }
}

// ============================================================================
// Import for ESM
// ============================================================================

import { z } from "zod";
