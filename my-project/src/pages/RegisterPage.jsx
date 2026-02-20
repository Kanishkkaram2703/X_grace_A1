import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function RegisterPage() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [apiError, setApiError] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        // Clear field-specific error
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            })
        }
        setApiError('')
    }

    const validateForm = () => {
        const newErrors = {}

        if (formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters'
        }

        if (!formData.email.includes('@')) {
            newErrors.email = 'Please enter a valid email address'
        }

        if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        setApiError('')

        try {
            const response = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                })
            })

            const data = await response.json()

            if (data.success) {
                localStorage.setItem('token', data.data.token)
                localStorage.setItem('user', JSON.stringify(data.data.user))
                navigate('/dashboard')
            } else {
                setApiError(data.message || 'Registration failed')
            }
        } catch (err) {
            setApiError('Network error. Please check if the server is running.')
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
                        Create an account
                    </h1>
                    <p
                        className="text-base"
                        style={{
                            fontFamily: 'var(--font-family)',
                            color: 'var(--color-text-medium)'
                        }}
                    >
                        Join CartNest and start shopping
                    </p>
                </div>

                {/* API Error message */}
                {apiError && (
                    <div
                        className="mb-6 p-4 rounded border text-sm"
                        style={{
                            backgroundColor: '#FEE2E2',
                            borderColor: '#D93025',
                            color: '#D93025',
                            fontFamily: 'var(--font-family)'
                        }}
                    >
                        {apiError}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Full name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        error={errors.name}
                        required
                    />

                    <Input
                        label="Email address"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        error={errors.email}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a password"
                        error={errors.password}
                        required
                    />

                    <Input
                        label="Confirm password"
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm your password"
                        error={errors.confirmPassword}
                        required
                    />

                    <div
                        className="text-sm"
                        style={{
                            fontFamily: 'var(--font-family)',
                            color: 'var(--color-text-light)'
                        }}
                    >
                        By creating an account, you agree to our{' '}
                        <Link to="/terms" style={{ color: 'var(--color-primary)' }}>
                            Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" style={{ color: 'var(--color-primary)' }}>
                            Privacy Policy
                        </Link>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        fullWidth
                        loading={loading}
                    >
                        Create Account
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
                            Already have an account?
                        </span>
                    </div>
                </div>

                {/* Login link */}
                <div className="text-center">
                    <Link
                        to="/login"
                        className="text-base font-medium"
                        style={{
                            color: 'var(--color-primary)',
                            fontFamily: 'var(--font-family)'
                        }}
                    >
                        Log in
                    </Link>
                </div>
            </Card>
        </div>
    )
}
