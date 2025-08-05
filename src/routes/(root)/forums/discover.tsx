import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(root)/forums/discover')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/forums/discover"!</div>
}
