import ActiveForums from '@/components/active-forums'
import { Outlet, createFileRoute } from '@tanstack/react-router'


function LayoutComponent() {
  return (
    <div className='flex flex-row h-screen w-full flex-1  justify-between w-full rounded-xl overflow-hidden'>
      <ActiveForums />
      <div className='p-4 flex-1 bg-sidebar flex-1'>
        <Outlet />
      </div>
    </div>
  )
}

export const Route = createFileRoute('/(root)/forums')({
  component: LayoutComponent,
})