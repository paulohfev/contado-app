import Box from '@/app/components/ui/Box/Box'
import { getSession } from '@/app/lib/supabase/session'

import LogoutButton from '../LogoutButton/LogoutButton'
import styles from './styles'

/** Renders session-only controls. Renders nothing when there is no active session. */
const AuthControls: React.FC = async () => {
  if (!(await getSession())) return null

  return (
    <Box sx={styles.root}>
      <LogoutButton />
    </Box>
  )
}

export default AuthControls
