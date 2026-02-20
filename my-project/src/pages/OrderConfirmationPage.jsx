import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function OrderConfirmationPage() {
    const { orderId } = useParams()
    const navigate = useNavigate()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOrder()
    }, [orderId])

    const fetchOrder = async () => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }

        try {
            const response = await fetch(`${API_BASE}/orders/${orderId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()

            if (data.success) {
                setOrder(data.data)
            } else {
                navigate('/orders')
            }
        } catch (error) {
            console.error('Failed to fetch order:', error)
            navigate('/orders')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                    <div className="animate-pulse">
                        <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-6" />
                        <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4" />
                        <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-2xl mx-auto px-4 py-16">
                {/* Success Icon & Message */}
                <div className="bg-white rounded-lg p-8 text-center mb-8">
                    <div
                        className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                        style={{
                            backgroundColor: 'rgba(44, 95, 45, 0.1)',
                            animation: 'scaleIn 0.5s ease-out'
                        }}
                    >
                        <svg
                            className="w-10 h-10"
                            style={{ color: 'var(--color-primary)' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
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
                        Order Placed Successfully!
                    </h1>
                    <p
                        className="mb-2"
                        style={{
                            fontFamily: 'var(--font-family)',
                            color: 'var(--color-text-medium)'
                        }}
                    >
                        Thank you for your purchase. Your order has been confirmed.
                    </p>
                    <p
                        className="text-sm"
                        style={{
                            fontFamily: 'var(--font-family)',
                            color: 'var(--color-text-light)'
                        }}
                    >
                        Order ID: <span style={{ fontWeight: '600', color: 'var(--color-primary)' }}>#{orderId}</span>
                    </p>
                </div>

                {/* Order Details */}
                {order && (
                    <div className="bg-white rounded-lg p-6 mb-8">
                        <h2
                            className="font-medium mb-4"
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: 'var(--font-size-lg)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            Order Details
                        </h2>

                        <div className="space-y-3 mb-6">
                            {order.items?.map((item, index) => (
                                <div key={index} className="flex justify-between items-center py-2 border-b last:border-0" style={{ borderColor: 'var(--color-border-light)' }}>
                                    <div className="flex-1">
                                        <p
                                            className="text-sm"
                                            style={{
                                                fontFamily: 'var(--font-family)',
                                                color: 'var(--color-text-dark)'
                                            }}
                                        >
                                            {item.productName}
                                        </p>
                                        <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                                            Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}
                                        </p>
                                    </div>
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: 'var(--color-text-dark)' }}
                                    >
                                        ₹{item.subtotal?.toLocaleString('en-IN')}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div
                            className="border-t pt-4 flex justify-between font-semibold"
                            style={{ borderColor: 'var(--color-border)' }}
                        >
                            <span style={{ color: 'var(--color-text-dark)' }}>Total Amount</span>
                            <span style={{ color: 'var(--color-primary)', fontSize: 'var(--font-size-lg)' }}>
                                ₹{order.totalAmount?.toLocaleString('en-IN')}
                            </span>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <span
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                                style={{
                                    backgroundColor: 'rgba(44, 95, 45, 0.1)',
                                    color: 'var(--color-primary)'
                                }}
                            >
                                {order.status || 'PENDING'}
                            </span>
                            <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                                {order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN') : ''}
                            </span>
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/orders">
                        <Button variant="outline" size="lg">
                            View All Orders
                        </Button>
                    </Link>
                    <Link to="/products">
                        <Button variant="primary" size="lg">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
