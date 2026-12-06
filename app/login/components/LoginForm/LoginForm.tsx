'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import Alert from '@/app/components/ui/Alert/Alert'
import Button from '@/app/components/ui/Button/Button'
import Card from '@/app/components/ui/Card/Card'
import Stack from '@/app/components/ui/Stack/Stack'
import TextField from '@/app/components/ui/TextField/TextField'
import Typography from '@/app/components/ui/Typography/Typography'
import { login } from '@/app/lib/api/auth'
import { loginSchema } from '@/app/lib/validation/auth'

import styles from './styles'

type FieldErrors = Partial<Record<'email' | 'password', string>>

const LoginForm: React.FC = () => {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: () => {
      router.replace('/')
      router.refresh()
    },
  })

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault()

    const parsed = loginSchema.safeParse({ email, password })
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors
      setFieldErrors({ email: errors.email?.[0], password: errors.password?.[0] })
      return
    }

    setFieldErrors({})
    mutation.mutate(parsed.data)
  }

  return (
    <Card sx={styles.card}>
      <form noValidate onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <Stack spacing={0.5}>
            <Typography variant="h5" component="h1" sx={styles.title}>
              Contado
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to continue
            </Typography>
          </Stack>

          {mutation.isError && <Alert severity="error">{mutation.error.message}</Alert>}

          <TextField
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            autoFocus
            fullWidth
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={Boolean(fieldErrors.email)}
            helperText={fieldErrors.email}
          />
          <TextField
            label="Password"
            type="password"
            name="password"
            autoComplete="current-password"
            fullWidth
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={Boolean(fieldErrors.password)}
            helperText={fieldErrors.password}
          />

          <Button type="submit" variant="contained" size="large" isLoading={mutation.isPending}>
            Sign in
          </Button>
        </Stack>
      </form>
    </Card>
  )
}

export default LoginForm
