import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from '@/lib/auth'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod';
import { useForm } from '@tanstack/react-form'
import { Loader2 } from 'lucide-react'

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate();
  const auth = useAuth();

  const loginMutation = useMutation({
    mutationFn: auth.login,
    onSuccess: () => {
      console.log('mutation success')
      navigate({ to: '/forums/joined' })
    },
    onError: () => {
      console.log('an error ocurred')
    }
  })

  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6, 'Password should be at least 6 characters'),
  })

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    onSubmit: async ({ formApi, value }) => {
      loginMutation.mutate(value)
    },

    validators: {
      onChange: schema,
    },
  })
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className={cn("flex flex-col gap-6")} >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your email below to login to your account
        </p>
      </div>
      <div className="grid gap-6">
        <form.Field
          name='email'
          children={(field) => (
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                className='border border-foreground/10 shadow-none border '
                name='email'
                value={field.state.value}
                type='email'
                onBlur={field.handleBlur}
                onChange={(e) => {
                  field.handleChange(e.target.value)
                }}
                required
              />
              {!field.state.meta.isValid && (
                <Label className='text-destructive/50 text-xs' role="alert">{field.state.meta.errors[0]?.message}</Label>
              )}
            </div>
          )}
        />

        <form.Field
          name='password'
          children={(field) => (
            <div className="grid gap-3">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                className='border border-foreground/10'
                name='password'
                value={field.state.value}
                type='password'
                onBlur={field.handleBlur}
                onChange={(e) => {
                  field.handleChange(e.target.value)
                }}
                required
              />
              {!field.state.meta.isValid && (
                <Label className='text-destructive/50 text-xs' role="alert">{field.state.meta.errors[0]?.message}</Label>
              )}
            </div>
          )}
        />

        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit]) => (
            <Button type="submit" disabled={!canSubmit || loginMutation.isPending} className="w-full">
              {loginMutation.isPending && <Loader2 className='animate-spin' />}
              Login
            </Button>
          )}
        />
      </div>
      <div className="text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link to={'/auth/signup'} className='underline underline-offset-4'>
          Sign up
        </Link>
      </div>
    </form>
  )
}
