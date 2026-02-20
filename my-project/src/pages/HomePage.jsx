import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

const API_BASE = 'http://localhost:8080/api'

// Demo product data with Indian Rupee pricing
const DEMO_PRODUCTS = [
    { id: 1, name: 'Sony WH-1000XM5', price: 26990, description: 'Industry-leading noise cancelling headphones', rating: 4.8, reviewCount: 342 },
    { id: 2, name: 'Samsung Galaxy Buds3 Pro', price: 15999, description: 'AI-powered ANC with 360° spatial audio', rating: 4.7, reviewCount: 218 },
    { id: 3, name: 'JBL Charge 5', price: 13999, description: 'Portable Bluetooth speaker with deep bass', rating: 4.6, reviewCount: 176 },
    { id: 4, name: 'boAt Airdopes 311', price: 1299, description: 'True wireless earbuds with BEAST mode', rating: 4.2, reviewCount: 4210 },
    { id: 5, name: 'Apple AirPods Pro 2', price: 24900, description: 'Adaptive transparency and personalised spatial audio', rating: 4.9, reviewCount: 520 },
    { id: 6, name: 'OnePlus Nord Buds 3', price: 2299, description: '12.4mm titanium drivers with smart ANC', rating: 4.3, reviewCount: 890 },
    { id: 7, name: 'Sennheiser Momentum 4', price: 27990, description: 'Audiophile-grade wireless over-ear headphones', rating: 4.7, reviewCount: 156 },
    { id: 8, name: 'Marshall Major V', price: 12999, description: 'Iconic rock-inspired on-ear with 100hr battery', rating: 4.5, reviewCount: 284 },
]

const processSteps = [
    {
        title: 'DISCOVER',
        description: 'Browse our curated collection of premium audio devices. Find the perfect sound companion for your lifestyle.',
        image: '/images/headphone4.png',
    },
    {
        title: 'EXPERIENCE',
        description: 'Read detailed specifications, reviews, and comparisons. Make informed decisions with expert guidance.',
        image: '/images/headphone2.png',
    },
    {
        title: 'ENJOY',
        description: 'Get fast delivery with secure packaging. Experience world-class audio quality delivered to your doorstep.',
        image: '/images/headphone5.png',
    },
]

const services = [
    { icon: '🎧', title: 'Premium Quality', desc: 'Only authentic, top-brand products from certified sellers' },
    { icon: '⚡', title: 'Fast Shipping', desc: 'Express delivery within 2-3 business days across India' },
    { icon: '🔄', title: 'Easy Returns', desc: '30-day hassle-free returns with full refund guarantee' },
    { icon: '🛡️', title: 'Warranty Support', desc: 'Extended warranty options and dedicated customer service' },
]

