import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function CartPage() {
    const navigate = useNavigate()
    const [cart, setCart] = useState(null)
    const [loading, setLoading] = useState(true)
    const [updating, setUpdating] = useState(null) // Track which item is updating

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

            if (data.success) {
                setCart(data.data)
            }
        } catch (error) {
            console.error('Failed to fetch cart:', error)
        } finally {
            setLoading(false)
        }
    }

    const updateQuantity = async (cartItemId, quantity) => {
        const headers = getAuthHeaders()
        if (!headers) return

        setUpdating(cartItemId)
        try {
            const response = await fetch(`${API_BASE}/cart/items/${cartItemId}?quantity=${quantity}`, {
                method: 'PUT',
                headers
            })
            const data = await response.json()

            if (data.success) {
                setCart(data.data)
            } else {
                alert(data.message || 'Failed to update quantity')
            }
        } catch (error) {
            console.error('Failed to update cart:', error)
        } finally {
            setUpdating(null)
        }
    }

    const removeItem = async (cartItemId) => {
        const headers = getAuthHeaders()
        if (!headers) return

        setUpdating(cartItemId)
        try {
            const response = await fetch(`${API_BASE}/cart/items/${cartItemId}`, {
                method: 'DELETE',
                headers
            })
            const data = await response.json()

            if (data.success) {
                setCart(data.data)
            }
        } catch (error) {
            console.error('Failed to remove item:', error)
        } finally {
            setUpdating(null)
        }
    }

    const clearCart = async () => {
        if (!confirm('Are you sure you want to clear your cart?')) return

        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/cart`, {
                method: 'DELETE',
                headers
            })
            const data = await response.json()

            if (data.success) {
                setCart(data.data)
            }
        } catch (error) {
            console.error('Failed to clear cart:', error)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex gap-4 py-4 border-b last:border-0">
                                    <div className="w-24 h-24 bg-gray-200 rounded" />
                                    <div className="flex-1">
                                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                                        <div className="h-4 bg-gray-200 rounded w-1/4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const isEmpty = !cart?.items || cart.items.length === 0

    return (
        <div style={{ backgroundColor: 'var(--color-gray-light)', minHeight: '100vh', paddingBottom: '60px' }}>
            <Header />

            <div className="max-w-6xl mx-auto px-4 py-12">
                {/* Checkout Progress */}
                {!isEmpty && (
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-lg shadow-primary/20">1</div>
                                <span className="text-xs font-bold text-primary">Cart</span>
                            </div>
                            <div className="w-20 h-[2px] bg-gray mb-6" />
                            <div className="flex flex-col items-center gap-2 opacity-40">
                                <div className="w-10 h-10 rounded-full bg-white border-2 border-gray flex items-center justify-center font-bold">2</div>
                                <span className="text-xs font-medium">Checkout</span>
                            </div>
                            <div className="w-20 h-[2px] bg-gray mb-6" />
                            <div className="flex flex-col items-center gap-2 opacity-40">
                                <div className="w-10 h-10 rounded-full bg-white border-2 border-gray flex items-center justify-center font-bold">3</div>
                                <span className="text-xs font-medium">Payment</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Page Header */}
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-dark mb-1">Your Shopping Nest</h1>
                        <p className="text-light">You have {cart?.totalItems || 0} items in your cart</p>
                    </div>
                    {!isEmpty && (
                        <button
                            onClick={clearCart}
                            className="text-sm font-medium text-error hover:bg-error/10 px-4 py-2 rounded-lg transition-colors"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {isEmpty ? (
                    /* Empty Cart Redesign */
                    <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-border">
                        <div className="w-24 h-24 bg-gray-light rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-dark mb-2">Your nest is currently empty</h2>
                        <p className="text-light max-w-xs mx-auto mb-8">Ready to fill it with amazing sounds? Explore our latest collection!</p>
                        <Link to="/products">
                            <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/25 transition-all">
                                Discover Products
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Cart Items */}
                        <div className="lg:col-span-8">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
                                <div className="divide-y divide-gray-light">
                                    {cart.items.map(item => (
                                        <div
                                            key={item.cartItemId}
                                            className={`py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-6 ${updating === item.cartItemId ? 'opacity-50' : ''}`}
                                        >
                                            {/* Product Image */}
                                            <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                                                <div className="w-full sm:w-32 aspect-square bg-gray-light rounded-2xl overflow-hidden p-4">
                                                    <img
                                                        src={item.productImage || '/images/headphone1.png'}
                                                        alt={item.productName}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                            </Link>

                                            {/* Product Info */}
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <Link
                                                        to={`/product/${item.productId}`}
                                                        className="text-lg font-bold text-dark hover:text-primary transition-colors line-clamp-1"
                                                    >
                                                        {item.productName}
                                                    </Link>
                                                    <p className="text-lg font-bold text-dark">
                                                        ₹{item.itemTotal?.toLocaleString('en-IN')}
                                                    </p>
                                                </div>

                                                <p className="text-sm text-light mb-4">
                                                    ₹{item.price?.toLocaleString('en-IN')} per unit
                                                </p>

                                                {/* Controls */}
                                                <div className="flex items-center justify-between mt-auto">
                                                    <div className="flex items-center bg-gray-light rounded-xl p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                                            disabled={updating === item.cartItemId}
                                                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-all disabled:opacity-50"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 12H4" />
                                                            </svg>
                                                        </button>
                                                        <span className="w-12 text-center font-bold">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                                            disabled={updating === item.cartItemId || item.quantity >= item.availableStock}
                                                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-all disabled:opacity-50"
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                                            </svg>
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeItem(item.cartItemId)}
                                                        disabled={updating === item.cartItemId}
                                                        className="text-error font-semibold text-sm flex items-center gap-2 hover:bg-error/5 px-4 py-2 rounded-xl transition-all"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-4">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-border sticky top-28">
                                <h2 className="text-2xl font-bold text-dark mb-6">Summary</h2>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between py-2">
                                        <span className="text-light">Subtotal</span>
                                        <span className="font-semibold text-dark">₹{cart.subtotal?.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between py-2">
                                        <span className="text-light">Shipping</span>
                                        <span className="text-success font-semibold italic">Free Shipping</span>
                                    </div>
                                    <div className="flex justify-between py-2">
                                        <span className="text-light">Tax</span>
                                        <span className="font-semibold text-dark">Calculated at Payment</span>
                                    </div>
                                    <div className="border-t border-gray-light pt-6 mt-2 flex justify-between items-end">
                                        <span className="text-lg font-bold text-dark">Total</span>
                                        <span className="text-3xl font-bold text-primary">
                                            ₹{cart.subtotal?.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    className="w-full bg-primary text-white py-5 rounded-2xl text-lg font-bold hover:bg-primary-dark shadow-xl shadow-primary/25 transition-all mb-4"
                                    onClick={() => navigate('/checkout')}
                                >
                                    Go to Checkout
                                </button>

                                <p className="text-center text-xs text-light">
                                    Free returns & exchange within 30 days.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    )
}
