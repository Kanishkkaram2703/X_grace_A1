import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'

const API_BASE = 'http://localhost:8080/api'

const BRANDS = ['Sony', 'boAt', 'JBL', 'Noise', 'Samsung', 'Apple', 'Marshall', 'OnePlus', 'Sennheiser', 'pTron']

const PRICE_RANGES = [
    { label: 'Under ₹2,000', min: 0, max: 2000 },
    { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
    { label: '₹5,000 - ₹15,000', min: 5000, max: 15000 },
    { label: '₹15,000 - ₹30,000', min: 15000, max: 30000 },
    { label: 'Over ₹30,000', min: 30000, max: 999999 },
]

// Simulated metadata for display — these would normally come from backend
function getProductMeta(product) {
    const price = Number(product.price) || 0
    const mrp = Math.round(price * 1.6 + 200) // Simulated MRP
    const discount = Math.round(((mrp - price) / mrp) * 100)
    const rating = (3.5 + Math.random() * 1.5).toFixed(1)
    const reviewCount = Math.floor(1000 + Math.random() * 25000)
    const boughtCount = price < 2000 ? '5K+' : price < 10000 ? '3K+' : '1K+'

    // Extract brand from product name (first word usually)
    const brandNames = BRANDS.map(b => b.toLowerCase())
    const words = product.name.split(' ')
    let brand = words[0]
    for (const word of words) {
        if (brandNames.includes(word.toLowerCase())) {
            brand = BRANDS.find(b => b.toLowerCase() === word.toLowerCase()) || word
            break
        }
    }

    return { mrp, discount, rating: parseFloat(rating), reviewCount, boughtCount, brand }
}

// Star rating component
function StarRating({ rating, reviewCount }) {
    const fullStars = Math.floor(rating)
    const hasHalf = rating - fullStars >= 0.3
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#de7921', fontSize: '13px', fontWeight: 600 }}>{rating}</span>
            <span style={{ display: 'inline-flex', gap: '1px' }}>
                {[...Array(fullStars)].map((_, i) => (
                    <span key={`f${i}`} style={{ color: '#de7921', fontSize: '14px' }}>★</span>
                ))}
                {hasHalf && <span style={{ color: '#de7921', fontSize: '14px' }}>★</span>}
                {[...Array(emptyStars)].map((_, i) => (
                    <span key={`e${i}`} style={{ color: '#ccc', fontSize: '14px' }}>★</span>
                ))}
            </span>
            <span style={{ color: '#007185', fontSize: '13px', cursor: 'pointer' }}>
                ({reviewCount >= 1000 ? `${(reviewCount / 1000).toFixed(1)}K` : reviewCount})
            </span>
        </span>
    )
}

