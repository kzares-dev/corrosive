import { useAuth } from '@/lib/auth'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(root)/forums/joined')({
  component: RouteComponent,
})

function RouteComponent() {
  const auth = useAuth()
  console.log(auth.isAuthenticated)
  return <div>
  </div>
}
