import fs from "fs";
import { ZodError } from "zod";
import { ClientConfigSchema } from "./schema";
import { normalizeConfig, NormalizedClientConfig } from "./normalization";

export * from "./schema";
export * from "./normalization";

export class ConfigParseError extends Error {
  constructor(message: string, public readonly details?: ZodError) {
    super(message);
    this.name = "ConfigParseError";
  }
}

/**
 * Format Zod errors into clear, developer-friendly messages.
 */
export function formatZodError(error: ZodError): string {
  const issues = error.issues.map((issue) => {
    const path = issue.path.join(".") || "root";
    return `  - ${path}: ${issue.message}`;
  });
  return `Invalid client configuration:\n${issues.join("\n")}`;
}

/**
 * Parses raw JSON string or Javascript object against ClientConfigSchema and normalizes it.
 */
export function parseConfig(input: unknown): NormalizedClientConfig {
  let parsedInput = input;

  if (typeof input === "string") {
    try {
      parsedInput = JSON.parse(input);
    } catch (e) {
      throw new ConfigParseError(
        `Failed to parse configuration JSON: ${e instanceof Error ? e.message : String(e)}`
      );
    }
  }

  const result = ClientConfigSchema.safeParse(parsedInput);
  if (!result.success) {
    const formattedMessage = formatZodError(result.error);
    throw new ConfigParseError(formattedMessage, result.error);
  }

  return normalizeConfig(result.data);
}

/**
 * Loads and parses client configuration from a file path (Node environment).
 */
export function loadConfigFile(filePath: string): NormalizedClientConfig {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return parseConfig(content);
  } catch (error) {
    if (error instanceof ConfigParseError) {
      throw error;
    }
    throw new ConfigParseError(
      `Failed to read configuration file at '${filePath}': ${
        error instanceof Error ? error.message : String(error)
      }`
    );
  }
}
