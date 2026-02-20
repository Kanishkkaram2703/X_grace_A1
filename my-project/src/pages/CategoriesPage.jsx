import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:8080/api';

// Category icons and colors for visual presentation
const CATEGORY_VISUALS = {
    'Mobiles, Computers': { icon: '💻', color: '#3B82F6', gradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)' },
    'TV, Appliances, Electronics': { icon: '📺', color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)' },
    "Men's Fashion": { icon: '👔', color: '#10B981', gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' },
    "Women's Fashion": { icon: '👗', color: '#EC4899', gradient: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)' },
    'Home, Kitchen, Pets': { icon: '🏠', color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' },
    'Beauty, Health, Grocery': { icon: '💄', color: '#EF4444', gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' },
    'Sports, Fitness, Bags, Luggage': { icon: '⚽', color: '#14B8A6', gradient: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)' },
    "Toys, Baby Products, Kids' Fashion": { icon: '🧸', color: '#F97316', gradient: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)' },
    'Car, Motorbike, Industrial': { icon: '🚗', color: '#6366F1', gradient: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)' },
    'Books': { icon: '📚', color: '#0EA5E9', gradient: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' },
};

const DEFAULT_VISUAL = { icon: '📦', color: '#1A7F64', gradient: 'linear-gradient(135deg, #1A7F64 0%, #145F4B 100%)' };

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/categories?flat=true`);
            const data = await response.json();
            if (data.success && data.data) {
                setCategories(data.data);
            }
        } catch {
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-12 text-center">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">BROWSE</span>
                    <h1 className="text-5xl font-bold text-dark mb-4">Shop by Category</h1>
                    <p className="text-light text-lg max-w-2xl mx-auto">
                        Explore our extensive collection across {categories.length || 10} categories.
                        Find exactly what you're looking for.
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse rounded-2xl bg-white shadow-sm border border-border p-8">
                                <div className="w-16 h-16 bg-gray-200 rounded-2xl mb-6" />
                                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3" />
                                <div className="h-4 bg-gray-200 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                ) : categories.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-6">🏬</div>
                        <h2 className="text-2xl font-bold text-dark mb-2">No categories available</h2>
                        <p className="text-light mb-6">Make sure the backend is running at localhost:8080</p>
                        <button onClick={fetchCategories} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">
                            Retry
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((category) => {
                            const visual = CATEGORY_VISUALS[category.categoryName] || DEFAULT_VISUAL;
                            return (
                                <Link
                                    key={category.categoryId}
                                    to={`/products?category=${category.categoryId}`}
                                    className="group relative overflow-hidden rounded-3xl bg-white shadow-sm border border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                                >
                                    <div
                                        className="h-48 flex items-center justify-center relative overflow-hidden"
                                        style={{ background: visual.gradient }}
                                    >
                                        <span className="text-7xl opacity-90 group-hover:scale-125 transition-transform duration-500">
                                            {visual.icon}
                                        </span>
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300" />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-lg font-bold text-dark group-hover:text-primary transition-colors">
                                                {category.categoryName}
                                            </h3>
                                            <span
                                                className="text-sm font-semibold px-3 py-1 rounded-full"
                                                style={{ backgroundColor: `${visual.color}15`, color: visual.color }}
                                            >
                                                {category.productCount} items
                                            </span>
                                        </div>
                                        <p className="text-sm text-light">
                                            Explore the best {category.categoryName.toLowerCase()} products.
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
