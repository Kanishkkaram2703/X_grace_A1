import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Input from '../components/Input'

const API_BASE = 'http://localhost:8080/api'

export default function CheckoutPage() {
    const navigate = useNavigate()
    const [cart, setCart] = useState(null)
    const [loading, setLoading] = useState(true)
    const [placing, setPlacing] = useState(false)
    const [error, setError] = useState('')

    const [shippingInfo, setShippingInfo] = useState({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zipCode: ''
    })

    const [paymentMethod, setPaymentMethod] = useState('cod')

    useEffect(() => {
        fetchCart()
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

    const fetchCart = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/cart`, { headers })
            const data = await response.json()

            if (data.success && data.data?.items?.length > 0) {
                setCart(data.data)
            } else {
                navigate('/cart')
            }
        } catch (error) {
            console.error('Failed to fetch cart:', error)
            navigate('/cart')
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        setShippingInfo({
            ...shippingInfo,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault()

        // Validate shipping info
        const required = ['fullName', 'phone', 'street', 'city', 'state', 'zipCode']
        for (const field of required) {
            if (!shippingInfo[field].trim()) {
                setError('Please fill in all shipping fields.')
                return
            }
        }

        setPlacing(true)
        setError('')

        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/orders/checkout`, {
                method: 'POST',
                headers
            })
            const data = await response.json()

            if (data.success) {
                // Save shipping info to localStorage for future use
                localStorage.setItem('lastShippingInfo', JSON.stringify(shippingInfo))
                navigate(`/order-confirmation/${data.data.orderId}`)
            } else {
                setError(data.message || 'Failed to place order. Please try again.')
            }
        } catch (err) {
            console.error('Checkout failed:', err)
            setError('Network error. Please check your connection and try again.')
        } finally {
            setPlacing(false)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-5xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 bg-white rounded-lg p-6">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="h-12 bg-gray-200 rounded mb-4" />
                                ))}
                            </div>
                            <div className="bg-white rounded-lg p-6">
                                <div className="h-48 bg-gray-200 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const shippingCost = cart?.subtotal >= 999 ? 0 : 99
    const total = (cart?.subtotal || 0) + shippingCost

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-6 text-sm" style={{ color: 'var(--color-text-light)' }}>
                    <Link to="/cart" className="hover:underline" style={{ color: 'var(--color-primary)' }}>Cart</Link>
                    <span>›</span>
                    <span style={{ color: 'var(--color-text-dark)' }}>Checkout</span>
                </div>

                <h1
                    className="mb-8"
                    style={{
                        fontFamily: 'var(--font-family)',
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-medium)',
                        color: 'var(--color-text-dark)'
                    }}
                >
                    Checkout
                </h1>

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

                <form onSubmit={handlePlaceOrder}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left: Shipping & Payment */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Shipping Address */}
                            <div className="bg-white rounded-lg p-6">
                                <h2
                                    className="font-medium mb-6"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        fontSize: 'var(--font-size-lg)',
                                        color: 'var(--color-text-dark)'
                                    }}
                                >
                                    Shipping Address
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Full Name"
                                        name="fullName"
                                        value={shippingInfo.fullName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                    <Input
                                        label="Phone Number"
                                        name="phone"
                                        type="tel"
                                        value={shippingInfo.phone}
                                        onChange={handleInputChange}
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>

                                <div className="mt-4">
                                    <Input
                                        label="Street Address"
                                        name="street"
                                        value={shippingInfo.street}
                                        onChange={handleInputChange}
                                        placeholder="House no., Building, Street, Area"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    <Input
                                        label="City"
                                        name="city"
                                        value={shippingInfo.city}
                                        onChange={handleInputChange}
                                        placeholder="City"
                                        required
                                    />
                                    <Input
                                        label="State"
                                        name="state"
                                        value={shippingInfo.state}
                                        onChange={handleInputChange}
                                        placeholder="State"
                                        required
                                    />
                                    <Input
                                        label="PIN Code"
                                        name="zipCode"
                                        value={shippingInfo.zipCode}
                                        onChange={handleInputChange}
                                        placeholder="PIN Code"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-lg p-6">
                                <h2
                                    className="font-medium mb-6"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        fontSize: 'var(--font-size-lg)',
                                        color: 'var(--color-text-dark)'
                                    }}
                                >
                                    Payment Method
                                </h2>

                                <div className="space-y-3">
                                    {[
                                        { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
                                        { value: 'upi', label: 'UPI Payment', icon: '📱' },
                                        { value: 'card', label: 'Credit / Debit Card', icon: '💳' },
                                    ].map(method => (
                                        <label
                                            key={method.value}
                                            className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all"
                                            style={{
                                                borderColor: paymentMethod === method.value ? 'var(--color-primary)' : 'var(--color-border)',
                                                backgroundColor: paymentMethod === method.value ? 'rgba(44, 95, 45, 0.04)' : 'transparent'
                                            }}
                                        >
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value={method.value}
                                                checked={paymentMethod === method.value}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="accent-[#2C5F2D]"
                                            />
                                            <span className="text-lg">{method.icon}</span>
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-family)',
                                                    color: 'var(--color-text-dark)',
                                                    fontWeight: paymentMethod === method.value ? '500' : '400'
                                                }}
                                            >
                                                {method.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right: Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg p-6 sticky top-24">
                                <h2
                                    className="font-medium mb-4"
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        fontSize: 'var(--font-size-lg)',
                                        color: 'var(--color-text-dark)'
                                    }}
                                >
                                    Order Summary
                                </h2>

                                {/* Cart Items */}
                                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                                    {cart?.items?.map(item => (
                                        <div key={item.cartItemId} className="flex gap-3">
                                            <img
                                                src={item.productImage || FALLBACK_IMAGE}
                                                alt={item.productName}
                                                className="w-14 h-14 object-cover rounded"
                                                onError={(e) => {
                                                    handleImageError(e)
                                                }}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p
                                                    className="text-sm truncate"
                                                    style={{
                                                        fontFamily: 'var(--font-family)',
                                                        color: 'var(--color-text-dark)'
                                                    }}
                                                >
                                                    {item.productName}
                                                </p>
                                                <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>
                                            <span
                                                className="text-sm font-medium"
                                                style={{ color: 'var(--color-text-dark)' }}
                                            >
                                                ₹{item.itemTotal?.toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Totals */}
                                <div
                                    className="border-t pt-4 space-y-2"
                                    style={{ borderColor: 'var(--color-border)' }}
                                >
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--color-text-medium)' }}>
                                            Subtotal ({cart?.totalItems} items)
                                        </span>
                                        <span style={{ color: 'var(--color-text-dark)' }}>
                                            ₹{cart?.subtotal?.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: 'var(--color-text-medium)' }}>Shipping</span>
                                        <span style={{ color: shippingCost === 0 ? 'var(--color-success-dark)' : 'var(--color-text-dark)' }}>
                                            {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                                        </span>
                                    </div>
                                    {shippingCost === 0 && (
                                        <p className="text-xs" style={{ color: 'var(--color-success-dark)' }}>
                                            ✓ Free shipping on orders above ₹999
                                        </p>
                                    )}
                                </div>

                                <div
                                    className="border-t pt-4 mt-4 flex justify-between font-semibold text-lg"
                                    style={{ borderColor: 'var(--color-border)' }}
                                >
                                    <span style={{ color: 'var(--color-text-dark)' }}>Total</span>
                                    <span style={{ color: 'var(--color-primary)' }}>
                                        ₹{total.toLocaleString('en-IN')}
                                    </span>
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    fullWidth
                                    loading={placing}
                                    className="mt-6"
                                >
                                    {placing ? 'Placing Order...' : 'Place Order'}
                                </Button>

                                <p
                                    className="text-xs text-center mt-4"
                                    style={{ color: 'var(--color-text-light)' }}
                                >
                                    By placing this order, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
