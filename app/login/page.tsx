import Box from '@/app/components/ui/Box/Box'

import LoginForm from './components/LoginForm/LoginForm'
import styles from './styles'

export const metadata = { title: 'Sign in · Contado' }

export default function LoginPage() {
  return (
    <Box component="main" sx={styles.page}>
      <LoginForm />
    </Box>
  )
}
