import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FieldError, Label, TextInput } from '@/components/ui/field'
import { Logo } from '@/components/layout/Logo'
import { IMAGES } from '@/lib/constants'
import { canUsePreviewAdmin } from '@/lib/data/api'
import { useAuth } from '@/lib/auth'
import { isSupabaseConfigured } from '@/lib/supabase'
import { loginSchema } from '@/lib/validations'
import type { z } from 'zod'

type Values = z.infer<typeof loginSchema>

export default function LoginPage() {
  const { profile, signIn, enterPreview } = useAuth()
  const navigate = useNavigate()
  const form = useForm<Values>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } })

  if (profile) return <Navigate to="/admin" replace />

  async function onSubmit(values: Values) {
    const message = await signIn(values.email, values.password)
    if (message) form.setError('root', { message })
    else navigate('/admin')
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={IMAGES.library} alt="University library" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/65" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="font-heading text-3xl font-semibold">Staff dashboard</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/80">Manage enquiries, courses and verified university partnerships. Students never see this area.</p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-surface px-4 py-12">
        <div className="w-full max-w-md">
          <Logo />
          <h1 className="mt-8 font-heading text-3xl font-semibold text-navy">Admin login</h1>
          <p className="mt-2 text-sm leading-6 text-muted">Use the staff account created in Supabase Authentication. Passwords are never stored by this website.</p>
          {isSupabaseConfigured() ? (
            <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div>
                <Label htmlFor="admin-email" required>Email</Label>
                <TextInput id="admin-email" type="email" autoComplete="username" {...form.register('email')} />
                <FieldError message={form.formState.errors.email?.message} />
              </div>
              <div>
                <Label htmlFor="admin-password" required>Password</Label>
                <TextInput id="admin-password" type="password" autoComplete="current-password" {...form.register('password')} />
                <FieldError message={form.formState.errors.password?.message} />
              </div>
              {form.formState.errors.root ? <p className="text-sm text-danger" role="alert">{form.formState.errors.root.message}</p> : null}
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>Sign in</Button>
            </form>
          ) : (
            <div className="mt-6 rounded-2xl border border-line bg-white p-4 text-sm leading-6 text-muted">
              Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`, then create the first staff user in Supabase. That first profile becomes the admin.
            </div>
          )}
          {canUsePreviewAdmin() ? (
            <Button
              type="button"
              variant="outline"
              className="mt-3 w-full"
              onClick={() => {
                enterPreview()
                navigate('/admin')
              }}
            >
              Review dashboard with local preview data
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
