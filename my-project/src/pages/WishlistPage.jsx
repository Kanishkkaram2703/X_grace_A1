import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'

export default function WishlistPage() {
    const [wishlist, setWishlist] = useState([])

    useEffect(() => {
        // Load wishlist from localStorage
        const stored = localStorage.getItem('wishlist')
        if (stored) {
            setWishlist(JSON.parse(stored))
        }
    }, [])

    const saveWishlist = (items) => {
        setWishlist(items)
        localStorage.setItem('wishlist', JSON.stringify(items))
    }

    const removeFromWishlist = (productId) => {
        const updated = wishlist.filter(item => item.productId !== productId)
        saveWishlist(updated)
    }

    const isEmpty = wishlist.length === 0

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-5xl mx-auto px-4 py-8">
                <h1
                    className="mb-8"
                    style={{
                        fontFamily: 'var(--font-family)',
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-medium)',
                        color: 'var(--color-text-dark)'
                    }}
                >
                    My Wishlist
                    {!isEmpty && (
                        <span className="text-base font-normal ml-2" style={{ color: 'var(--color-text-light)' }}>
                            ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
                        </span>
                    )}
                </h1>

                {isEmpty ? (
                    <div className="bg-white rounded-lg p-12 text-center">
                        <svg
                            className="w-20 h-20 mx-auto mb-4"
                            style={{ color: 'var(--color-border)' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <h2
                            className="text-lg mb-2"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            Your wishlist is empty
                        </h2>
                        <p
                            className="mb-6"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-light)'
                            }}
                        >
                            Save products you love to your wishlist for later
                        </p>
                        <Link to="/products">
                            <Button variant="primary">
                                Explore Products
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {wishlist.map(item => (
                            <div key={item.productId} className="bg-white rounded-lg overflow-hidden group">
                                <Link to={`/product/${item.productId}`} className="block relative">
                                    <img
                                        src={item.imageUrl || FALLBACK_IMAGE}
                                        alt={item.name}
                                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                                        onError={(e) => {
                                            handleImageError(e)
                                        }}
                                    />
                                </Link>
                                <div className="p-4">
                                    <Link to={`/product/${item.productId}`}>
                                        <h3
                                            className="font-medium truncate mb-1 hover:text-[#2C5F2D] transition-colors"
                                            style={{
                                                fontFamily: 'var(--font-family)',
                                                color: 'var(--color-text-dark)'
                                            }}
                                        >
                                            {item.name}
                                        </h3>
                                    </Link>
                                    <p
                                        className="font-semibold mb-3"
                                        style={{ color: 'var(--color-primary)' }}
                                    >
                                        ₹{item.price?.toLocaleString('en-IN')}
                                    </p>
                                    <div className="flex gap-2">
                                        <Link to={`/product/${item.productId}`} className="flex-1">
                                            <Button variant="primary" size="sm" fullWidth>
                                                View Product
                                            </Button>
                                        </Link>
                                        <button
                                            onClick={() => removeFromWishlist(item.productId)}
                                            className="px-3 py-2 border rounded-lg text-sm hover:bg-red-50 transition-colors"
                                            style={{ borderColor: 'var(--color-border)', color: '#DC2626' }}
                                            title="Remove from wishlist"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
