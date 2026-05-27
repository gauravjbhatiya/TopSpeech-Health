function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  isDev: process.env.NODE_ENV === "development",
  isProd: process.env.NODE_ENV === "production",
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME ?? "Top Speech",
    description:
      process.env.NEXT_PUBLIC_APP_DESCRIPTION ??
      "Speech therapy practice — calm, guided lessons on any device.",
    url: appUrl,
  },
  server: {
    apiSecretKey: process.env.API_SECRET_KEY,
  },
} as const;

export function getServerSecret(name: "API_SECRET_KEY"): string {
  const map = {
    API_SECRET_KEY: process.env.API_SECRET_KEY,
  } as const;
  return requireEnv(name, map[name]);
}
