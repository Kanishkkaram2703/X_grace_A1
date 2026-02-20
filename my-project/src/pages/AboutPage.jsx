import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
    const teamMembers = [
        { name: 'X Grace Team', role: 'Development', avatar: '👨‍💻' },
        { name: 'Product Design', role: 'UI/UX', avatar: '🎨' },
        { name: 'Operations', role: 'Logistics', avatar: '📦' }
    ]

    const stats = [
        { label: 'Products', value: '500+' },
        { label: 'Happy Customers', value: '10K+' },
        { label: 'Cities Served', value: '50+' },
        { label: 'Years Experience', value: '3+' }
    ]

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-5xl mx-auto px-4 py-12">
                {/* Hero Section */}
                <div className="bg-white rounded-lg p-8 md:p-12 mb-8 text-center">
                    <h1
                        className="mb-4"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-4xl)',
                            fontWeight: 'var(--font-weight-bold)',
                            color: 'var(--color-text-dark)',
                            lineHeight: 'var(--line-height-tight)'
                        }}
                    >
                        About <span style={{ color: 'var(--color-primary)' }}>CartNest</span>
                    </h1>
                    <p
                        className="max-w-2xl mx-auto"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-lg)',
                            color: 'var(--color-text-medium)',
                            lineHeight: 'var(--line-height-relaxed)'
                        }}
                    >
                        We&apos;re on a mission to bring you the best products at unbeatable prices.
                        Built with ❤️ by the X Grace team, CartNest is your one-stop destination for
                        quality products delivered right to your doorstep.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg p-6 text-center"
                        >
                            <p
                                className="text-2xl md:text-3xl font-bold mb-1"
                                style={{ color: 'var(--color-primary)' }}
                            >
                                {stat.value}
                            </p>
                            <p
                                className="text-sm"
                                style={{ color: 'var(--color-text-medium)' }}
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Our Story */}
                <div className="bg-white rounded-lg p-8 mb-8">
                    <h2
                        className="mb-4"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-semibold)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Our Story
                    </h2>
                    <div className="space-y-4" style={{ color: 'var(--color-text-medium)', lineHeight: 'var(--line-height-relaxed)' }}>
                        <p>
                            CartNest started with a simple idea — to make online shopping effortless, affordable,
                            and enjoyable for everyone. We believe that everyone deserves access to quality products
                            without breaking the bank.
                        </p>
                        <p>
                            From humble beginnings, we&apos;ve grown to serve thousands of customers across India.
                            Our carefully curated catalog spans electronics, fashion, home essentials, and more —
                            sourced directly from trusted manufacturers and brands.
                        </p>
                        <p>
                            What sets us apart is our commitment to customer satisfaction. Every order is handled
                            with care, and our dedicated support team is always here to help.
                        </p>
                    </div>
                </div>

                {/* Why Choose Us */}
                <div className="bg-white rounded-lg p-8 mb-8">
                    <h2
                        className="mb-6"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-semibold)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Why Choose CartNest?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { icon: '🚚', title: 'Fast Delivery', desc: 'Quick and reliable delivery to your doorstep across India.' },
                            { icon: '🔒', title: 'Secure Payments', desc: 'Multiple payment options with industry-standard security.' },
                            { icon: '🔄', title: 'Easy Returns', desc: 'Hassle-free returns within 7 days of delivery.' }
                        ].map((item, index) => (
                            <div key={index} className="text-center p-4">
                                <span className="text-4xl block mb-3">{item.icon}</span>
                                <h3
                                    className="font-medium mb-2"
                                    style={{ color: 'var(--color-text-dark)' }}
                                >
                                    {item.title}
                                </h3>
                                <p className="text-sm" style={{ color: 'var(--color-text-medium)' }}>
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team */}
                <div className="bg-white rounded-lg p-8 mb-8">
                    <h2
                        className="mb-6 text-center"
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-semibold)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        Our Team
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="text-center p-4">
                                <div
                                    className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl"
                                    style={{ backgroundColor: 'var(--color-background)' }}
                                >
                                    {member.avatar}
                                </div>
                                <h3
                                    className="font-medium"
                                    style={{ color: 'var(--color-text-dark)' }}
                                >
                                    {member.name}
                                </h3>
                                <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div
                    className="rounded-lg p-8 text-center"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                >
                    <h2
                        className="mb-3 text-white text-2xl font-semibold"
                        style={{ fontFamily: 'var(--font-family)' }}
                    >
                        Ready to start shopping?
                    </h2>
                    <p className="text-white/80 mb-6">
                        Discover thousands of products at amazing prices.
                    </p>
                    <Link to="/products">
                        <button
                            className="px-8 py-3 rounded-lg font-medium transition-all hover:opacity-90"
                            style={{
                                backgroundColor: 'var(--color-white)',
                                color: 'var(--color-primary)'
                            }}
                        >
                            Explore Products
                        </button>
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    )
}
