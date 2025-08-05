import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/lib/auth'


export const Route = createFileRoute('/auth/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const auth = useAuth();

  const signUpMutation = useMutation({
    mutationFn: auth.register,
    onSuccess: async () => {
      console.log('mutation success')
      await auth.refreshUser().then(() => {
        console.log({user: auth.user, isAuthent: auth.isAuthenticated})
        navigate({ to: '/forums/joined', replace:true })
      })
      
    },
    onError: () => {
      console.log('an error ocurred')
    }
  })

  const schema = z.object({
    email: z.string().email(),
    username: z.string().min(4, 'Username should be at least 4 characters'),
    password: z.string().min(6, 'Password should be at least 6 characters'),
  })

  const form = useForm({
    defaultValues: {
      email: '',
      username: '',
      password: '',
    },
    onSubmit: async ({ formApi, value }) => {
      console.log({ value });
      signUpMutation.mutate(value)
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
      className={cn("flex flex-col gap-6")}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Create an account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Set your personal data to create a profile
        </p>
      </div>
      <div className="grid gap-6">

        <form.Field
          name='username'
          children={(field) => {
            console.log(field.state.meta.errors)
            return (
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input
                  className='border border-foreground/10 shadow-none border border-foreground/10 '
                  name='username'
                  value={field.state.value}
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
            )
          }}
        />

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
            <Button type="submit" disabled={!canSubmit} className="w-full">
              { }
              SignUp
            </Button>
          )}
        />


      </div>
      <div className="text-center text-sm">
        Alredy have an account?{" "}
        <Link className='underline underline-offset-4' to={'/auth/login'}>
          Login
        </Link>
      </div>
    </form>
  )
}
