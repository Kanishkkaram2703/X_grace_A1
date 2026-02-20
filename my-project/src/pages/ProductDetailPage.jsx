import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const API_BASE = 'http://localhost:8080/api'

export default function ProductDetailPage() {
    const { productId } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [selectedImage, setSelectedImage] = useState(0)
    const [quantity, setQuantity] = useState(1)
    const [addingToCart, setAddingToCart] = useState(false)
    const [selectedColor, setSelectedColor] = useState(0)
    const [isWishlisted, setIsWishlisted] = useState(false)

    useEffect(() => {
        fetchProduct()
    }, [productId])

    const fetchProduct = async () => {
        try {
            const response = await fetch(`${API_BASE}/products/${productId}`)
            const data = await response.json()
            if (data.success) {
                setProduct(data.data)
            } else {
                navigate('/products')
            }
        } catch (error) {
            console.error('Failed to fetch product:', error)
            navigate('/products')
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = async () => {
        setAddingToCart(true)
        try {
            const token = localStorage.getItem('token')
            if (!token) { navigate('/login'); return }
            const response = await fetch(`${API_BASE}/cart/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId: parseInt(productId), quantity })
            })
            const data = await response.json()
            if (data.success) { navigate('/cart') }
            else { alert(data.message || 'Failed to add to cart') }
        } catch (error) {
            console.error('Failed to add to cart:', error)
            alert('Failed to add to cart. Please try again.')
        } finally { setAddingToCart(false) }
    }

    const handleBuyNow = async () => {
        setAddingToCart(true)
        try {
            const token = localStorage.getItem('token')
            if (!token) { navigate('/login'); return }
            const response = await fetch(`${API_BASE}/cart/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ productId: parseInt(productId), quantity })
            })
            const data = await response.json()
            if (data.success) { navigate('/checkout') }
            else { alert(data.message || 'Failed') }
        } catch (error) {
            alert('Failed. Please try again.')
        } finally { setAddingToCart(false) }
    }

    const handleWishlist = () => {
        setIsWishlisted(!isWishlisted)
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
        if (!isWishlisted) {
            wishlist.push({ productId: parseInt(productId), addedAt: new Date().toISOString() })
            localStorage.setItem('wishlist', JSON.stringify(wishlist))
        } else {
            localStorage.setItem('wishlist', JSON.stringify(wishlist.filter(w => w.productId !== parseInt(productId))))
        }
    }

    // Simulated data for Amazon-style features
    const mrpMultiplier = 1.7
    const discountPercent = Math.round((1 - 1 / mrpMultiplier) * 100)

    const colorVariants = [
        { name: 'Midnight Black', hex: '#2D2D2D' },
        { name: 'Arctic White', hex: '#F5F5F5' },
        { name: 'Ocean Blue', hex: '#5B7C99' },
    ]

    const offers = [
        { type: 'Cashback', desc: 'Upto ₹500 cashback on CartNest Pay Balance' },
        { type: 'Bank Offer', desc: 'Upto ₹1,500 discount on select Credit Cards' },
        { type: 'Partner Offers', desc: 'Get GST invoice and save up to 18% on business purchases' },
    ]

    const serviceBadges = [
        { icon: '🔄', label: '10 Days Replacement' },
        { icon: '🚚', label: 'Free Delivery' },
        { icon: '🛡️', label: '1 Year Warranty' },
        { icon: '💰', label: 'Pay on Delivery' },
        { icon: '⭐', label: 'Top Brand' },
        { icon: '📦', label: 'CartNest Delivered' },
    ]

    if (loading) {
        return (
            <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
                <Header />
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 32px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr 300px', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[...Array(4)].map((_, i) => (
                                <div key={i} style={{ width: '60px', height: '60px', backgroundColor: '#f0f0f0', borderRadius: '4px' }} />
                            ))}
                        </div>
                        <div style={{ aspectRatio: '1', backgroundColor: '#f0f0f0', borderRadius: '8px' }} />
                        <div style={{ padding: '16px' }}>
                            <div style={{ height: '24px', backgroundColor: '#f0f0f0', borderRadius: '4px', marginBottom: '12px' }} />
                            <div style={{ height: '16px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '60%', marginBottom: '12px' }} />
                            <div style={{ height: '32px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '40%' }} />
                        </div>
                        <div style={{ padding: '16px', border: '1px solid #e8e8e8', borderRadius: '8px' }}>
                            <div style={{ height: '24px', backgroundColor: '#f0f0f0', borderRadius: '4px', marginBottom: '12px' }} />
                            <div style={{ height: '40px', backgroundColor: '#f0f0f0', borderRadius: '4px' }} />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (!product) return null

    const images = product.images?.length > 0
        ? product.images
        : [{ imageUrl: product.imageUrl || FALLBACK_IMAGE, isPrimary: true }]

    const price = product.price || 0
    const mrp = Math.round(price * mrpMultiplier)

    const specs = [
        { key: 'Brand', value: product.categoryName || 'CartNest' },
        { key: 'Model', value: product.name },
        { key: 'Colour', value: colorVariants[selectedColor]?.name || 'Midnight Black' },
        { key: 'Connectivity', value: 'Bluetooth 5.3 / Wired' },
        { key: 'Form Factor', value: 'Over Ear' },
    ]

    const aboutItems = product.description
        ? product.description.split('. ').filter(s => s.trim()).map(s => s.trim().endsWith('.') ? s.trim() : s.trim() + '.')
        : [
            'Premium sound quality with deep bass and crystal-clear highs.',
            'Active noise cancellation for immersive listening experience.',
            'Up to 40 hours of battery life on a single charge.',
            'Comfortable memory foam ear cushions for extended wear.',
            'Quick charge — 10 minutes gives you 3 hours of playback.',
        ]

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
            <Header />

            {/* Breadcrumb */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '12px 32px' }}>
                <nav style={{ fontFamily: 'var(--font-family)', fontSize: '13px', color: '#888' }}>
                    <a href="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Home</a>
                    {' › '}
                    <a href="/products" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Products</a>
                    {' › '}
                    {product.categoryName && (
                        <>
                            <span style={{ color: 'var(--color-primary)' }}>{product.categoryName}</span>
                            {' › '}
                        </>
                    )}
                    <span style={{ color: '#555' }}>{product.name}</span>
                </nav>
            </div>

            {/* ========== MAIN PRODUCT LAYOUT ========== */}
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '8px 32px 60px',
                    display: 'grid',
                    gridTemplateColumns: '80px 400px 1fr 280px',
                    gap: '20px',
                    alignItems: 'start',
                }}
            >
                {/* Column 1: Vertical Thumbnails */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'sticky', top: '100px' }}>
                    {images.map((img, i) => (
                        <button
                            key={img.imageId || i}
                            onClick={() => setSelectedImage(i)}
                            style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                border: selectedImage === i ? '2px solid var(--color-primary)' : '2px solid #e8e8e8',
                                cursor: 'pointer',
                                padding: '2px',
                                backgroundColor: '#fff',
                                transition: 'border-color 0.15s ease',
                            }}
                        >
                            <img
                                src={img.imageUrl}
                                alt={`${product.name} ${i + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px' }}
                                onError={handleImageError}
                            />
                        </button>
                    ))}
                    {images.length > 5 && (
                        <div
                            style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '4px',
                                border: '2px solid #e8e8e8',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: '#888',
                            }}
                        >
                            5+
                        </div>
                    )}
                </div>

                {/* Column 2: Main Product Image */}
                <div style={{ position: 'sticky', top: '100px' }}>
                    <div
                        style={{
                            border: '1px solid #e8e8e8',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            backgroundColor: '#fff',
                            position: 'relative',
                        }}
                    >
                        <img
                            src={images[selectedImage]?.imageUrl}
                            alt={product.name}
                            style={{ width: '100%', aspectRatio: '1', objectFit: 'contain', padding: '20px' }}
                            onError={handleImageError}
                        />
                        {/* Share button */}
                        <button
                            style={{
                                position: 'absolute', top: '12px', right: '12px',
                                width: '36px', height: '36px', borderRadius: '50%',
                                backgroundColor: '#fff', border: '1px solid #e8e8e8',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', fontSize: '16px',
                            }}
                        >
                            ↗
                        </button>
                    </div>
                    <p style={{ textAlign: 'center', fontSize: '12px', color: '#888', marginTop: '8px', fontFamily: 'var(--font-family)' }}>
                        Click to see full view
                    </p>
                </div>

                {/* Column 3: Product Info (Amazon center column) */}
                <div style={{ fontFamily: 'var(--font-family)' }}>
                    {/* Title */}
                    <h1
                        style={{
                            fontSize: '22px',
                            fontWeight: 500,
                            color: '#0F1111',
                            lineHeight: 1.35,
                            marginBottom: '8px',
                        }}
                    >
                        {product.name}
                    </h1>

                    {/* Brand */}
                    <p style={{ fontSize: '14px', color: 'var(--color-primary)', marginBottom: '8px' }}>
                        Visit the {product.categoryName || 'CartNest'} Store
                    </p>

                    {/* Rating */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: '#0F1111' }}>
                            {product.rating || 4.5}
                        </span>
                        <div style={{ display: 'flex', gap: '1px' }}>
                            {[1, 2, 3, 4, 5].map(star => (
                                <svg key={star} width="16" height="16" viewBox="0 0 24 24">
                                    <path
                                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                                        fill={star <= Math.floor(product.rating || 4.5) ? '#FFB800' : (star - 0.5 <= (product.rating || 4.5) ? '#FFB800' : '#E0E0E0')}
                                    />
                                </svg>
                            ))}
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--color-primary)' }}>
                            ({product.reviewCount || 121} ratings)
                        </span>
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid #e8e8e8', margin: '12px 0' }} />

                    {/* Price */}
                    <div style={{ marginBottom: '8px' }}>
                        <span style={{ color: '#cc0c39', fontSize: '14px', fontWeight: 500 }}>
                            -{discountPercent}%
                        </span>
                        <span style={{ fontSize: '28px', fontWeight: 400, color: '#0F1111', marginLeft: '8px' }}>
                            ₹{price.toLocaleString('en-IN')}
                        </span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#565959', marginBottom: '4px' }}>
                        M.R.P.: <span style={{ textDecoration: 'line-through' }}>₹{mrp.toLocaleString('en-IN')}</span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#565959', marginBottom: '4px' }}>
                        Inclusive of all taxes
                    </p>
                    <p style={{ fontSize: '13px', color: '#0F1111', marginBottom: '16px' }}>
                        EMI starts at ₹{Math.round(price / 12).toLocaleString('en-IN')} per month.{' '}
                        <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>EMI options ▾</span>
                    </p>

                    {/* Offers */}
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <span style={{ fontSize: '14px' }}>🏷️</span>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F1111' }}>Offers</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                            {offers.map((offer, i) => (
                                <div
                                    key={i}
                                    style={{
                                        padding: '12px',
                                        border: '1px solid #e8e8e8',
                                        borderRadius: '8px',
                                    }}
                                >
                                    <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F1111', marginBottom: '4px' }}>
                                        {offer.type}
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#565959', lineHeight: 1.4 }}>
                                        {offer.desc}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Service badges */}
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #e8e8e8' }}>
                        {serviceBadges.map((badge, i) => (
                            <div key={i} style={{ textAlign: 'center', flex: '0 0 auto' }}>
                                <div style={{ fontSize: '24px', marginBottom: '4px' }}>{badge.icon}</div>
                                <div style={{ fontSize: '11px', color: '#565959', maxWidth: '70px', lineHeight: 1.3 }}>
                                    {badge.label}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Color Variants */}
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ fontSize: '14px', color: '#0F1111', marginBottom: '12px' }}>
                            Colour: <strong>{colorVariants[selectedColor]?.name}</strong>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {colorVariants.map((color, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedColor(i)}
                                    style={{
                                        width: '80px',
                                        padding: '8px',
                                        border: selectedColor === i ? '2px solid var(--color-primary)' : '1px solid #e8e8e8',
                                        borderRadius: '8px',
                                        backgroundColor: '#fff',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            backgroundColor: color.hex,
                                            margin: '0 auto 6px',
                                            border: '1px solid #e8e8e8',
                                        }}
                                    />
                                    <div style={{ fontSize: '11px', color: '#0F1111' }}>₹{price.toLocaleString('en-IN')}</div>
                                    <div style={{ fontSize: '10px', color: '#888', textDecoration: 'line-through' }}>₹{mrp.toLocaleString('en-IN')}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Specs Table */}
                    <div style={{ marginBottom: '24px' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <tbody>
                                {specs.map((spec, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                        <td style={{ padding: '8px 16px 8px 0', fontSize: '13px', fontWeight: 600, color: '#0F1111', width: '140px', verticalAlign: 'top' }}>
                                            {spec.key}
                                        </td>
                                        <td style={{ padding: '8px 0', fontSize: '13px', color: '#565959' }}>
                                            {spec.value}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* About this item */}
                    <div>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0F1111', marginBottom: '12px' }}>
                            About this item
                        </h3>
                        <ul style={{ margin: 0, paddingLeft: '18px' }}>
                            {aboutItems.map((item, i) => (
                                <li
                                    key={i}
                                    style={{
                                        fontSize: '13px',
                                        color: '#333',
                                        lineHeight: 1.6,
                                        marginBottom: '6px',
                                    }}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Column 4: Buy Box (Amazon right sidebar) */}
                <div
                    style={{
                        border: '1px solid #D5D9D9',
                        borderRadius: '8px',
                        padding: '20px',
                        position: 'sticky',
                        top: '100px',
                        fontFamily: 'var(--font-family)',
                    }}
                >
                    {/* Price */}
                    <div style={{ fontSize: '26px', fontWeight: 400, color: '#0F1111', marginBottom: '8px' }}>
                        ₹{price.toLocaleString('en-IN')}
                        <sup style={{ fontSize: '14px', verticalAlign: 'super' }}>00</sup>
                    </div>

                    {/* Delivery info */}
                    <p style={{ fontSize: '13px', color: '#565959', marginBottom: '4px' }}>
                        <strong style={{ color: '#0F1111' }}>FREE delivery</strong>{' '}
                        <strong>Wednesday, {new Date(Date.now() + 3 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</strong>
                    </p>
                    <p style={{ fontSize: '12px', color: '#565959', marginBottom: '16px' }}>
                        Or fastest delivery <strong>Tomorrow</strong>. Order within{' '}
                        <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>2 hrs 41 mins</span>
                    </p>

                    {/* Stock Status */}
                    <div style={{ marginBottom: '16px' }}>
                        {product.stock > 0 ? (
                            <span style={{ fontSize: '16px', fontWeight: 600, color: '#007600' }}>
                                In stock
                            </span>
                        ) : (
                            <span style={{ fontSize: '16px', fontWeight: 600, color: '#cc0c39' }}>
                                Currently unavailable
                            </span>
                        )}
                    </div>

                    {/* Seller info */}
                    <div style={{ fontSize: '12px', color: '#565959', marginBottom: '4px' }}>
                        Ships from: <span style={{ color: '#0F1111' }}>CartNest</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#565959', marginBottom: '16px' }}>
                        Sold by: <span style={{ color: 'var(--color-primary)' }}>CartNest Official</span>
                    </div>

                    {/* Quantity */}
                    {product.stock > 0 && (
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ fontSize: '13px', color: '#0F1111', fontWeight: 500 }}>Quantity: </label>
                            <select
                                value={quantity}
                                onChange={(e) => setQuantity(parseInt(e.target.value))}
                                style={{
                                    padding: '6px 24px 6px 10px',
                                    border: '1px solid #D5D9D9',
                                    borderRadius: '8px',
                                    backgroundColor: '#F0F2F2',
                                    fontSize: '13px',
                                    cursor: 'pointer',
                                    marginLeft: '8px',
                                }}
                            >
                                {[...Array(Math.min(product.stock || 10, 10))].map((_, i) => (
                                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Add to Cart */}
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0 || addingToCart}
                        style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#FFD814',
                            border: '1px solid #FCD200',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: 500,
                            color: '#0F1111',
                            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                            marginBottom: '8px',
                            opacity: product.stock === 0 ? 0.5 : 1,
                            fontFamily: 'var(--font-family)',
                        }}
                    >
                        {addingToCart ? 'Adding...' : 'Add to Cart'}
                    </button>

                    {/* Buy Now */}
                    <button
                        onClick={handleBuyNow}
                        disabled={product.stock === 0 || addingToCart}
                        style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#FFA41C',
                            border: '1px solid #FF8F00',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: 500,
                            color: '#0F1111',
                            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                            marginBottom: '12px',
                            opacity: product.stock === 0 ? 0.5 : 1,
                            fontFamily: 'var(--font-family)',
                        }}
                    >
                        Buy Now
                    </button>

                    {/* Secure Transaction */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                        <span style={{ fontSize: '14px' }}>🔒</span>
                        <span style={{ fontSize: '12px', color: 'var(--color-primary)' }}>Secure transaction</span>
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid #e8e8e8', margin: '12px 0' }} />

                    {/* Add to Wishlist */}
                    <button
                        onClick={handleWishlist}
                        style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#fff',
                            border: '1px solid #D5D9D9',
                            borderRadius: '20px',
                            fontSize: '13px',
                            color: '#0F1111',
                            cursor: 'pointer',
                            fontFamily: 'var(--font-family)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                        }}
                    >
                        <svg width="16" height="16" fill={isWishlisted ? '#E84141' : 'none'} stroke={isWishlisted ? '#E84141' : '#555'} viewBox="0 0 24 24" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {isWishlisted ? 'Added to Wish List' : 'Add to Wish List'}
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    )
}
