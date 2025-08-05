import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(root)/forums/create')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/forums/create"!</div>
}
