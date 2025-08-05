import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { GalleryVerticalEnd } from 'lucide-react'
import placeholder from '../../../public/placeholder.svg'
import { z } from 'zod';

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
const fallback = '/forums/joined' as const;

export const Route = createFileRoute('/auth')({
  validateSearch: z.object({
    redirect: z.string().optional().catch(''),
  }),
  component: RouteComponent,
  beforeLoad: ({ context, search }) => {
    console.log('loading');
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect || fallback })
    }
  },
})


function RouteComponent() {
  return <div className="grid bg-background min-h-svh lg:grid-cols-2">
    <div className="flex flex-col gap-4 p-6 md:p-10">
      <div className="flex justify-center gap-2 md:justify-start">
        <a href="#" className="flex items-center gap-2 font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Corrosive
        </a>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-xs">
          <Outlet />
        </div>
      </div>
    </div>
    <div className="bg-muted relative hidden lg:block">
      <img
        src={placeholder}
        alt="Image"
        className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
      />
    </div>
  </div>
}
