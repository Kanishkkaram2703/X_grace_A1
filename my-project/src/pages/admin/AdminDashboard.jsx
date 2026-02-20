import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header'

const API_BASE = 'http://localhost:8080/api'

export default function AdminDashboard() {
    const navigate = useNavigate()
    const [stats, setStats] = useState({
        products: 0,
        categories: 0,
        orders: 0
    })
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    useEffect(() => {
        checkAdminAccess()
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

    const checkAdminAccess = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            // Get user profile to check role
            const profileRes = await fetch(`${API_BASE}/profile`, { headers })
            const profileData = await profileRes.json()

            if (!profileData.success || profileData.data?.role !== 'ADMIN') {
                navigate('/dashboard')
                return
            }

            setUser(profileData.data)

            // Fetch stats
            const [productsRes, categoriesRes] = await Promise.all([
                fetch(`${API_BASE}/products`, { headers }),
                fetch(`${API_BASE}/categories`, { headers })
            ])

            const productsData = await productsRes.json()
            const categoriesData = await categoriesRes.json()

            setStats({
                products: productsData.data?.length || 0,
                categories: categoriesData.data?.length || 0,
                orders: 0 // Would need admin endpoint
            })
        } catch (error) {
            console.error('Failed to load admin data:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="grid grid-cols-3 gap-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white rounded-lg p-6 h-32" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const statCards = [
        {
            label: 'Products',
            value: stats.products,
            link: '/admin/products',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            color: '#007C89'
        },
        {
            label: 'Categories',
            value: stats.categories,
            link: '/admin/categories',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            ),
            color: '#0369A1'
        },
        {
            label: 'Orders',
            value: stats.orders,
            link: '/admin/orders',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            ),
            color: '#047857'
        }
    ]

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-6xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Admin Dashboard
                    </h1>
                    <p style={{ color: 'var(--color-text-light)' }}>
                        Welcome back, {user?.name}
                    </p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {statCards.map((stat, index) => (
                        <Link
                            key={index}
                            to={stat.link}
                            className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div style={{ color: stat.color }}>
                                    {stat.icon}
                                </div>
                                <span
                                    className="text-3xl font-semibold"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        color: stat.color
                                    }}
                                >
                                    {stat.value}
                                </span>
                            </div>
                            <p
                                className="font-medium"
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    color: 'var(--color-text-dark)'
                                }}
                            >
                                {stat.label}
                            </p>
                            <p
                                className="text-sm"
                                style={{ color: 'var(--color-text-light)' }}
                            >
                                Click to manage
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg p-6">
                    <h2
                        className="font-medium mb-4"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-lg)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link
                            to="/admin/products/new"
                            className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                            style={{ borderColor: 'var(--color-border)' }}
                        >
                            <svg className="w-6 h-6 mb-2" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span className="text-sm text-center" style={{ color: 'var(--color-text-dark)' }}>
                                Add Product
                            </span>
                        </Link>

                        <Link
                            to="/admin/categories/new"
                            className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                            style={{ borderColor: 'var(--color-border)' }}
                        >
                            <svg className="w-6 h-6 mb-2" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span className="text-sm text-center" style={{ color: 'var(--color-text-dark)' }}>
                                Add Category
                            </span>
                        </Link>

                        <Link
                            to="/admin/products"
                            className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                            style={{ borderColor: 'var(--color-border)' }}
                        >
                            <svg className="w-6 h-6 mb-2" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                            <span className="text-sm text-center" style={{ color: 'var(--color-text-dark)' }}>
                                View Products
                            </span>
                        </Link>

                        <Link
                            to="/admin/orders"
                            className="flex flex-col items-center p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                            style={{ borderColor: 'var(--color-border)' }}
                        >
                            <svg className="w-6 h-6 mb-2" style={{ color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <span className="text-sm text-center" style={{ color: 'var(--color-text-dark)' }}>
                                View Orders
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