export default function HomePage() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const response = await fetch(`${API_BASE}/products`)
            const data = await response.json()
            if (data.success && data.data?.length > 0) {
                setProducts(data.data)
            } else {
                setProducts(DEMO_PRODUCTS)
            }
        } catch (error) {
            console.error('Failed to fetch data:', error)
            setProducts(DEMO_PRODUCTS)
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = (product) => {
        console.log('Add to cart:', product)
    }

    return (
        <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
            <Header />

            {/* ========== HERO SECTION ========== */}
            <section
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '60px 32px',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    alignItems: 'center',
                    gap: '40px',
                    minHeight: '500px',
                }}
            >
                {/* Left: Text Content */}
                <div>
                    {/* Small product thumbnails */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                        {[
                            '/images/headphone1.png',
                            '/images/headphone2.png',
                            '/images/headphone3.png',
                        ].map((src, i) => (
                            <div
                                key={i}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    border: i === 0 ? '2px solid var(--color-primary)' : '2px solid #eee',
                                }}
                            >
                                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        ))}
                    </div>

                    <h1
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '52px',
                            fontWeight: 700,
                            color: '#1A1A1A',
                            lineHeight: 1.15,
                            marginBottom: '20px',
                        }}
                    >
                        Find Your Best{' '}
                        <span style={{ display: 'block' }}>Sound</span>
                    </h1>

                    <p
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: '15px',
                            color: '#888',
                            lineHeight: 1.7,
                            marginBottom: '32px',
                            maxWidth: '400px',
                        }}
                    >
                        Discover premium headphones and audio devices. Immerse yourself in crystal-clear sound quality.
                        Experience music the way it was meant to be heard.
                    </p>

                    <div style={{ display: 'flex', gap: '12px' }}>
                        <Link to="/products">
                            <button
                                style={{
                                    padding: '14px 32px',
                                    backgroundColor: 'var(--color-primary)',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '6px',
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-primary-dark)'}
                                onMouseOut={(e) => e.target.style.backgroundColor = 'var(--color-primary)'}
                            >
                                Buy Now
                            </button>
                        </Link>
                        <Link to="/products">
                            <button
                                style={{
                                    padding: '14px 32px',
                                    backgroundColor: 'transparent',
                                    color: '#1A1A1A',
                                    border: '1.5px solid #ddd',
                                    borderRadius: '6px',
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseOver={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)' }}
                                onMouseOut={(e) => { e.target.style.borderColor = '#ddd'; e.target.style.color = '#1A1A1A' }}
                            >
                                Explore More
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Right: Hero Product Image */}
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                    <img
                        src="/images/headphone1.png"
                        alt="Premium Headphones"
                        style={{
                            width: '100%',
                            maxWidth: '480px',
                            height: 'auto',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.12))',
                        }}
                    />
                    {/* Decorative circle */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '380px',
                            height: '380px',
                            borderRadius: '50%',
                            backgroundColor: '#f0f8f5',
                            zIndex: -1,
                        }}
                    />
                </div>
            </section>

            {/* ========== BRAND PARTNERS ========== */}
            <section
                style={{
                    borderTop: '1px solid #f0f0f0',
                    borderBottom: '1px solid #f0f0f0',
                    padding: '30px 32px',
                }}
            >
                <div
                    style={{
                        maxWidth: '1000px',
                        margin: '0 auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '40px',
                        flexWrap: 'wrap',
                    }}
                >
                    {['JBL', 'Sony', 'Bose', 'Sennheiser', 'Beats'].map((brand) => (
                        <span
                            key={brand}
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: '20px',
                                fontWeight: 700,
                                color: '#bbb',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                            }}
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </section>

            {/* ========== WHY ARE WE BEST ========== */}
            <section
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '80px 32px',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    alignItems: 'center',
                    gap: '60px',
                }}
            >
                <div>
                    <h2
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '40px',
                            fontWeight: 700,
                            color: '#1A1A1A',
                            lineHeight: 1.2,
                            marginBottom: '20px',
                        }}
                    >
                        Why are we best?
                    </h2>
                    <p
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: '15px',
                            color: '#888',
                            lineHeight: 1.7,
                            marginBottom: '28px',
                            maxWidth: '450px',
                        }}
                    >
                        We partner directly with the world&apos;s leading audio brands to bring you
                        authentic products at competitive prices. Every item is verified for quality,
                        backed by manufacturer warranty, and delivered with care.
                    </p>
                    <Link to="/products">
                        <button
                            style={{
                                padding: '12px 28px',
                                backgroundColor: 'var(--color-primary)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '6px',
                                fontFamily: 'var(--font-family)',
                                fontSize: '14px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'background-color 0.2s ease',
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-primary-dark)'}
                            onMouseOut={(e) => e.target.style.backgroundColor = 'var(--color-primary)'}
                        >
                            Explore More
                        </button>
                    </Link>
                </div>

                {/* Floating product images */}
                <div style={{ position: 'relative', height: '400px' }}>
                    <img
                        src="/images/headphone2.png"
                        alt="Premium headphones"
                        style={{
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            width: '280px',
                            height: '280px',
                            objectFit: 'cover',
                            borderRadius: '12px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        }}
                    />
                    <img
                        src="/images/headphone4.png"
                        alt="Wireless earbuds"
                        style={{
                            position: 'absolute',
                            bottom: '0',
                            left: '20px',
                            width: '220px',
                            height: '220px',
                            objectFit: 'cover',
                            borderRadius: '12px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        }}
                    />
                </div>
            </section>

            {/* ========== PROCESS STEPS ========== */}
            <section style={{ backgroundColor: '#FAFAFA', padding: '80px 32px' }}>
                <div
                    style={{
                        maxWidth: '1200px',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '40px',
                    }}
                >
                    {processSteps.map((step, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                            <div
                                style={{
                                    width: '200px',
                                    height: '200px',
                                    margin: '0 auto 24px',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                }}
                            >
                                <img
                                    src={step.image}
                                    alt={step.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <h3
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '16px',
                                    fontWeight: 700,
                                    color: '#1A1A1A',
                                    letterSpacing: '2px',
                                    marginBottom: '12px',
                                }}
                            >
                                {step.title}
                            </h3>
                            <p
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '14px',
                                    color: '#888',
                                    lineHeight: 1.6,
                                    maxWidth: '300px',
                                    margin: '0 auto 20px',
                                }}
                            >
                                {step.description}
                            </p>
                            <Link
                                to="/products"
                                style={{
                                    display: 'inline-block',
                                    padding: '8px 20px',
                                    border: '1.5px solid #ddd',
                                    borderRadius: '6px',
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: '#555',
                                    textDecoration: 'none',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseOver={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)' }}
                                onMouseOut={(e) => { e.target.style.borderColor = '#ddd'; e.target.style.color = '#555' }}
                            >
                                Read More
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* ========== OUR SERVICES ========== */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px' }}>
                <h2
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '36px',
                        fontWeight: 700,
                        color: '#1A1A1A',
                        marginBottom: '16px',
                    }}
                >
                    Our Services
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                    <Link
                        to="/products"
                        style={{
                            display: 'inline-block',
                            padding: '8px 20px',
                            backgroundColor: 'var(--color-primary)',
                            color: '#fff',
                            borderRadius: '6px',
                            fontFamily: 'var(--font-family)',
                            fontSize: '13px',
                            fontWeight: 600,
                            textDecoration: 'none',
                        }}
                    >
                        Explore More
                    </Link>
                </div>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '24px',
                    }}
                >
                    {services.map((service, i) => (
                        <div
                            key={i}
                            style={{
                                padding: '28px 20px',
                                border: '1px solid #f0f0f0',
                                borderRadius: '12px',
                                transition: 'all 0.3s ease',
                                cursor: 'default',
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'
                                e.currentTarget.style.transform = 'translateY(-4px)'
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.boxShadow = 'none'
                                e.currentTarget.style.transform = 'none'
                            }}
                        >
                            <div style={{ fontSize: '28px', marginBottom: '16px' }}>{service.icon}</div>
                            <h4
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '15px',
                                    fontWeight: 700,
                                    color: '#1A1A1A',
                                    marginBottom: '8px',
                                }}
                            >
                                {service.title}
                            </h4>
                            <p
                                style={{
                                    fontFamily: 'var(--font-family)',
                                    fontSize: '13px',
                                    color: '#888',
                                    lineHeight: 1.6,
                                    margin: 0,
                                }}
                            >
                                {service.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ========== BEST EXPERIENCE (Stats) ========== */}
            <section
                style={{
                    backgroundColor: '#FAFAFA',
                    padding: '80px 32px',
                }}
            >
                <div
                    style={{
                        maxWidth: '1200px',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        alignItems: 'center',
                        gap: '60px',
                    }}
                >
                    <div>
                        <h2
                            style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '36px',
                                fontWeight: 700,
                                color: '#1A1A1A',
                                lineHeight: 1.2,
                                marginBottom: '16px',
                            }}
                        >
                            We Provide You the{' '}
                            <span style={{ display: 'block' }}>best experience</span>
                        </h2>
                        <p
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: '14px',
                                color: '#888',
                                lineHeight: 1.7,
                                marginBottom: '32px',
                                maxWidth: '420px',
                            }}
                        >
                            Carefully curated by audio enthusiasts, our collection features only the finest
                            headphones, earbuds, and speakers from trusted global brands.
                        </p>
                        <div style={{ display: 'flex', gap: '32px' }}>
                            {[
                                { value: '15+', label: 'Years Experience' },
                                { value: '95', label: 'Top Brands' },
                                { value: '475', label: 'Products' },
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div
                                        style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '36px',
                                            fontWeight: 700,
                                            color: 'var(--color-primary)',
                                            lineHeight: 1,
                                        }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: 'var(--font-family)',
                                            fontSize: '12px',
                                            color: '#888',
                                            marginTop: '4px',
                                        }}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Large showcase image */}
                    <div
                        style={{
                            borderRadius: '16px',
                            overflow: 'hidden',
                            boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
                        }}
                    >
                        <img
                            src="/images/headphone5.png"
                            alt="Audio experience"
                            style={{ width: '100%', height: '350px', objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </section>

            {/* ========== DEVICE MOCKUP SHOWCASE ========== */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
                <h2
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '36px',
                        fontWeight: 700,
                        color: '#1A1A1A',
                        marginBottom: '16px',
                    }}
                >
                    We Make Modern Shopping{' '}
                    <span style={{ display: 'block' }}>For You</span>
                </h2>
                <p
                    style={{
                        fontFamily: 'var(--font-family)',
                        fontSize: '14px',
                        color: '#888',
                        lineHeight: 1.7,
                        maxWidth: '500px',
                        margin: '0 auto 40px',
                    }}
                >
                    Shop seamlessly across all your devices. Our platform is designed to deliver
                    the best experience whether you&apos;re browsing on desktop, tablet, or mobile.
                </p>

                {/* Device mockup grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '24px',
                        perspective: '1000px',
                    }}
                >
                    {[
                        { src: '/images/headphone1.png', label: 'Desktop Experience' },
                        { src: '/images/headphone3.png', label: 'Product Browsing' },
                        { src: '/images/headphone5.png', label: 'Seamless Checkout' },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                backgroundColor: '#1a1a2e',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                                transition: 'transform 0.3s ease',
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'none'}
                        >
                            {/* Monitor bezel */}
                            <div style={{ padding: '12px 12px 0' }}>
                                <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
                                </div>
                                <img
                                    src={item.src}
                                    alt={item.label}
                                    style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px' }}
                                />
                            </div>
                            <div style={{ padding: '12px' }}>
                                <span
                                    style={{
                                        fontFamily: 'var(--font-family)',
                                        fontSize: '12px',
                                        color: '#999',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ========== PRODUCT GRID ========== */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 32px 80px' }}>
                <h2
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '36px',
                        fontWeight: 700,
                        color: '#1A1A1A',
                        marginBottom: '32px',
                    }}
                >
                    Headphones For You!
                </h2>

                {loading ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} style={{ backgroundColor: '#f8f8f8', borderRadius: '12px', overflow: 'hidden' }}>
                                <div style={{ aspectRatio: '1', backgroundColor: '#f0f0f0' }} />
                                <div style={{ padding: '16px' }}>
                                    <div style={{ height: '16px', backgroundColor: '#f0f0f0', borderRadius: '4px', marginBottom: '8px' }} />
                                    <div style={{ height: '12px', backgroundColor: '#f0f0f0', borderRadius: '4px', width: '60%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
                        {products.slice(0, 8).map(product => (
                            <ProductCard
                                key={product.productId || product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                )}

                {/* View All */}
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link
                        to="/products"
                        style={{
                            display: 'inline-block',
                            padding: '14px 40px',
                            backgroundColor: 'var(--color-primary)',
                            color: '#fff',
                            borderRadius: '6px',
                            fontFamily: 'var(--font-family)',
                            fontSize: '14px',
                            fontWeight: 600,
                            textDecoration: 'none',
                            transition: 'background-color 0.2s ease',
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-primary-dark)'}
                        onMouseOut={(e) => e.target.style.backgroundColor = 'var(--color-primary)'}
                    >
                        View All Products
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}
