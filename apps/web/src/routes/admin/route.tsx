import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getSession } from "@/lib/auth-client";
import { SidebarProvider, SidebarInset } from "@xsi/ui/components/sidebar";
import {AppSidebar} from '@/components/sidebar'
import { Header } from "@/components/header";

export const Route = createFileRoute("/admin")({
  component: RouteComponent,
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    if (session.data?.user.role !== "admin") {
      throw redirect({
        to: "/login",
        search: {
          next: location.pathname,
        },
      });
    }
  },
});

function RouteComponent() {
  return (
    <SidebarProvider>
      <AppSidebar role='admin' />
      <SidebarInset>
        <Header />
        <div className='flex flex-1 flex-col gap-4 p-4'>
        <Outlet /></div>
      </SidebarInset>
    </SidebarProvider>
  );
}
