import type { Session } from "@xsi/auth";
import type { Database } from "@xsi/db";

export type Context = {
  session: Session | null;
  db: Database;
};
