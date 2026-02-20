import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import { clearAuth, getCurrentUser, getToken } from '../utils/auth'

const API_BASE = 'http://localhost:8080/api'

/**
 * Header component with CartNest design
 * Top promotional banner + main navigation
 */
export default function Header({ showSearch = true }) {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [cartCount, setCartCount] = useState(0)
    const [showUserMenu, setShowUserMenu] = useState(false)

    const fetchCartCount = async () => {
        const token = getToken()
        if (!token) {
            setCartCount(0)
            return
        }
        try {
            const response = await fetch(`${API_BASE}/cart`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            const data = await response.json()
            if (data.success && data.data?.items) {
                setCartCount(data.data.items.reduce((sum, item) => sum + item.quantity, 0))
            }
        } catch (error) {
            console.error('Failed to fetch cart:', error)
            setCartCount(0)
        }
    }

    useEffect(() => {
        const syncAuthAndCart = () => {
            setUser(getCurrentUser())
            fetchCartCount()
        }

        syncAuthAndCart()
        window.addEventListener('storage', syncAuthAndCart)

        return () => window.removeEventListener('storage', syncAuthAndCart)
    }, [])

    const handleLogout = () => {
        clearAuth()
        setUser(null)
        setCartCount(0)
        setShowUserMenu(false)
        navigate('/logout')
    }

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
        }
    }

    // Styles
    const topBannerStyle = {
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-white)',
        height: 'var(--banner-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 var(--spacing-xl)',
        fontSize: 'var(--font-size-xs)',
        fontFamily: 'var(--font-family)',
    }

    const bannerLeftStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
    }

    const bannerCenterStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-base)',
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
    }

    const shopNowLinkStyle = {
        color: 'var(--color-white)',
        textDecoration: 'underline',
        fontWeight: 'var(--font-weight-medium)',
    }

    const bannerRightStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-lg)',
    }

    const mainNavStyle = {
        backgroundColor: 'var(--color-white)',
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 var(--spacing-xl)',
    }

    const logoStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        textDecoration: 'none',
        marginRight: 'var(--spacing-2xl)',
    }

    const logoTextStyle = {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-dark)',
        fontFamily: 'var(--font-family)',
    }

    const navLinksStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-lg)',
        flex: 1,
    }

    const navLinkStyle = {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-medium)',
        color: 'var(--color-text-dark)',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-xs)',
        padding: 'var(--spacing-sm) 0',
        fontFamily: 'var(--font-family)',
        cursor: 'pointer',
    }

    const searchContainerStyle = {
        flex: '0 0 280px',
        marginLeft: 'auto',
        marginRight: 'var(--spacing-lg)',
    }

    const searchInputStyle = {
        width: '100%',
        height: '40px',
        padding: '0 16px 0 40px',
        backgroundColor: 'var(--color-background)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-base)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
        outline: 'none',
    }

    const rightActionsStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-lg)',
    }

    const actionButtonStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-xs)',
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-dark)',
        textDecoration: 'none',
        fontFamily: 'var(--font-family)',
        cursor: 'pointer',
        background: 'none',
        border: 'none',
        padding: 0,
    }

    const dropdownStyle = {
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: 'var(--spacing-sm)',
        minWidth: '180px',
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-base)',
        boxShadow: 'var(--shadow-lg)',
        padding: 'var(--spacing-sm) 0',
        zIndex: 100,
    }

    const dropdownItemStyle = {
        display: 'block',
        width: '100%',
        padding: 'var(--spacing-sm) var(--spacing-base)',
        textAlign: 'left',
        backgroundColor: 'transparent',
        border: 'none',
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-dark)',
        textDecoration: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-family)',
    }

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 50 }}>
            {/* Top Promotional Banner */}
            <div style={topBannerStyle}>
                <div style={bannerLeftStyle}>
                    {/* Left side spacer */}
                </div>

                <div style={bannerCenterStyle}>
                    <span>Get 50% Off on Selected Items</span>
                    <span style={{ opacity: 0.6 }}>|</span>
                    <a href="/products" style={shopNowLinkStyle}>Shop Now</a>
                </div>

                <div style={bannerRightStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <span>Eng</span>
                        <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 10l5 5 5-5z" />
                        </svg>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <span>Location</span>
                        <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 10l5 5 5-5z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav style={mainNavStyle}>
                {/* Logo */}
                <Link to="/" style={logoStyle}>
                    <img src="/logo.png" alt="CartNest" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                    <span style={logoTextStyle}>CartNest</span>
                </Link>

                {/* Navigation Links */}
                <div style={navLinksStyle}>
                    <Link to="/categories" style={navLinkStyle}>Categories</Link>
                    <Link to="/deals" style={navLinkStyle}>Deals</Link>
                    <Link to="/new-arrivals" style={navLinkStyle}>What's New</Link>
                    <Link to="/delivery" style={navLinkStyle}>Delivery</Link>
                </div>

                {/* Search */}
                {showSearch && (
                    <form onSubmit={handleSearch} style={searchContainerStyle}>
                        <div style={{ position: 'relative' }}>
                            <svg
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--color-text-light)',
                                }}
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search Product"
                                style={searchInputStyle}
                            />
                        </div>
                    </form>
                )}

                {/* Right Actions */}
                <div style={rightActionsStyle}>
                    {/* Account */}
                    {user ? (
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                style={actionButtonStyle}
                            >
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span>Account</span>
                            </button>
                            {showUserMenu && (
                                <div style={dropdownStyle}>
                                    <Link to="/dashboard" style={dropdownItemStyle} onClick={() => setShowUserMenu(false)}>
                                        My Account
                                    </Link>
                                    <Link to="/orders" style={dropdownItemStyle} onClick={() => setShowUserMenu(false)}>
                                        Orders
                                    </Link>
                                    {user.role === 'ADMIN' && (
                                        <Link to="/admin" style={{ ...dropdownItemStyle, color: 'var(--color-primary)' }} onClick={() => setShowUserMenu(false)}>
                                            Admin Panel
                                        </Link>
                                    )}
                                    <div style={{ borderTop: '1px solid var(--color-border)', margin: 'var(--spacing-sm) 0' }} />
                                    <button onClick={handleLogout} style={dropdownItemStyle}>
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login" style={actionButtonStyle}>
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span>Login</span>
                            </Link>
                            <Link to="/register" style={{ ...actionButtonStyle, color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)' }}>
                                <span>Register</span>
                            </Link>
                        </>
                    )}

                    {/* Cart */}
                    <Link to="/cart" style={{ ...actionButtonStyle, position: 'relative' }}>
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>Cart</span>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'var(--color-primary)',
                                color: 'var(--color-white)',
                                fontSize: '10px',
                                fontWeight: 'var(--font-weight-bold)',
                                borderRadius: 'var(--radius-full)',
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </nav>
        </header>
    )
}

Header.propTypes = {
    showSearch: PropTypes.bool,
}
