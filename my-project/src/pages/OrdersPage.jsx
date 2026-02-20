import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'

const API_BASE = 'http://localhost:8080/api'

export default function OrdersPage() {
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [cancelling, setCancelling] = useState(null)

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

    const cancelOrder = async (orderId) => {
        if (!confirm('Are you sure you want to cancel this order?')) return

        const headers = getAuthHeaders()
        if (!headers) return

        setCancelling(orderId)
        try {
            const response = await fetch(`${API_BASE}/orders/${orderId}/cancel`, {
                method: 'POST',
                headers
            })
            const data = await response.json()

            if (data.success) {
                setOrders(orders.map(order =>
                    order.orderId === orderId ? data.data : order
                ))
            } else {
                alert(data.message || 'Failed to cancel order')
            }
        } catch (error) {
            console.error('Failed to cancel order:', error)
        } finally {
            setCancelling(null)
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
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const formatCurrency = (value) => {
        const amount = Number(value || 0)
        return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white rounded-lg p-6 mb-4">
                                <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
                                <div className="h-4 bg-gray-200 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Page Header */}
                <div className="flex items-center justify-between mb-8">
                    <h1
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        My Orders
                    </h1>
                    <Link
                        to="/products"
                        className="text-sm hover:underline"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        Continue Shopping
                    </Link>
                </div>

                {orders.length === 0 ? (
                    /* No Orders */
                    <div className="bg-white rounded-lg p-12 text-center">
                        <svg
                            className="w-20 h-20 mx-auto mb-4"
                            style={{ color: 'var(--color-border)' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h2
                            className="text-lg mb-2"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            No orders yet
                        </h2>
                        <p
                            className="mb-6"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-light)'
                            }}
                        >
                            Start shopping to see your orders here
                        </p>
                        <Link
                            to="/products"
                            className="inline-block px-6 py-3 rounded-full font-medium transition-colors"
                            style={{
                                backgroundColor: 'var(--color-primary)',
                                color: 'white'
                            }}
                        >
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    /* Orders List */
                    <div className="space-y-6">
                        {orders.map(order => {
                            const statusColor = getStatusColor(order.orderStatus)

                            return (
                                <div key={order.orderId} className="bg-white rounded-lg overflow-hidden">
                                    {/* Order Header */}
                                    <div
                                        className="px-6 py-4 flex items-center justify-between"
                                        style={{ borderBottom: '1px solid var(--color-border)' }}
                                    >
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <span
                                                    className="font-medium"
                                                    style={{
                                                        fontFamily: 'var(--font-family)',
                                                        color: 'var(--color-text-dark)'
                                                    }}
                                                >
                                                    Order #{order.orderId}
                                                </span>
                                                <span
                                                    className="px-3 py-1 rounded-full text-xs font-medium"
                                                    style={{
                                                        backgroundColor: statusColor.bg,
                                                        color: statusColor.text,
                                                        border: `1px solid ${statusColor.border}`
                                                    }}
                                                >
                                                    {order.orderStatus}
                                                </span>
                                            </div>
                                            <p
                                                className="text-sm mt-1"
                                                style={{ color: 'var(--color-text-light)' }}
                                            >
                                                {formatDate(order.orderDate)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p
                                                className="font-semibold"
                                                style={{
                                                    fontFamily: 'var(--font-family)',
                                                    color: 'var(--color-text-dark)'
                                                }}
                                            >
                                                {formatCurrency(order.totalAmount)}
                                            </p>
                                            <p
                                                className="text-sm"
                                                style={{ color: 'var(--color-text-light)' }}
                                            >
                                                {order.items?.length} item{order.items?.length !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div className="p-6">
                                        <div className="space-y-4">
                                            {order.items?.slice(0, 3).map(item => (
                                                <div key={item.orderItemId} className="flex gap-4">
                                                    <Link to={`/product/${item.productId}`}>
                                                        <img
                                                            src={item.productImage || FALLBACK_IMAGE}
                                                            alt={item.productName}
                                                            className="w-16 h-16 object-cover rounded"
                                                            onError={(e) => {
                                                                handleImageError(e)
                                                            }}
                                                        />
                                                    </Link>
                                                    <div className="flex-1 min-w-0">
                                                        <Link
                                                            to={`/product/${item.productId}`}
                                                            className="block hover:text-[#007C89] transition-colors truncate"
                                                            style={{
                                                                fontFamily: 'var(--font-family)',
                                                                color: 'var(--color-text-dark)'
                                                            }}
                                                        >
                                                            {item.productName}
                                                        </Link>
                                                        <p
                                                            className="text-sm"
                                                            style={{ color: 'var(--color-text-light)' }}
                                                        >
                                                            Qty: {item.quantity} × {formatCurrency(item.price)}
                                                        </p>
                                                    </div>
                                                    <p
                                                        className="font-medium"
                                                        style={{ color: 'var(--color-text-dark)' }}
                                                    >
                                                        {formatCurrency(item.itemTotal)}
                                                    </p>
                                                </div>
                                            ))}

                                            {order.items?.length > 3 && (
                                                <p
                                                    className="text-sm"
                                                    style={{ color: 'var(--color-text-light)' }}
                                                >
                                                    +{order.items.length - 3} more item{order.items.length - 3 !== 1 ? 's' : ''}
                                                </p>
                                            )}
                                        </div>

                                        {/* Cancel Button */}
                                        {order.orderStatus === 'PLACED' && (
                                            <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                                                <button
                                                    onClick={() => cancelOrder(order.orderId)}
                                                    disabled={cancelling === order.orderId}
                                                    className="text-sm hover:underline disabled:opacity-50"
                                                    style={{ color: '#DC2626' }}
                                                >
                                                    {cancelling === order.orderId ? 'Cancelling...' : 'Cancel Order'}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
