import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function DeliveryPage() {
    const [trackingId, setTrackingId] = useState('');
    const [trackingResult, setTrackingResult] = useState(null);
    const [isTracking, setIsTracking] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    // Simulated tracking data
    const MOCK_ORDERS = {
        'ORD-20260215-001': {
            id: 'ORD-20260215-001',
            status: 'Delivered',
            estimatedDelivery: '15 Feb 2026',
            product: 'Sony WH-1000XM5',
            steps: [
                { title: 'Order Placed', date: '12 Feb 2026, 10:30 AM', done: true },
                { title: 'Payment Confirmed', date: '12 Feb 2026, 10:32 AM', done: true },
                { title: 'Shipped', date: '13 Feb 2026, 3:15 PM', done: true },
                { title: 'Out for Delivery', date: '15 Feb 2026, 9:00 AM', done: true },
                { title: 'Delivered', date: '15 Feb 2026, 2:45 PM', done: true },
            ]
        },
        'ORD-20260210-002': {
            id: 'ORD-20260210-002',
            status: 'Shipped',
            estimatedDelivery: '22 Feb 2026',
            product: 'Apple AirPods Max 2',
            steps: [
                { title: 'Order Placed', date: '10 Feb 2026, 6:12 PM', done: true },
                { title: 'Payment Confirmed', date: '10 Feb 2026, 6:14 PM', done: true },
                { title: 'Shipped', date: '18 Feb 2026, 11:30 AM', done: true },
                { title: 'Out for Delivery', date: '', done: false },
                { title: 'Delivered', date: '', done: false },
            ]
        },
        '#12345': {
            id: '#12345',
            status: 'Processing',
            estimatedDelivery: '28 Feb 2026',
            product: 'Samsung Galaxy Buds3 Pro',
            steps: [
                { title: 'Order Placed', date: '20 Feb 2026, 4:05 PM', done: true },
                { title: 'Payment Confirmed', date: '20 Feb 2026, 4:06 PM', done: true },
                { title: 'Shipped', date: '', done: false },
                { title: 'Out for Delivery', date: '', done: false },
                { title: 'Delivered', date: '', done: false },
            ]
        }
    };

    const handleTrack = () => {
        if (!trackingId.trim()) return;
        setIsTracking(true);
        setTimeout(() => {
            const result = MOCK_ORDERS[trackingId.trim()] || null;
            setTrackingResult(result === null ? 'not_found' : result);
            setIsTracking(false);
        }, 1000);
    };

    const faqs = [
        { q: 'Do you ship internationally?', a: 'Currently, we only ship within India. We are working on expanding our reach to select countries soon!' },
        { q: 'How can I change my delivery address?', a: 'You can change your delivery address from your account dashboard before the order is dispatched. Go to My Account → Addresses.' },
        { q: "What if I'm not available to receive the delivery?", a: "Our delivery partner will try 2 more attempts. You can also reschedule through the tracking link sent to your email." },
        { q: 'Can I choose a delivery time slot?', a: "Yes, for Express and Same-Day delivery, you can select a preferred 3-hour time slot during checkout." },
        { q: 'What is your return policy?', a: 'We offer a 7-day easy return policy for most products. Electronics have a 30-day replacement warranty.' },
    ];

    const shippingMethods = [
        {
            icon: '📦', title: 'Standard Delivery', price: 'Free', priceNote: 'Orders over ₹999',
            time: '3–5 days', color: '#1A7F64', bg: 'rgba(26, 127, 100, 0.08)',
        },
        {
            icon: '⚡', title: 'Express Delivery', price: '₹99', priceNote: 'Flat rate',
            time: '1–2 days', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.08)',
        },
        {
            icon: '🚀', title: 'Same-Day Delivery', price: '₹199', priceNote: 'Order before 12 PM',
            time: 'Today', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.08)',
        },
    ];

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            {/* Hero Banner */}
            <section
                style={{
                    background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
                    padding: '64px 0',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                    <span style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(26, 127, 100, 0.25)',
                        borderRadius: '999px', color: '#6EE7B7', fontSize: '12px', fontWeight: 700,
                        letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px',
                        border: '1px solid rgba(110, 231, 183, 0.2)',
                    }}>
                        📦 Shipping & Tracking
                    </span>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
                        Delivery Information
                    </h1>
                    <p style={{ color: '#94A3B8', fontSize: '17px', maxWidth: '520px', margin: '0 auto' }}>
                        Fast, reliable delivery across India. Track your orders in real-time.
                    </p>
                </div>
                <div style={{ position: 'absolute', top: '-20%', right: '-5%', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(26, 127, 100, 0.06)', filter: 'blur(80px)' }} />
            </section>

            <div className="max-w-5xl mx-auto px-4 py-16">

                {/* Shipping Methods — Horizontal cards */}
                <div style={{ marginBottom: '56px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#0F1111', marginBottom: '24px' }}>
                        Shipping Methods
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                        {shippingMethods.map((method, i) => (
                            <div
                                key={i}
                                style={{
                                    background: '#fff',
                                    borderRadius: '20px',
                                    padding: '28px 24px',
                                    border: '1px solid #E5E7EB',
                                    transition: 'all 0.3s',
                                    cursor: 'default',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                                    <div style={{
                                        width: '48px', height: '48px', borderRadius: '14px',
                                        background: method.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '22px',
                                    }}>
                                        {method.icon}
                                    </div>
                                    <div>
                                        <h3 style={{ fontWeight: 700, color: '#0F1111', fontSize: '16px' }}>{method.title}</h3>
                                        <p style={{ fontSize: '13px', color: '#6B7280' }}>{method.time}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                    <span style={{ fontSize: '24px', fontWeight: 800, color: method.color }}>{method.price}</span>
                                    <span style={{ fontSize: '13px', color: '#9CA3AF' }}>{method.priceNote}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div style={{ borderTop: '1px solid #E5E7EB', margin: '0 0 56px' }} />

                {/* Track Order */}
                <div style={{ marginBottom: '56px' }}>
                    <div
                        style={{
                            background: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
                            border: '1px solid #E2E8F0',
                            borderRadius: '24px',
                            padding: '40px',
                        }}
                    >
                        <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#0F1111', marginBottom: '6px' }}>
                            🔍 Track Your Order
                        </h2>
                        <p style={{ fontSize: '15px', color: '#64748B', marginBottom: '24px' }}>
                            Enter your order ID to check real-time delivery status.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', maxWidth: '600px' }}>
                            <input
                                type="text"
                                value={trackingId}
                                onChange={(e) => { setTrackingId(e.target.value); setTrackingResult(null); }}
                                onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                                placeholder="e.g. ORD-20260215-001 or #12345"
                                style={{
                                    flex: 1, padding: '14px 20px', border: '2px solid #E2E8F0',
                                    borderRadius: '14px', fontSize: '15px', outline: 'none',
                                    transition: 'border-color 0.2s',
                                    background: '#fff',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#1A7F64'}
                                onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
                            />
                            <button
                                onClick={handleTrack}
                                disabled={isTracking || !trackingId.trim()}
                                style={{
                                    padding: '14px 28px', background: '#1A7F64', color: '#fff',
                                    borderRadius: '14px', fontWeight: 700, border: 'none',
                                    cursor: 'pointer', fontSize: '15px', opacity: (!trackingId.trim()) ? 0.5 : 1,
                                    transition: 'all 0.2s', whiteSpace: 'nowrap',
                                }}
                            >
                                {isTracking ? '⏳ Tracking...' : 'Track'}
                            </button>
                        </div>
                        <p style={{ fontSize: '13px', color: '#94A3B8', marginTop: '16px' }}>
                            Try demo IDs:{' '}
                            {Object.keys(MOCK_ORDERS).map((id, i) => (
                                <span key={id}>
                                    <button
                                        onClick={() => setTrackingId(id)}
                                        style={{ color: '#1A7F64', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline', fontSize: '13px' }}
                                    >{id}</button>
                                    {i < Object.keys(MOCK_ORDERS).length - 1 && ' · '}
                                </span>
                            ))}
                        </p>
                    </div>

                    {/* Tracking Result */}
                    {trackingResult && trackingResult !== 'not_found' && (
                        <div style={{
                            marginTop: '24px', background: '#fff', padding: '32px',
                            borderRadius: '20px', border: '1px solid #E5E7EB',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                                <div>
                                    <p style={{ fontSize: '13px', color: '#6B7280', marginBottom: '4px' }}>Order</p>
                                    <p style={{ fontWeight: 700, fontSize: '18px', color: '#0F1111' }}>{trackingResult.id}</p>
                                </div>
                                <span style={{
                                    padding: '6px 16px', borderRadius: '999px', fontSize: '13px', fontWeight: 700,
                                    background: trackingResult.status === 'Delivered' ? '#DCFCE7' : trackingResult.status === 'Shipped' ? '#DBEAFE' : '#FEF3C7',
                                    color: trackingResult.status === 'Delivered' ? '#15803D' : trackingResult.status === 'Shipped' ? '#1D4ED8' : '#B45309',
                                }}>
                                    {trackingResult.status}
                                </span>
                            </div>
                            <div style={{ display: 'flex', gap: '24px', marginBottom: '28px', fontSize: '14px', color: '#4B5563', flexWrap: 'wrap' }}>
                                <span><strong>Product:</strong> {trackingResult.product}</span>
                                <span><strong>Est. Delivery:</strong> {trackingResult.estimatedDelivery}</span>
                            </div>

                            {/* Progress Steps */}
                            <div>
                                {trackingResult.steps.map((step, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '16px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <div style={{
                                                width: '24px', height: '24px', borderRadius: '50%',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                background: step.done ? '#1A7F64' : '#E5E7EB',
                                                color: step.done ? '#fff' : '#9CA3AF',
                                                fontSize: '12px', fontWeight: 700, flexShrink: 0,
                                            }}>
                                                {step.done ? '✓' : (i + 1)}
                                            </div>
                                            {i < trackingResult.steps.length - 1 && (
                                                <div style={{
                                                    width: '2px', height: '36px',
                                                    background: step.done ? '#1A7F64' : '#E5E7EB',
                                                }} />
                                            )}
                                        </div>
                                        <div style={{ paddingBottom: '28px' }}>
                                            <p style={{ fontSize: '14px', fontWeight: step.done ? 600 : 400, color: step.done ? '#0F1111' : '#9CA3AF' }}>
                                                {step.title}
                                            </p>
                                            {step.date && <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '2px' }}>{step.date}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {trackingResult === 'not_found' && (
                        <div style={{
                            marginTop: '24px', padding: '28px', borderRadius: '16px',
                            background: '#FEF2F2', border: '1px solid #FECACA', textAlign: 'center',
                        }}>
                            <p style={{ fontWeight: 700, color: '#DC2626', marginBottom: '4px', fontSize: '16px' }}>❌ Order not found</p>
                            <p style={{ fontSize: '14px', color: '#EF4444' }}>Please double-check your order ID and try again.</p>
                        </div>
                    )}
                </div>

                {/* Divider */}
                <div style={{ borderTop: '1px solid #E5E7EB', margin: '0 0 56px' }} />

                {/* FAQ Section */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#0F1111', marginBottom: '24px' }}>
                        Frequently Asked Questions
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                style={{
                                    background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB',
                                    overflow: 'hidden', transition: 'all 0.2s',
                                }}
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    style={{
                                        width: '100%', padding: '20px 24px', display: 'flex',
                                        justifyContent: 'space-between', alignItems: 'center',
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        fontSize: '15px', fontWeight: 600, color: '#0F1111',
                                        textAlign: 'left',
                                    }}
                                >
                                    {faq.q}
                                    <span style={{
                                        fontSize: '18px', color: '#9CA3AF', transition: 'transform 0.2s',
                                        transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)',
                                        flexShrink: 0, marginLeft: '16px',
                                    }}>▾</span>
                                </button>
                                {openFaq === i && (
                                    <div style={{
                                        padding: '0 24px 20px',
                                        fontSize: '14px', color: '#4B5563', lineHeight: 1.7,
                                    }}>
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
