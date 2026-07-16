import { z } from "zod";

const optionalString = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value : undefined))
  .optional();

const booleanFromEnv = z.preprocess(
  (value) => {
    if (typeof value === "boolean") {
      return value;
    }

    if (typeof value !== "string") {
      return false;
    }

    return ["1", "true", "yes", "on"].includes(value.trim().toLowerCase());
  },
  z.boolean(),
).default(false);

const integerFromEnv = (fallback: number) =>
  z.preprocess(
    (value) => {
      if (typeof value === "number" && Number.isInteger(value)) {
        return value;
      }

      if (typeof value === "string" && /^\d+$/.test(value.trim())) {
        return Number(value);
      }

      return fallback;
    },
    z.number().int().positive(),
  ).default(fallback);

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    NEXT_PUBLIC_SITE_URL: z.string().url().default("https://esmarinesurvey.com"),
    BUSINESS_TIMEZONE: z.string().trim().min(1).default("America/New_York"),
    DATABASE_URL: optionalString,
    SMTP_HOST: optionalString,
    SMTP_PORT: integerFromEnv(587),
    SMTP_SECURE: booleanFromEnv,
    SMTP_USER: optionalString,
    SMTP_PASSWORD: optionalString,
    SMTP_FROM_EMAIL: optionalString,
    SMTP_FROM_NAME: z.string().trim().min(1).default("ESMARINE"),
    ENQUIRY_NOTIFICATION_EMAIL: optionalString,
    WHATSAPP_ENABLED: booleanFromEnv,
    WHATSAPP_GRAPH_API_VERSION: optionalString,
    WHATSAPP_ACCESS_TOKEN: optionalString,
    WHATSAPP_PHONE_NUMBER_ID: optionalString,
    WHATSAPP_BUSINESS_ACCOUNT_ID: optionalString,
    WHATSAPP_NOTIFICATION_TO: optionalString,
    WHATSAPP_TEMPLATE_NAME: optionalString,
    WHATSAPP_TEMPLATE_LANGUAGE: z.string().trim().min(1).default("en"),
    TURNSTILE_ENABLED: booleanFromEnv,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: optionalString,
    TURNSTILE_SECRET_KEY: optionalString,
    RATE_LIMIT_WINDOW_SECONDS: integerFromEnv(900),
    RATE_LIMIT_MAX_REQUESTS: integerFromEnv(5),
    NEXT_PUBLIC_GA_MEASUREMENT_ID: optionalString,
  })
  .superRefine((env, ctx) => {
    const requiredInProduction: Array<keyof typeof env> = [
      "DATABASE_URL",
      "SMTP_HOST",
      "SMTP_USER",
      "SMTP_PASSWORD",
      "SMTP_FROM_EMAIL",
      "ENQUIRY_NOTIFICATION_EMAIL",
    ];

    if (env.NODE_ENV === "production") {
      for (const key of requiredInProduction) {
        if (!env[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: `${key} is required in production.`,
          });
        }
      }
    }

    if (env.WHATSAPP_ENABLED) {
      for (const key of [
        "WHATSAPP_GRAPH_API_VERSION",
        "WHATSAPP_ACCESS_TOKEN",
        "WHATSAPP_PHONE_NUMBER_ID",
        "WHATSAPP_NOTIFICATION_TO",
        "WHATSAPP_TEMPLATE_NAME",
      ] as const) {
        if (!env[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: `${key} is required when WHATSAPP_ENABLED=true.`,
          });
        }
      }
    }

    if (env.TURNSTILE_ENABLED) {
      for (const key of ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"] as const) {
        if (!env[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: `${key} is required when TURNSTILE_ENABLED=true.`,
          });
        }
      }
    }
  });

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | undefined;

export function parseServerEnv(input: NodeJS.ProcessEnv = process.env): ServerEnv {
  return envSchema.parse(input);
}

export function getServerEnv(): ServerEnv {
  cachedEnv ??= parseServerEnv(process.env);
  return cachedEnv;
}

export function resetEnvCacheForTests() {
  cachedEnv = undefined;
}
