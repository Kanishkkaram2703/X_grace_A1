import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import Checkbox from '../components/Checkbox'

const API_BASE = 'http://localhost:8080/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('token', data.data.token)
        localStorage.setItem('user', JSON.stringify(data.data.user))

        if (data.data.user.role === 'ADMIN') {
          navigate('/admin')
        } else {
          navigate('/dashboard')
        }
      } else {
        setError(data.message || 'Login failed')
      }
    } catch (err) {
      setError('Network error. Please check if the server is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <Card maxWidth="480px" padding="lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="mb-2"
            style={{
              fontFamily: 'var(--font-family)',
              fontSize: 'var(--font-size-3xl)',
              fontWeight: 'var(--font-weight-medium)',
              color: 'var(--color-text-dark)'
            }}
          >
            Log in
          </h1>
          <p
            className="text-base"
            style={{
              fontFamily: 'var(--font-family)',
              color: 'var(--color-text-medium)'
            }}
          >
            Welcome back to CartNest
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div
            className="mb-6 p-4 rounded border text-sm"
            style={{
              backgroundColor: '#FEE2E2',
              borderColor: '#D93025',
              color: '#D93025',
              fontFamily: 'var(--font-family)'
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email or username"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <div className="flex items-center justify-between">
            <Checkbox
              label="Keep me logged in"
              name="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <Link
              to="/forgot-password"
              className="text-sm"
              style={{ color: 'var(--color-primary)' }}
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            loading={loading}
          >
            Log In
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div
              className="w-full border-t"
              style={{ borderColor: 'var(--color-border)' }}
            />
          </div>
          <div className="relative flex justify-center text-sm">
            <span
              className="px-4"
              style={{
                backgroundColor: 'var(--color-white)',
                color: 'var(--color-text-light)'
              }}
            >
              New to CartNest?
            </span>
          </div>
        </div>

        {/* Register link */}
        <div className="text-center">
          <Link
            to="/register"
            className="text-base font-medium"
            style={{
              color: 'var(--color-primary)',
              fontFamily: 'var(--font-family)'
            }}
          >
            Create an account
          </Link>
        </div>
      </Card>
    </div>
  )
}
