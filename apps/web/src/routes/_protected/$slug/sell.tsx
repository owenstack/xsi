import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/$slug/sell')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/$slug/sell"!</div>
}
