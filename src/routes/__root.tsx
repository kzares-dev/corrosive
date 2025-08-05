import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import TanStackQueryLayout from '@/integrations/tanstack-query/layout'
import appCss from '../styles.css?url'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, type AuthContext } from '@/lib/auth.tsx'

interface MyRouterContext {
  queryClient: QueryClient,
  auth: AuthContext
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Corrosive',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
})

const queryClient = new QueryClient();

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeadContent />

      <main className='w-full min-h-[100vh]'>
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            {children}
            <TanStackQueryLayout />
            <Scripts />
          </QueryClientProvider>
        </AuthProvider>

      </main>
    </>
  )
}
