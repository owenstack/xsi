import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/$slug/buy')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/$slug/buy"!</div>
}
