import { createFileRoute, redirect } from "@tanstack/react-router";
import { organization } from "@/lib/auth-client";

export const Route = createFileRoute("/_protected/$slug")({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const { session } = context;
    if (!session.session.activeOrganizationId) {
      throw redirect({
        to: "/",
        search: { type: "no_active_org" },
      });
    }
    const org = await organization.getOrganization({
      query: {
        organizationId: session.session.activeOrganizationId,
      },
    });
    if (!org.data) {
      throw redirect({
        to: "/",
        search: { type: "invalid_active_org" },
      });
    }
    return {
      organization: org.data,
    };
  },
});

function RouteComponent() {
  return <div>Hello "/_protected/$slug"!</div>;
}
