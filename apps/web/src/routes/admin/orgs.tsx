import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/orgs")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/admin/orgs"!</div>;
}
