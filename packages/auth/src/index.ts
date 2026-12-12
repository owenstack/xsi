import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import type { Database } from "@xsi/db";
import * as schema from "@xsi/db/schema/auth";
import { betterAuth } from "better-auth";
import { organization, magicLink, admin } from "better-auth/plugins";
import { sendMagicLink } from "@xsi/emails";

export type AuthConfig = {
  BETTER_AUTH_URL: string;
  BETTER_AUTH_SECRET: string;
  CORS_ORIGIN: string;
  RESEND_API_KEY: string;
};

export function createAuth(
  env: AuthConfig,
  database: Database,
  desktopOrigins: readonly string[] = [],
) {
  return betterAuth({
    database: drizzleAdapter(database, {
      provider: "sqlite",
      schema,
    }),
    trustedOrigins: [env.CORS_ORIGIN, ...desktopOrigins],
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    advanced: {
      defaultCookieAttributes: {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      },
    },
    plugins: [
      organization(),
      admin(),
      magicLink({
        sendMagicLink: async ({ email, url }) => {
          await sendMagicLink({
            apiKey: env.RESEND_API_KEY,
            props: {
              email,
              url,
            },
          });
        },
      }),
    ],
  });
}

export type Session = ReturnType<typeof createAuth>["$Infer"]["Session"];
