import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Input from '../components/Input'

const API_BASE = 'http://localhost:8080/api'

export default function ProfilePage() {
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        fetchProfile()
    }, [])

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return null
        }
        return {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    }

    const fetchProfile = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/profile`, { headers })
            const data = await response.json()

            if (data.success) {
                setProfile(data.data)
                setName(data.data.name)
            }
        } catch (error) {
            console.error('Failed to fetch profile:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        if (!name.trim()) {
            setError('Name is required')
            return
        }

        const headers = getAuthHeaders()
        if (!headers) return

        setSaving(true)
        setError('')

        try {
            const response = await fetch(`${API_BASE}/profile`, {
                method: 'PUT',
                headers,
                body: JSON.stringify({ name: name.trim() })
            })
            const data = await response.json()

            if (data.success) {
                setProfile(data.data)
                setEditing(false)
            } else {
                setError(data.message || 'Failed to update profile')
            }
        } catch (error) {
            setError('Failed to update profile')
        } finally {
            setSaving(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-2xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-8">
                            <div className="h-20 w-20 bg-gray-200 rounded-full mx-auto mb-4" />
                            <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto mb-2" />
                            <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto" />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-2xl mx-auto px-4 py-8">
                {/* Page Header */}
                <h1
                    className="mb-8"
                    style={{
                        fontFamily: 'var(--font-family)',
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-medium)',
                        color: 'var(--color-text-dark)'
                    }}
                >
                    My Profile
                </h1>

                {/* Profile Card */}
                <div className="bg-white rounded-lg p-8 mb-6">
                    {/* Avatar */}
                    <div className="text-center mb-6">
                        <div
                            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                            style={{ backgroundColor: 'var(--color-primary)' }}
                        >
                            <span
                                className="text-2xl font-medium text-white"
                                style={{ fontFamily: 'var(--font-family)' }}
                            >
                                {profile?.name?.charAt(0)?.toUpperCase() || '?'}
                            </span>
                        </div>

                        {editing ? (
                            <div className="max-w-xs mx-auto">
                                <Input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    error={error}
                                />
                                <div className="flex gap-2 mt-4 justify-center">
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        onClick={handleSave}
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : 'Save'}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setEditing(false)
                                            setName(profile?.name || '')
                                            setError('')
                                        }}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h2
                                    className="text-xl font-medium"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        color: 'var(--color-text-dark)'
                                    }}
                                >
                                    {profile?.name}
                                </h2>
                                <button
                                    onClick={() => setEditing(true)}
                                    className="text-sm mt-1 hover:underline"
                                    style={{ color: 'var(--color-primary)' }}
                                >
                                    Edit name
                                </button>
                            </>
                        )}
                    </div>

                    {/* Profile Details */}
                    <div className="space-y-4 border-t pt-6" style={{ borderColor: 'var(--color-border)' }}>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--color-text-light)' }}>Email</span>
                            <span style={{ color: 'var(--color-text-dark)' }}>{profile?.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--color-text-light)' }}>Account Type</span>
                            <span
                                className="px-2 py-1 rounded text-xs font-medium"
                                style={{
                                    backgroundColor: profile?.role === 'ADMIN' ? '#FEF3C7' : '#D1FAE5',
                                    color: profile?.role === 'ADMIN' ? '#92400E' : '#047857'
                                }}
                            >
                                {profile?.role}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--color-text-light)' }}>Member Since</span>
                            <span style={{ color: 'var(--color-text-dark)' }}>{formatDate(profile?.createdAt)}</span>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <Link
                        to="/orders"
                        className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                        <p
                            className="text-3xl font-semibold"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-primary)'
                            }}
                        >
                            {profile?.totalOrders || 0}
                        </p>
                        <p style={{ color: 'var(--color-text-light)' }}>
                            Total Orders
                        </p>
                    </Link>
                    <Link
                        to="/cart"
                        className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                        <p
                            className="text-3xl font-semibold"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-primary)'
                            }}
                        >
                            {profile?.cartItemCount || 0}
                        </p>
                        <p style={{ color: 'var(--color-text-light)' }}>
                            Items in Cart
                        </p>
                    </Link>
                </div>

                {/* Quick Links */}
                <div className="bg-white rounded-lg divide-y" style={{ '--tw-divide-opacity': 0.5 }}>
                    <Link
                        to="/orders"
                        className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                        <span style={{ color: 'var(--color-text-dark)' }}>Order History</span>
                        <svg className="w-5 h-5" style={{ color: 'var(--color-text-light)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <Link
                        to="/cart"
                        className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                        <span style={{ color: 'var(--color-text-dark)' }}>Shopping Cart</span>
                        <svg className="w-5 h-5" style={{ color: 'var(--color-text-light)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
                    >
                        <span style={{ color: '#DC2626' }}>Log Out</span>
                        <svg className="w-5 h-5" style={{ color: '#DC2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
