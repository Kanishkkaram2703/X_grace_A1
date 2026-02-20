import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAuth } from '../utils/auth'

export default function LogoutPage() {
  const navigate = useNavigate()

  useEffect(() => {
    clearAuth()
    navigate('/login', { replace: true })
  }, [navigate])

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <p style={{ color: 'var(--color-text-medium)' }}>Signing you out...</p>
    </div>
  )
}
