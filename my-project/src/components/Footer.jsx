import { Link } from 'react-router-dom'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        shop: [
            { label: 'All Products', to: '/products' },
            { label: 'Categories', to: '/products' },
            { label: 'New Arrivals', to: '/products' },
        ],
        account: [
            { label: 'My Profile', to: '/profile' },
            { label: 'My Orders', to: '/orders' },
            { label: 'Wishlist', to: '/wishlist' },
            { label: 'Addresses', to: '/addresses' },
        ],
        company: [
            { label: 'About Us', to: '/about' },
            { label: 'Contact Us', to: '/contact' },
        ],
    }

    return (
        <footer
            style={{
                backgroundColor: '#1a1a2e',
                color: '#e0e0e0',
                fontFamily: 'var(--font-family)',
            }}
        >
            {/* Main Footer */}
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <h3
                            className="text-xl font-bold mb-4"
                            style={{ color: '#ffffff' }}
                        >
                            Cart<span style={{ color: 'var(--color-accent)' }}>Nest</span>
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#a0a0b0' }}>
                            Your one-stop destination for quality products at unbeatable prices.
                            Shop with confidence, delivered with care.
                        </p>
                    </div>

                    {/* Quick Links - Shop */}
                    <div>
                        <h4 className="font-semibold mb-4" style={{ color: '#ffffff' }}>
                            Shop
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.shop.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.to}
                                        className="text-sm hover:underline transition-colors"
                                        style={{ color: '#a0a0b0' }}
                                        onMouseOver={(e) => e.target.style.color = '#ffffff'}
                                        onMouseOut={(e) => e.target.style.color = '#a0a0b0'}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links - Account */}
                    <div>
                        <h4 className="font-semibold mb-4" style={{ color: '#ffffff' }}>
                            My Account
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.account.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.to}
                                        className="text-sm hover:underline transition-colors"
                                        style={{ color: '#a0a0b0' }}
                                        onMouseOver={(e) => e.target.style.color = '#ffffff'}
                                        onMouseOut={(e) => e.target.style.color = '#a0a0b0'}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold mb-4" style={{ color: '#ffffff' }}>
                            Company
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.to}
                                        className="text-sm hover:underline transition-colors"
                                        style={{ color: '#a0a0b0' }}
                                        onMouseOver={(e) => e.target.style.color = '#ffffff'}
                                        onMouseOut={(e) => e.target.style.color = '#a0a0b0'}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Payment Icons */}
                        <div className="mt-6">
                            <p className="text-xs mb-2" style={{ color: '#a0a0b0' }}>
                                We Accept
                            </p>
                            <div className="flex gap-2 text-lg">
                                <span title="Visa">💳</span>
                                <span title="UPI">📱</span>
                                <span title="Cash on Delivery">💵</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                className="border-t"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            >
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-xs" style={{ color: '#a0a0b0' }}>
                        © {currentYear} CartNest by X Grace. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-xs" style={{ color: '#a0a0b0' }}>
                        <span className="hover:underline cursor-pointer">Privacy Policy</span>
                        <span className="hover:underline cursor-pointer">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
