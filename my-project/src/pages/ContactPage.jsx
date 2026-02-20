import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Input from '../components/Input'
import Button from '../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            const data = await response.json()

            if (data.success) {
                setSuccess(true)
                setFormData({ name: '', email: '', subject: '', message: '' })
            } else {
                setError(data.message || 'Failed to send message. Please try again.')
            }
        } catch (err) {
            setError('Network error. Please check your connection and try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-5xl mx-auto px-4 py-12">
                <div className="text-center mb-10">
                    <h1
                        className="mb-3"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-3xl)',
                            fontWeight: 'var(--font-weight-bold)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Get in Touch
                    </h1>
                    <p style={{ color: 'var(--color-text-medium)', fontSize: 'var(--font-size-lg)' }}>
                        Have a question or feedback? We&apos;d love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        {[
                            { icon: '📧', title: 'Email', detail: 'support@cartnest.com', sub: 'We reply within 24 hours' },
                            { icon: '📞', title: 'Phone', detail: '+91 1234 567 890', sub: 'Mon-Sat, 9AM - 7PM IST' },
                            { icon: '📍', title: 'Address', detail: 'CartNest Office', sub: 'Mumbai, Maharashtra, India' }
                        ].map((info, index) => (
                            <div key={index} className="bg-white rounded-lg p-5 flex gap-4 items-start">
                                <span className="text-2xl">{info.icon}</span>
                                <div>
                                    <h3
                                        className="font-medium mb-1"
                                        style={{ color: 'var(--color-text-dark)' }}
                                    >
                                        {info.title}
                                    </h3>
                                    <p className="text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
                                        {info.detail}
                                    </p>
                                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-light)' }}>
                                        {info.sub}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="md:col-span-2 bg-white rounded-lg p-6 md:p-8">
                        {success ? (
                            <div className="text-center py-12">
                                <div
                                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                                    style={{ backgroundColor: 'rgba(44, 95, 45, 0.1)' }}
                                >
                                    <svg className="w-8 h-8" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h2
                                    className="text-xl font-medium mb-2"
                                    style={{ color: 'var(--color-text-dark)' }}
                                >
                                    Message Sent!
                                </h2>
                                <p className="mb-6" style={{ color: 'var(--color-text-medium)' }}>
                                    Thank you for reaching out. We&apos;ll get back to you soon.
                                </p>
                                <Button variant="outline" onClick={() => setSuccess(false)}>
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <>
                                <h2
                                    className="font-medium mb-6"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        fontSize: 'var(--font-size-xl)',
                                        color: 'var(--color-text-dark)'
                                    }}
                                >
                                    Send us a message
                                </h2>

                                {error && (
                                    <div
                                        className="mb-6 p-4 rounded border text-sm"
                                        style={{
                                            backgroundColor: '#FEE2E2',
                                            borderColor: '#D93025',
                                            color: '#D93025'
                                        }}
                                    >
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Your Name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />
                                        <Input
                                            label="Email Address"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>

                                    <Input
                                        label="Subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="What's this about?"
                                        required
                                    />

                                    <div>
                                        <label
                                            className="block text-sm font-medium mb-2"
                                            style={{ color: 'var(--color-text-dark)' }}
                                        >
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us more about your inquiry..."
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 border rounded-lg text-sm transition-colors focus:outline-none"
                                            style={{
                                                borderColor: 'var(--color-border)',
                                                fontFamily: 'var(--font-family)',
                                                resize: 'vertical'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        fullWidth
                                        loading={loading}
                                    >
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
