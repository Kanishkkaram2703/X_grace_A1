import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';

const API_BASE = 'http://localhost:8080/api';

const FALLBACK_DEALS = [
    { id: 1, name: 'boAt Rockerz 551ANC', price: 2499, originalPrice: 5999, discount: 58, description: 'Hybrid ANC with 100-hour playtime and ASAP charge', rating: 4.3, reviewCount: 1843 },
    { id: 2, name: 'Sony WH-CH720N', price: 8990, originalPrice: 14990, discount: 40, description: 'Lightweight noise cancelling with 50-hour battery', rating: 4.6, reviewCount: 537 },
    { id: 3, name: 'Jabra Elite 45h', price: 4999, originalPrice: 9999, discount: 50, description: 'Premium on-ear with customizable EQ and multipoint', rating: 4.4, reviewCount: 312 },
    { id: 4, name: 'OnePlus Nord Buds 3', price: 1799, originalPrice: 2999, discount: 40, description: '12.4mm titanium drivers with 49dB smart ANC', rating: 4.2, reviewCount: 2156 },
];

export default function DealsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDeals();
    }, []);

    const fetchDeals = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/products`);
            const data = await response.json();
            if (data.success && data.data?.length > 0) {
                // Pick 4 random products and simulate discounts relative to their actual price
                const shuffled = [...data.data].sort(() => Math.random() - 0.5);
                const picks = shuffled.slice(0, 4).map(p => {
                    const price = Number(p.price);
                    // Calculate a realistic discount based on the actual product price range
                    const discountPercent = Math.floor(20 + Math.random() * 40); // 20–60%
                    const originalPrice = Math.round(price / (1 - discountPercent / 100));

                    return {
                        id: p.productId,
                        productId: p.productId,
                        name: p.name,
                        price,
                        originalPrice,
                        discount: discountPercent,
                        description: p.description,
                        rating: (4 + Math.random()).toFixed(1),
                        reviewCount: Math.floor(100 + Math.random() * 2000),
                        images: p.images,
                        imageUrl: p.images?.find(img => img.isPrimary)?.imageUrl || p.images?.[0]?.imageUrl,
                    };
                });
                setProducts(picks);
            } else {
                setProducts(FALLBACK_DEALS);
            }
        } catch {
            setProducts(FALLBACK_DEALS);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-accent rounded-3xl p-8 md:p-12 mb-12 text-white overflow-hidden relative">
                    <div className="relative z-10 max-w-xl">
                        <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-semibold mb-4 backdrop-blur-md">
                            LIMITED TIME OFFER
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Unbeatable Deals on Sound!</h1>
                        <p className="text-lg opacity-90 mb-8">Up to 60% off on your favorite audio brands. Don't miss out on these exclusive offers.</p>
                        <div className="flex gap-4">
                            <button className="bg-white text-accent px-8 py-3 rounded-xl font-bold hover:bg-gray-light transition-all">
                                Shop All Deals
                            </button>
                        </div>
                    </div>
                    <div className="absolute top-1/2 right-[-10%] translate-y-[-50%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px]" />
                </div>

                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-dark">Today's Flash Deals</h2>
                    <div className="flex items-center gap-2 text-error font-semibold">
                        <span>Ends in:</span>
                        <span className="bg-error/10 px-3 py-1 rounded-lg">12:45:03</span>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(4)].map((_, i) => <ProductSkeleton key={i} />)}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map(product => (
                            <div key={product.id} className="relative">
                                {product.discount && (
                                    <div className="absolute top-4 left-4 z-10 bg-error text-white text-xs font-bold px-2 py-1 rounded">
                                        -{product.discount}%
                                    </div>
                                )}
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
