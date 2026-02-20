import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:8080/api';

// Fallback products only used when API is unreachable
const FALLBACK_PRODUCTS = [
    { id: 10, name: 'Sony WF-1000XM6', price: 21990, description: 'Next-gen earbuds with adaptive noise control and 24-bit Hi-Res audio', rating: 4.9, reviewCount: 186, tag: 'New' },
    { id: 11, name: 'Samsung Galaxy Buds3 Pro', price: 15999, description: 'AI-powered active noise cancellation with 360° spatial audio', rating: 4.7, reviewCount: 94, tag: 'New' },
    { id: 12, name: 'JBL Tour One M3', price: 24999, description: 'Legendary JBL Pro Sound with Personi-Fi 3.0 head tracking', rating: 4.6, reviewCount: 67, tag: 'New' },
    { id: 13, name: 'Google Pixel Buds Pro 2', price: 19900, description: 'Tensor A1 chip with Silent Seal 2.0 and conversation detection', rating: 4.8, reviewCount: 112, tag: 'New' },
    { id: 14, name: 'Apple AirPods Pro 3', price: 24900, description: 'H2 chip, adaptive transparency, personalized spatial audio', rating: 4.9, reviewCount: 230, tag: 'New' },
    { id: 15, name: 'Sennheiser Momentum 4', price: 34990, description: 'Premium over-ear with 60-hour battery and audiophile sound', rating: 4.8, reviewCount: 145, tag: 'New' },
    { id: 16, name: 'Marshall Monitor III ANC', price: 29990, description: 'Iconic rock-and-roll design with spatial audio support', rating: 4.5, reviewCount: 78, tag: 'New' },
    { id: 17, name: 'OnePlus Buds 3', price: 4999, description: 'Smart adaptive noise cancellation, 49dB depth, IP55 rated', rating: 4.4, reviewCount: 320, tag: 'New' },
];

export default function NewArrivalsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNewProducts();
    }, []);

    const fetchNewProducts = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/products`);
            const data = await response.json();
            if (data.success && data.data?.length > 0) {
                // Take the latest 8 products (highest productId = newest)
                const sorted = [...data.data].sort((a, b) => (b.productId || 0) - (a.productId || 0));
                const newest = sorted.slice(0, 8).map(p => ({
                    id: p.productId,
                    productId: p.productId,
                    name: p.name,
                    price: Number(p.price),
                    description: p.description,
                    rating: (4 + Math.random() * 1).toFixed(1),
                    reviewCount: Math.floor(50 + Math.random() * 200),
                    tag: 'New',
                    images: p.images,
                    imageUrl: p.images?.find(img => img.isPrimary)?.imageUrl || p.images?.[0]?.imageUrl,
                }));
                setProducts(newest);
            } else {
                setProducts(FALLBACK_PRODUCTS);
            }
        } catch {
            setProducts(FALLBACK_PRODUCTS);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            {/* Hero Section */}
            <section
                style={{
                    background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #1A7F64 100%)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
                    <div className="text-center">
                        <span
                            style={{
                                display: 'inline-block',
                                padding: '6px 20px',
                                background: 'rgba(26, 127, 100, 0.3)',
                                borderRadius: '999px',
                                color: '#6EE7B7',
                                fontSize: '13px',
                                fontWeight: 700,
                                letterSpacing: '3px',
                                textTransform: 'uppercase',
                                marginBottom: '20px',
                                border: '1px solid rgba(110, 231, 183, 0.2)',
                            }}
                        >
                            ✨ Fresh Arrivals
                        </span>
                        <h1
                            style={{
                                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                                fontWeight: 800,
                                color: '#FFFFFF',
                                lineHeight: 1.1,
                                marginBottom: '20px',
                            }}
                        >
                            What's New <br />
                            <span style={{ color: '#6EE7B7' }}>This Week</span>
                        </h1>
                        <p style={{ color: '#94A3B8', fontSize: '18px', maxWidth: '600px', margin: '0 auto 32px', lineHeight: 1.7 }}>
                            Discover the latest additions to our collection — handpicked products,
                            fresh drops, and trending items updated daily.
                        </p>
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a
                                href="#new-products"
                                style={{
                                    padding: '14px 32px',
                                    background: '#1A7F64',
                                    color: '#fff',
                                    borderRadius: '14px',
                                    fontWeight: 700,
                                    fontSize: '15px',
                                    textDecoration: 'none',
                                    transition: 'all 0.2s',
                                    border: 'none',
                                }}
                            >
                                Browse New Arrivals ↓
                            </a>
                            <Link
                                to="/products"
                                style={{
                                    padding: '14px 32px',
                                    background: 'transparent',
                                    color: '#94A3B8',
                                    borderRadius: '14px',
                                    fontWeight: 600,
                                    fontSize: '15px',
                                    textDecoration: 'none',
                                    border: '1px solid rgba(148, 163, 184, 0.3)',
                                }}
                            >
                                View All Products →
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Animated background elements */}
                <div style={{ position: 'absolute', top: '10%', left: '5%', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(26, 127, 100, 0.08)', filter: 'blur(60px)' }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(26, 127, 100, 0.06)', filter: 'blur(80px)' }} />
            </section>

            <main id="new-products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Stats bar */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '48px',
                        marginBottom: '48px',
                        padding: '24px 0',
                        borderBottom: '1px solid var(--color-border)',
                        flexWrap: 'wrap',
                    }}
                >
                    {[
                        { num: products.length || '8+', label: 'New Products' },
                        { num: '10', label: 'Categories' },
                        { num: 'Daily', label: 'Updates' },
                    ].map((stat, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '28px', fontWeight: 800, color: '#1A7F64' }}>{stat.num}</div>
                            <div style={{ fontSize: '13px', color: '#6B7280', fontWeight: 500, marginTop: '4px' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {/* View All CTA */}
                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                    <Link
                        to="/products"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '14px 36px',
                            background: '#1A7F64',
                            color: '#fff',
                            borderRadius: '14px',
                            fontWeight: 700,
                            fontSize: '15px',
                            textDecoration: 'none',
                            transition: 'all 0.3s',
                        }}
                    >
                        Explore All Products →
                    </Link>
                </div>

                {/* Newsletter */}
                <div
                    className="mt-20 rounded-3xl"
                    style={{
                        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                        padding: '60px 48px',
                    }}
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                                Be the first to know
                            </h2>
                            <p style={{ color: '#94A3B8', fontSize: '16px', lineHeight: 1.6 }}>
                                Sign up for our newsletter to get early access to new drops and exclusive collections.
                            </p>
                        </div>
                        <div className="flex w-full md:w-auto gap-4">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                style={{
                                    background: 'rgba(255,255,255,0.07)',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    padding: '14px 24px',
                                    borderRadius: '14px',
                                    flex: 1,
                                    minWidth: '260px',
                                    color: '#fff',
                                    fontSize: '15px',
                                    outline: 'none',
                                }}
                            />
                            <button
                                style={{
                                    background: '#1A7F64',
                                    color: '#fff',
                                    padding: '14px 32px',
                                    borderRadius: '14px',
                                    fontWeight: 700,
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Join Now
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
