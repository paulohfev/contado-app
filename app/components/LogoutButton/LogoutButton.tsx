'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

import Button from '@/app/components/ui/Button/Button'
import { LogoutIcon } from '@/app/components/ui/icons/icons'
import { logout } from '@/app/lib/api/auth'

const LogoutButton: React.FC = () => {
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      router.replace('/login')
      router.refresh()
    },
  })

  return (
    <Button
      variant="outlined"
      color="inherit"
      startIcon={<LogoutIcon />}
      isLoading={mutation.isPending}
      onClick={() => mutation.mutate()}
    >
      Sign out
    </Button>
  )
}

export default LogoutButton
