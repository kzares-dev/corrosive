import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@radix-ui/react-separator'
import { SidebarProvider } from '@/components/ui/sidebar.tsx'
import { MainSidebar } from '@/components/main-sidebar.tsx'

export const Route = createFileRoute('/(root)')({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    if (context.auth.isAuthenticated) return

    // double checking  if user is authenticated on the server
    // This piece of code is mandatory for a bug related to redirecting from auth
    // beside that increase the auth robustness 
    const user = await context.auth.getUser();
    if (user) {
      context.auth.setUser(user);
      context.auth.setIsAuthenticated(true);
      return;
    }

    throw redirect({ to: '/auth/login' })
  },
})

function RouteComponent() {
  return <SidebarProvider>
    <MainSidebar />
    <SidebarInset className='bg-background rounded-xl overflow-hidden max-h-[98vh]'>
      <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-foreground/20 p-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb className=''>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink href="#">All Inboxes</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem>
              <BreadcrumbPage>Inbox</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
      <div className='p-3'>
        <Outlet />
      </div>
    </SidebarInset>
  </SidebarProvider>
}