export default function ProductListPage() {
    const [searchParams] = useSearchParams()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedBrands, setSelectedBrands] = useState([])
    const [selectedPriceRange, setSelectedPriceRange] = useState(null)
    const [minRating, setMinRating] = useState(0)
    const [sortBy, setSortBy] = useState('featured')
    const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false)

    const [showAllBrands, setShowAllBrands] = useState(false)
    const [categories, setCategories] = useState([])
    const [hoveredProduct, setHoveredProduct] = useState(null)
    const [priceMin, setPriceMin] = useState('')
    const [priceMax, setPriceMax] = useState('')
    const [addingToCartId, setAddingToCartId] = useState(null)

    const searchQuery = searchParams.get('search')
    const categoryParam = searchParams.get('category')

    useEffect(() => {
        fetchCategories()
        fetchProducts()
    }, [categoryParam, searchQuery])

    const fetchCategories = async () => {
        try {
            const response = await fetch(`${API_BASE}/categories?flat=true`)
            const data = await response.json()
            if (data.success) setCategories(data.data || [])
        } catch {
            setCategories([])
        }
    }

    const fetchProducts = async () => {
        setLoading(true)
        try {
            let url = `${API_BASE}/products`
            const params = new URLSearchParams()
            if (searchQuery) params.append('search', searchQuery)
            else if (categoryParam) params.append('categoryId', categoryParam)
            if (params.toString()) url += `?${params.toString()}`

            const response = await fetch(url)
            const data = await response.json()

            if (data.success && data.data?.length > 0) {
                // Map API response to our display format
                const mapped = data.data.map(p => {
                    const meta = getProductMeta(p)
                    // Get primary image or first image
                    const primaryImage = p.images?.find(img => img.isPrimary)
                    const firstImage = p.images?.[0]
                    const imageUrl = primaryImage?.imageUrl || firstImage?.imageUrl || `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none"><rect width="200" height="200" fill="%23F3F4F6"/><rect x="60" y="50" width="80" height="100" rx="12" stroke="%239CA3AF" stroke-width="3" fill="none"/><path d="M70 60 Q100 30 130 60" stroke="%239CA3AF" stroke-width="3" fill="none"/><circle cx="85" cy="95" r="15" stroke="%239CA3AF" stroke-width="2" fill="none"/><circle cx="115" cy="95" r="15" stroke="%239CA3AF" stroke-width="2" fill="none"/><text x="100" y="175" text-anchor="middle" fill="%239CA3AF" font-size="12" font-family="Arial">No Image</text></svg>')}`

                    return {
                        productId: p.productId,
                        name: p.name,
                        description: p.description,
                        price: Number(p.price),
                        stock: p.stock,
                        categoryName: p.categoryName,
                        categoryId: p.categoryId,
                        imageUrl,
                        images: p.images || [],
                        brand: meta.brand,
                        mrp: meta.mrp,
                        rating: meta.rating,
                        reviewCount: meta.reviewCount,
                        boughtCount: meta.boughtCount,
                        freeDelivery: true,
                        deliveryDate: getDeliveryDate(2),
                        fastestDelivery: getDeliveryDate(1),
                        isSponsored: false,
                    }
                })
                setProducts(mapped)
            } else {
                setProducts([])
            }
        } catch (err) {
            console.error('Failed to fetch products:', err)
            setProducts([])
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = async (productId) => {
        setAddingToCartId(productId)
        try {
            const token = localStorage.getItem('token')
            if (!token) {
                window.location.href = '/login'
                return
            }
            const response = await fetch(`${API_BASE}/cart/items`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ productId, quantity: 1 })
            })
            const data = await response.json()
            if (data.success) {
                alert('✅ Added to cart!')
            } else {
                alert(data.message || 'Failed to add to cart')
            }
        } catch {
            alert('Please login first to add items to cart')
        } finally {
            setAddingToCartId(null)
        }
    }

    // Helper — get a delivery date string
    function getDeliveryDate(daysFromNow) {
        const d = new Date(Date.now() + daysFromNow * 86400000)
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
    }

    // Apply filters
    const filteredProducts = useMemo(() => {
        let result = [...products]

        if (selectedBrands.length > 0) {
            result = result.filter(p => selectedBrands.includes(p.brand))
        }
        if (selectedPriceRange) {
            result = result.filter(p => p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max)
        }
        if (priceMin || priceMax) {
            const min = priceMin ? Number(priceMin) : 0
            const max = priceMax ? Number(priceMax) : 999999
            result = result.filter(p => p.price >= min && p.price <= max)
        }
        if (minRating > 0) {
            result = result.filter(p => p.rating >= minRating)
        }
        if (freeDeliveryOnly) {
            result = result.filter(p => p.freeDelivery)
        }
        switch (sortBy) {
            case 'price-low': result.sort((a, b) => a.price - b.price); break
            case 'price-high': result.sort((a, b) => b.price - a.price); break
            case 'rating': result.sort((a, b) => b.rating - a.rating); break
            case 'newest': result.sort((a, b) => (b.productId || 0) - (a.productId || 0)); break
            default: break
        }

        return result
    }, [products, selectedBrands, selectedPriceRange, minRating, freeDeliveryOnly, sortBy, priceMin, priceMax])

    const toggleBrand = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        )
    }

    // Styles
    const s = {
        page: { backgroundColor: '#EAEDED', minHeight: '100vh', fontFamily: 'Arial, sans-serif' },
        container: { maxWidth: '1500px', margin: '0 auto', display: 'flex', gap: '0', padding: '0' },
        sidebar: {
            width: '240px', minWidth: '240px', backgroundColor: '#fff', padding: '16px 20px',
            borderRight: '1px solid #ddd', position: 'sticky', top: '0', height: '100vh', overflowY: 'auto',
        },
        sidebarTitle: { fontSize: '13px', fontWeight: 700, color: '#0F1111', marginBottom: '8px', marginTop: '16px' },
        sidebarFirstTitle: { fontSize: '13px', fontWeight: 700, color: '#0F1111', marginBottom: '8px', marginTop: '0' },
        checkboxRow: {
            display: 'flex', alignItems: 'center', gap: '6px', padding: '3px 0',
            cursor: 'pointer', fontSize: '13px', color: '#0F1111',
        },
        checkbox: { width: '16px', height: '16px', accentColor: '#e77600', cursor: 'pointer' },
        divider: { borderTop: '1px solid #DDD', margin: '12px 0' },
        main: { flex: 1, padding: '12px 16px', backgroundColor: '#fff' },
        resultBar: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingBottom: '12px', borderBottom: '1px solid #DDD', marginBottom: '12px',
        },
        productCard: { display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid #eee' },
        productImg: {
            width: '220px', height: '220px', objectFit: 'contain', flexShrink: 0, cursor: 'pointer',
            backgroundColor: '#F7F7F7', borderRadius: '4px', padding: '8px', transition: 'transform 0.2s',
        },
        productInfo: { flex: 1, minWidth: 0 },
        productTitle: {
            fontSize: '16px', fontWeight: 400, color: '#0F1111', lineHeight: 1.4, marginBottom: '4px',
            cursor: 'pointer', textDecoration: 'none', display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        },
        priceSection: { display: 'flex', alignItems: 'baseline', gap: '6px', margin: '8px 0 4px', flexWrap: 'wrap' },
        price: { fontSize: '22px', fontWeight: 400, color: '#0F1111' },
        mrp: { fontSize: '13px', color: '#565959', textDecoration: 'line-through' },
        discount: { fontSize: '13px', fontWeight: 400, color: '#CC0C39' },
        delivery: { fontSize: '13px', color: '#0F1111', margin: '6px 0' },
        addToCartBtn: {
            padding: '7px 16px', fontSize: '13px', fontWeight: 400, backgroundColor: '#FFD814',
            border: '1px solid #FCD200', borderRadius: '20px', cursor: 'pointer',
            color: '#0F1111', marginTop: '8px', transition: 'background-color 0.1s',
        },
        seeMore: {
            color: '#007185', fontSize: '13px', cursor: 'pointer', background: 'none',
            border: 'none', padding: '4px 0', fontFamily: 'inherit',
        },
        primeBadge: {
            display: 'inline-flex', alignItems: 'center', gap: '2px',
            fontSize: '12px', color: '#007185', fontWeight: 700, fontStyle: 'italic',
        },
        sponsoredTag: {
            fontSize: '11px', color: '#565959', backgroundColor: '#F0F0F0',
            padding: '2px 6px', borderRadius: '3px', display: 'inline-block', marginBottom: '4px',
        },
        clearFilter: {
            fontSize: '12px', color: '#007185', cursor: 'pointer', background: 'none',
            border: 'none', padding: '0', fontFamily: 'inherit', marginLeft: '8px',
        },
        breadcrumbLink: { color: '#007185', textDecoration: 'none', fontSize: '12px' },
        priceInputRow: { display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px' },
        priceInput: { width: '60px', padding: '4px 6px', fontSize: '12px', border: '1px solid #888', borderRadius: '4px' },
        goBtn: {
            padding: '4px 10px', fontSize: '12px', backgroundColor: '#f0f0f0',
            border: '1px solid #888', borderRadius: '4px', cursor: 'pointer',
        },
    }

    // Get selected category name
    const selectedCategory = categories.find(c => String(c.categoryId) === categoryParam)

    return (
        <div style={s.page}>
            <Header />

            {/* Top bar */}
            <div style={{
                backgroundColor: '#EAEDED', padding: '8px 16px',
                borderBottom: '1px solid #DDD', maxWidth: '1500px', margin: '0 auto',
            }}>
                <span style={{ fontSize: '14px', color: '#565959' }}>
                    {searchQuery ? (
                        <>
                            1-{filteredProducts.length} of over {filteredProducts.length * 50}+ results for{' '}
                            <span style={{ color: '#C45500', fontWeight: 700 }}>"{searchQuery}"</span>
                        </>
                    ) : categoryParam && selectedCategory ? (
                        <>Showing results in <span style={{ fontWeight: 700 }}>{selectedCategory.categoryName}</span></>
                    ) : (
                        `Showing ${filteredProducts.length} products`
                    )}
                </span>
            </div>

            <div style={s.container}>
                {/* ===== LEFT SIDEBAR ===== */}
                <aside style={s.sidebar}>
                    {/* Department */}
                    <div style={{ marginBottom: '12px' }}>
                        <div style={s.sidebarFirstTitle}>Department</div>
                        <Link to="/products" style={{ ...s.breadcrumbLink, fontWeight: 600, display: 'block', padding: '2px 0' }}>
                            ← All Products
                        </Link>
                        {categories.length > 0 && (
                            <div style={{ paddingLeft: '12px', marginTop: '4px' }}>
                                {categories.map(cat => (
                                    <Link
                                        key={cat.categoryId}
                                        to={`/products?category=${cat.categoryId}`}
                                        style={{
                                            ...s.breadcrumbLink,
                                            display: 'block',
                                            padding: '2px 0',
                                            fontWeight: String(cat.categoryId) === categoryParam ? 700 : 400,
                                            color: String(cat.categoryId) === categoryParam ? '#0F1111' : '#007185',
                                        }}
                                    >
                                        {cat.categoryName}
                                        {cat.productCount > 0 && (
                                            <span style={{ color: '#565959', fontSize: '11px', marginLeft: '4px' }}>
                                                ({cat.productCount})
                                            </span>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={s.divider} />

                    {/* Delivery Day */}
                    <div style={s.sidebarTitle}>Delivery Day</div>
                    <label style={s.checkboxRow}>
                        <input type="checkbox" style={s.checkbox} />
                        <span>Get It by Tomorrow</span>
                    </label>
                    <label style={s.checkboxRow}>
                        <input type="checkbox" style={s.checkbox} />
                        <span>Get It in 2 Days</span>
                    </label>

                    <div style={s.divider} />

                    {/* Prime / Free Delivery */}
                    <div style={s.sidebarTitle}>Eligible for Free Delivery</div>
                    <label style={s.checkboxRow}>
                        <input type="checkbox" style={s.checkbox}
                            checked={freeDeliveryOnly} onChange={() => setFreeDeliveryOnly(!freeDeliveryOnly)} />
                        <span>Free Shipping</span>
                    </label>


                    <div style={s.divider} />

                    {/* Brands */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={s.sidebarTitle}>Brands</div>
                        {selectedBrands.length > 0 && (
                            <button style={s.clearFilter} onClick={() => setSelectedBrands([])}>Clear</button>
                        )}
                    </div>
                    {(showAllBrands ? BRANDS : BRANDS.slice(0, 6)).map(brand => (
                        <label key={brand} style={s.checkboxRow}>
                            <input type="checkbox" style={s.checkbox}
                                checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                            <span>{brand}</span>
                        </label>
                    ))}
                    {BRANDS.length > 6 && (
                        <button style={s.seeMore} onClick={() => setShowAllBrands(!showAllBrands)}>
                            {showAllBrands ? '▲ See less' : '▼ See more'}
                        </button>
                    )}

                    <div style={s.divider} />

                    {/* Price */}
                    <div style={s.sidebarTitle}>Price</div>
                    {PRICE_RANGES.map((range, i) => (
                        <label key={i} style={s.checkboxRow}>
                            <input type="radio" name="priceRange"
                                style={{ ...s.checkbox, accentColor: '#e77600' }}
                                checked={selectedPriceRange === range}
                                onChange={() => { setSelectedPriceRange(range); setPriceMin(''); setPriceMax('') }} />
                            <span>{range.label}</span>
                        </label>
                    ))}
                    {selectedPriceRange && (
                        <button style={s.clearFilter} onClick={() => setSelectedPriceRange(null)}>Clear</button>
                    )}
                    <div style={s.priceInputRow}>
                        <span style={{ fontSize: '12px', color: '#565959' }}>₹</span>
                        <input type="number" placeholder="Min" value={priceMin}
                            onChange={(e) => { setPriceMin(e.target.value); setSelectedPriceRange(null) }}
                            style={s.priceInput} />
                        <span style={{ fontSize: '12px', color: '#565959' }}>–</span>
                        <input type="number" placeholder="Max" value={priceMax}
                            onChange={(e) => { setPriceMax(e.target.value); setSelectedPriceRange(null) }}
                            style={s.priceInput} />
                        <button style={s.goBtn}>Go</button>
                    </div>

                    <div style={s.divider} />

                    {/* Customer Rating */}
                    <div style={s.sidebarTitle}>Customer Review</div>
                    {[4, 3, 2, 1].map(stars => (
                        <div key={stars}
                            style={{ ...s.checkboxRow, opacity: minRating === stars ? 1 : 0.8 }}
                            onClick={() => setMinRating(minRating === stars ? 0 : stars)}>
                            <span style={{ display: 'inline-flex', gap: '1px' }}>
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} style={{ color: i < stars ? '#de7921' : '#ccc', fontSize: '14px' }}>★</span>
                                ))}
                            </span>
                            <span style={{ fontSize: '12px', color: '#0F1111' }}>& Up</span>
                        </div>
                    ))}
                    {minRating > 0 && (
                        <button style={s.clearFilter} onClick={() => setMinRating(0)}>Clear</button>
                    )}
                </aside>

                {/* ===== MAIN CONTENT ===== */}
                <main style={s.main}>
                    {/* Sort bar */}
                    <div style={s.resultBar}>
                        <div>
                            <span style={{ fontSize: '20px', fontWeight: 700, color: '#0F1111' }}>Results</span>
                            <span style={{ fontSize: '13px', color: '#565959', marginLeft: '8px' }}>
                                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                            </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px', color: '#565959' }}>Sort by:</span>
                            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                                style={{
                                    padding: '6px 28px 6px 8px', fontSize: '13px', border: '1px solid #888',
                                    borderRadius: '8px', backgroundColor: '#F0F0F0', color: '#0F1111',
                                    cursor: 'pointer', appearance: 'auto',
                                }}>
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Avg. Customer Review</option>
                                <option value="newest">Newest Arrivals</option>
                            </select>
                        </div>
                    </div>

                    {/* Active filters */}
                    {(selectedBrands.length > 0 || selectedPriceRange || minRating > 0 || freeDeliveryOnly) && (
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px', alignItems: 'center' }}>
                            <span style={{ fontSize: '13px', color: '#565959' }}>Active filters:</span>
                            {selectedBrands.map(b => (
                                <span key={b} style={{
                                    padding: '3px 8px', backgroundColor: '#232F3E', color: '#fff',
                                    borderRadius: '4px', fontSize: '12px', cursor: 'pointer',
                                }} onClick={() => toggleBrand(b)}>{b} ✕</span>
                            ))}
                            {selectedPriceRange && (
                                <span style={{
                                    padding: '3px 8px', backgroundColor: '#232F3E', color: '#fff',
                                    borderRadius: '4px', fontSize: '12px', cursor: 'pointer',
                                }} onClick={() => setSelectedPriceRange(null)}>{selectedPriceRange.label} ✕</span>
                            )}
                            {minRating > 0 && (
                                <span style={{
                                    padding: '3px 8px', backgroundColor: '#232F3E', color: '#fff',
                                    borderRadius: '4px', fontSize: '12px', cursor: 'pointer',
                                }} onClick={() => setMinRating(0)}>{minRating}★ & Up ✕</span>
                            )}
                            <button onClick={() => {
                                setSelectedBrands([]); setSelectedPriceRange(null); setMinRating(0)
                                setFreeDeliveryOnly(false); setPriceMin(''); setPriceMax('')
                            }} style={{ ...s.seeMore, fontSize: '12px' }}>Clear all filters</button>
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (
                        <div>
                            {[...Array(4)].map((_, i) => (
                                <div key={i} style={{ ...s.productCard, opacity: 0.5 }}>
                                    <div style={{ width: '220px', height: '220px', backgroundColor: '#f0f0f0', borderRadius: '4px' }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ height: '18px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '80%', marginBottom: '8px' }} />
                                        <div style={{ height: '14px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '40%', marginBottom: '8px' }} />
                                        <div style={{ height: '22px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '25%', marginBottom: '8px' }} />
                                        <div style={{ height: '14px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '60%' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div>
                            {filteredProducts.map((product, index) => (
                                <div
                                    key={product.productId || index}
                                    style={{
                                        ...s.productCard,
                                        backgroundColor: hoveredProduct === product.productId ? '#FAFAFA' : 'transparent',
                                    }}
                                    onMouseEnter={() => setHoveredProduct(product.productId)}
                                    onMouseLeave={() => setHoveredProduct(null)}
                                >
                                    {/* Image */}
                                    <Link to={`/product/${product.productId}`}>
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            style={{
                                                ...s.productImg,
                                                transform: hoveredProduct === product.productId ? 'scale(1.03)' : 'scale(1)',
                                            }}
                                            onError={handleImageError}
                                        />
                                    </Link>

                                    {/* Info */}
                                    <div style={s.productInfo}>
                                        {product.isSponsored && <span style={s.sponsoredTag}>Sponsored</span>}

                                        {product.brand && (
                                            <div style={{ fontSize: '12px', color: '#565959', marginBottom: '2px' }}>{product.brand}</div>
                                        )}

                                        <Link to={`/product/${product.productId}`} style={s.productTitle}
                                            onMouseOver={(e) => e.target.style.color = '#C45500'}
                                            onMouseOut={(e) => e.target.style.color = '#0F1111'}>
                                            {product.name}
                                        </Link>

                                        {product.rating && (
                                            <div style={{ marginTop: '4px' }}>
                                                <StarRating rating={product.rating} reviewCount={product.reviewCount || 0} />
                                                {product.boughtCount && (
                                                    <span style={{ fontSize: '12px', color: '#565959', marginLeft: '8px' }}>
                                                        {product.boughtCount} bought in past month
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <div style={s.priceSection}>
                                            {product.mrp && product.mrp > product.price && (
                                                <span style={s.discount}>
                                                    -{Math.round(((product.mrp - product.price) / product.mrp) * 100)}%
                                                </span>
                                            )}
                                            <span style={s.price}>
                                                <span style={{ fontSize: '13px', verticalAlign: 'top', position: 'relative', top: '2px' }}>₹</span>
                                                {product.price?.toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                        {product.mrp && product.mrp > product.price && (
                                            <div style={{ fontSize: '13px', color: '#565959', marginTop: '-2px' }}>
                                                M.R.P: <span style={s.mrp}>₹{product.mrp?.toLocaleString('en-IN')}</span>
                                            </div>
                                        )}

                                        {product.freeDelivery && (
                                            <div style={s.delivery}>
                                                <span style={{ fontWeight: 700 }}>FREE delivery</span>{' '}
                                                <span style={{ fontWeight: 700 }}>{product.deliveryDate}</span>
                                            </div>
                                        )}
                                        {product.fastestDelivery && (
                                            <div style={{ fontSize: '12px', color: '#565959' }}>
                                                Or fastest delivery <span style={{ fontWeight: 700 }}>{product.fastestDelivery}</span>
                                            </div>
                                        )}

                                        {/* Stock status */}
                                        {product.stock !== undefined && (
                                            <div style={{
                                                fontSize: '12px', marginTop: '4px',
                                                color: product.stock > 10 ? '#007600' : product.stock > 0 ? '#B12704' : '#CC0C39',
                                            }}>
                                                {product.stock > 10 ? 'In Stock' :
                                                    product.stock > 0 ? `Only ${product.stock} left in stock` : 'Out of Stock'}
                                            </div>
                                        )}

                                        <button
                                            onClick={() => handleAddToCart(product.productId)}
                                            disabled={addingToCartId === product.productId || product.stock === 0}
                                            style={{
                                                ...s.addToCartBtn,
                                                opacity: product.stock === 0 ? 0.5 : 1,
                                                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                                            }}
                                            onMouseOver={(e) => { if (product.stock > 0) e.target.style.backgroundColor = '#F7CA00' }}
                                            onMouseOut={(e) => e.target.style.backgroundColor = '#FFD814'}
                                        >
                                            {addingToCartId === product.productId ? 'Adding...' :
                                                product.stock === 0 ? 'Out of Stock' : 'Add to cart'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                            <p style={{ fontSize: '18px', color: '#0F1111', fontWeight: 700 }}>
                                {products.length === 0 && !loading ? 'No products found — Is the backend running?' : 'No results match your filters'}
                            </p>
                            <p style={{ fontSize: '14px', color: '#565959', marginTop: '8px' }}>
                                {products.length === 0
                                    ? 'Start the backend with: cd ecommerce-backend && mvnw spring-boot:run'
                                    : 'Try adjusting your filters or search for something else'}
                            </p>
                            {products.length > 0 && (
                                <button onClick={() => {
                                    setSelectedBrands([]); setSelectedPriceRange(null); setMinRating(0)
                                    setFreeDeliveryOnly(false); setPriceMin(''); setPriceMax('')
                                }} style={{ ...s.addToCartBtn, marginTop: '16px', padding: '10px 24px' }}>
                                    Clear all filters
                                </button>
                            )}
                        </div>
                    )}
                </main>
            </div>

            <Footer />
        </div>
    )
}
