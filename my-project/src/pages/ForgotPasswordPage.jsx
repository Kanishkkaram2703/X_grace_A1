import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch(`${API_BASE}/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })
            const data = await response.json()

            if (data.success) {
                setSent(true)
            } else {
                setError(data.message || 'Failed to send reset link. Please try again.')
            }
        } catch (err) {
            setError('Network error. Please check your connection.')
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
                {sent ? (
                    <div className="text-center py-4">
                        <div
                            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                            style={{ backgroundColor: 'rgba(44, 95, 45, 0.1)' }}
                        >
                            <svg className="w-8 h-8" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h1
                            className="mb-2"
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: 'var(--font-size-2xl)',
                                fontWeight: 'var(--font-weight-medium)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            Check your email
                        </h1>
                        <p
                            className="mb-6"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-medium)',
                                fontSize: 'var(--font-size-sm)'
                            }}
                        >
                            We&apos;ve sent a password reset link to <strong>{email}</strong>.
                            Please check your inbox and follow the instructions.
                        </p>

                        <div className="space-y-3">
                            <Button
                                variant="outline"
                                fullWidth
                                onClick={() => { setSent(false); setEmail('') }}
                            >
                                Try a different email
                            </Button>
                            <Link
                                to="/login"
                                className="block text-sm text-center"
                                style={{ color: 'var(--color-primary)' }}
                            >
                                ← Back to Login
                            </Link>
                        </div>
                    </div>
                ) : (
                    <>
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
                                Forgot Password?
                            </h1>
                            <p
                                className="text-base"
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    color: 'var(--color-text-medium)'
                                }}
                            >
                                Enter your email address and we&apos;ll send you a link to reset your password.
                            </p>
                        </div>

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

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Email address"
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setError('') }}
                                placeholder="Enter your registered email"
                                required
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="md"
                                fullWidth
                                loading={loading}
                            >
                                {loading ? 'Sending...' : 'Send Reset Link'}
                            </Button>
                        </form>

                        <div className="text-center mt-6">
                            <Link
                                to="/login"
                                className="text-sm"
                                style={{ color: 'var(--color-primary)' }}
                            >
                                ← Back to Login
                            </Link>
                        </div>
                    </>
                )}
            </Card>
        </div>
    )
}
