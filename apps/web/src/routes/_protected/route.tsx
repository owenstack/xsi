import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { getSession } from "@/lib/auth-client";

export const Route = createFileRoute("/_protected")({
  component: RouteComponent,
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    if (!session.data) {
      throw redirect({
        to: "/login",
        search: { next: location.href },
      });
    }
    return {
      session: session.data,
    };
  },
});

function RouteComponent() {
  return <Outlet />;
}
