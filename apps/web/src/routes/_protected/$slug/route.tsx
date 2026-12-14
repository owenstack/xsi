import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { organization } from "@/lib/auth-client";
import {Header} from '@/components/header'
import {AppSidebar} from '@/components/sidebar'
import {SidebarProvider, SidebarInset} from '@xsi/ui/components/sidebar'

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
  const {organization} = Route.useRouteContext()
  return (
    <SidebarProvider>
      <AppSidebar role='user' orgSlug={organization.slug} />
      <SidebarInset>
        <Header />
        <div className='flex flex-1 flex-col gap-4 p-4'>
        <Outlet /></div>
      </SidebarInset>
    </SidebarProvider>
  )
}
