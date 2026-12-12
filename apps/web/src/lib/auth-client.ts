import { createAuthClient } from "better-auth/react";
import { organizationClient, magicLinkClient, adminClient } from "better-auth/client/plugins";
import { ENV } from "../env.public";

export const { getSession, useSession, organization, signIn, signOut } = createAuthClient({
  baseURL: ENV.VITE_SERVER_URL,
  plugins: [organizationClient(), magicLinkClient(), adminClient()],
});
