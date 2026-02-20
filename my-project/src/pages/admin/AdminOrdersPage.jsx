import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../../utils/fallbackImage'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header'

const API_BASE = 'http://localhost:8080/api'

export default function AdminOrdersPage() {
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOrders()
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

    const fetchOrders = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            // Note: This would need an admin endpoint to get all orders
            // For now, we'll show user's own orders as a placeholder
            const response = await fetch(`${API_BASE}/orders`, { headers })
            const data = await response.json()

            if (data.success) {
                setOrders(data.data || [])
            }
        } catch (error) {
            console.error('Failed to fetch orders:', error)
        } finally {
            setLoading(false)
        }
    }

    const getStatusColor = (status) => {
        const colors = {
            'PLACED': { bg: '#F0F9FF', text: '#0369A1', border: '#BAE6FD' },
            'SHIPPED': { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
            'DELIVERED': { bg: '#D1FAE5', text: '#047857', border: '#6EE7B7' },
            'CANCELLED': { bg: '#FEE2E2', text: '#DC2626', border: '#FECACA' }
        }
        return colors[status] || colors['PLACED']
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="h-16 bg-gray-200 rounded mb-4" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-6xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/admin"
                        className="text-sm hover:underline mb-2 inline-block"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        ← Back to Dashboard
                    </Link>
                    <h1
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Manage Orders
                    </h1>
                </div>

                {/* Orders Table */}
                <div className="bg-white rounded-lg overflow-hidden">
                    {orders.length === 0 ? (
                        <div className="p-12 text-center">
                            <svg
                                className="w-16 h-16 mx-auto mb-4"
                                style={{ color: 'var(--color-border)' }}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <p style={{ color: 'var(--color-text-light)' }}>No orders found</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--color-border)' }}>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Order ID</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Date</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Items</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Total</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Status</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Payment</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => {
                                    const statusColor = getStatusColor(order.orderStatus)

                                    return (
                                        <tr
                                            key={order.orderId}
                                            className="border-b hover:bg-gray-50"
                                            style={{ borderColor: 'var(--color-border)' }}
                                        >
                                            <td className="p-4">
                                                <span
                                                    className="font-medium"
                                                    style={{ color: 'var(--color-text-dark)' }}
                                                >
                                                    #{order.orderId}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span style={{ color: 'var(--color-text-medium)' }}>
                                                    {formatDate(order.orderDate)}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    {order.items?.slice(0, 3).map((item, idx) => (
                                                        <img
                                                            key={idx}
                                                            src={item.productImage || FALLBACK_IMAGE}
                                                            alt=""
                                                            className="w-8 h-8 rounded object-cover"
                                                            onError={(e) => {
                                                                handleImageError(e)
                                                            }}
                                                        />
                                                    ))}
                                                    {order.items?.length > 3 && (
                                                        <span
                                                            className="text-xs"
                                                            style={{ color: 'var(--color-text-light)' }}
                                                        >
                                                            +{order.items.length - 3}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span
                                                    className="font-medium"
                                                    style={{ color: 'var(--color-text-dark)' }}
                                                >
                                                    ${order.totalAmount?.toFixed(2)}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span
                                                    className="px-2 py-1 rounded text-xs font-medium"
                                                    style={{
                                                        backgroundColor: statusColor.bg,
                                                        color: statusColor.text,
                                                        border: `1px solid ${statusColor.border}`
                                                    }}
                                                >
                                                    {order.orderStatus}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span
                                                    className="text-sm"
                                                    style={{
                                                        color: order.paymentStatus === 'SUCCESS' ? '#047857' :
                                                            order.paymentStatus === 'FAILED' ? '#DC2626' :
                                                                'var(--color-text-light)'
                                                    }}
                                                >
                                                    {order.paymentStatus}
                                                </span>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Note */}
                <div
                    className="mt-4 p-4 rounded-lg text-sm"
                    style={{ backgroundColor: '#FEF3C7', color: '#92400E' }}
                >
                    <strong>Note:</strong> Full order management (update status, view details) requires admin-specific API endpoints. This view shows orders accessible to your account.
                </div>
            </div>
        </div>
    )
}
