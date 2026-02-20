import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from '../components/Header'

const API_BASE = 'http://localhost:8080/api'

export default function DashboardPage() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [activeTab, setActiveTab] = useState('dashboard')

    // Profile form state
    const [profileForm, setProfileForm] = useState({
        name: '', email: '', phone: '', gender: 'male', dob: '1998-06-15'
    })
    const [profileSaved, setProfileSaved] = useState(false)

    // Addresses state
    const [addresses, setAddresses] = useState([])
    const [editingAddress, setEditingAddress] = useState(null) // address id or 'new'
    const [addressForm, setAddressForm] = useState({
        label: 'Home', name: '', line1: '', line2: '', city: '', state: '', pin: '', phone: ''
    })

    // Wishlist state
    const [wishlistItems, setWishlistItems] = useState([])
    const [wishlistLoading, setWishlistLoading] = useState(true)

    // Orders state
    const [orders] = useState([
        { id: 'ORD-20260215-001', date: '15 Feb 2026', total: 26990, status: 'Delivered', items: [{ name: 'Sony WH-1000XM5', qty: 1 }] },
        { id: 'ORD-20260210-002', date: '10 Feb 2026', total: 42989, status: 'Shipped', items: [{ name: 'Apple AirPods Max 2', qty: 1 }, { name: 'USB-C Charging Cable', qty: 2 }] },
        { id: 'ORD-20260201-003', date: '01 Feb 2026', total: 15999, status: 'Processing', items: [{ name: 'Samsung Galaxy Buds3 Pro', qty: 1 }] },
    ])

    useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (!storedUser) {
            navigate('/login')
            return
        }
        const parsed = JSON.parse(storedUser)
        setUser(parsed)
        setProfileForm(prev => ({
            ...prev,
            name: parsed.name || '',
            email: parsed.email || '',
            phone: parsed.phone || '+91 98765 43210',
        }))
        // Initialize addresses with the user's actual name
        setAddresses([
            { id: 1, label: 'Home', name: parsed.name || 'User', line1: '42, Sunrise Apartments, MG Road', line2: 'Near City Mall, Sector 18', city: 'Noida', state: 'Uttar Pradesh', pin: '201301', phone: '+91 98765 43210', isDefault: true },
            { id: 2, label: 'Office', name: parsed.name || 'User', line1: '5th Floor, Tower B, Tech Park', line2: 'Whitefield Main Road', city: 'Bangalore', state: 'Karnataka', pin: '560066', phone: '+91 98765 43211', isDefault: false },
        ])
        // Fetch wishlist from API
        fetchWishlist()
    }, [navigate])

    const fetchWishlist = async () => {
        setWishlistLoading(true)
        try {
            const response = await fetch(`${API_BASE}/products`)
            const data = await response.json()
            if (data.success && data.data?.length > 0) {
                // Pick first 4 products as wishlist items
                const items = data.data.slice(0, 4).map(p => ({
                    id: p.productId,
                    name: p.name,
                    price: Number(p.price),
                    originalPrice: Math.round(Number(p.price) * 1.3),
                    rating: (4 + Math.random()).toFixed(1),
                    reviewCount: Math.floor(50 + Math.random() * 500),
                    inStock: p.stock > 0,
                    imageUrl: p.images?.[0]?.imageUrl,
                }))
                setWishlistItems(items)
            } else {
                // Fallback static wishlist
                setWishlistItems([
                    { id: 1, name: 'Sony WH-1000XM5', price: 26990, originalPrice: 34990, rating: '4.8', reviewCount: 342, inStock: true },
                    { id: 2, name: 'Samsung Galaxy Buds3 Pro', price: 15999, originalPrice: 19999, rating: '4.5', reviewCount: 128, inStock: true },
                    { id: 3, name: 'JBL Charge 5', price: 13999, originalPrice: 17999, rating: '4.6', reviewCount: 215, inStock: false },
                    { id: 4, name: 'Apple AirPods Pro 2', price: 24900, originalPrice: 26900, rating: '4.9', reviewCount: 520, inStock: true },
                ])
            }
        } catch {
            setWishlistItems([
                { id: 1, name: 'Sony WH-1000XM5', price: 26990, originalPrice: 34990, rating: '4.8', reviewCount: 342, inStock: true },
                { id: 2, name: 'Samsung Galaxy Buds3 Pro', price: 15999, originalPrice: 19999, rating: '4.5', reviewCount: 128, inStock: true },
            ])
        } finally {
            setWishlistLoading(false)
        }
    }

    if (!user) return null

    // ── Profile Save ──
    const handleProfileSave = (e) => {
        e.preventDefault()
        // Update localStorage with new profile data
        const updatedUser = { ...user, name: profileForm.name, email: profileForm.email, phone: profileForm.phone }
        localStorage.setItem('user', JSON.stringify(updatedUser))
        setUser(updatedUser)
        // Also update all address names to match
        setAddresses(prev => prev.map(a => ({ ...a, name: profileForm.name })))
        setProfileSaved(true)
        setTimeout(() => setProfileSaved(false), 3000)
    }

    // ── Address Management ──
    const handleSetDefaultAddress = (id) => {
        setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })))
    }

    const handleDeleteAddress = (id) => {
        if (!confirm('Remove this address?')) return
        setAddresses(prev => prev.filter(a => a.id !== id))
    }

    const handleStartEditAddress = (addr) => {
        setEditingAddress(addr.id)
        setAddressForm({
            label: addr.label, name: addr.name, line1: addr.line1, line2: addr.line2,
            city: addr.city, state: addr.state, pin: addr.pin, phone: addr.phone
        })
    }

    const handleStartNewAddress = () => {
        setEditingAddress('new')
        setAddressForm({
            label: 'Home', name: profileForm.name, line1: '', line2: '', city: '', state: '', pin: '', phone: profileForm.phone
        })
    }

    const handleSaveAddress = (e) => {
        e.preventDefault()
        if (!addressForm.name || !addressForm.line1 || !addressForm.city || !addressForm.state || !addressForm.pin) {
            alert('Please fill all required fields')
            return
        }
        if (editingAddress === 'new') {
            const newId = addresses.length > 0 ? Math.max(...addresses.map(a => a.id)) + 1 : 1
            setAddresses(prev => [...prev, { ...addressForm, id: newId, isDefault: prev.length === 0 }])
        } else {
            setAddresses(prev => prev.map(a =>
                a.id === editingAddress ? { ...a, ...addressForm } : a
            ))
        }
        setEditingAddress(null)
    }

    const handleCancelAddressEdit = () => {
        setEditingAddress(null)
    }

    const handleRemoveWishlistItem = (id) => {
        setWishlistItems(prev => prev.filter(item => item.id !== id))
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    const menuItems = [
        { id: 'dashboard', label: 'Overview', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
        { id: 'orders', label: 'Orders', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg> },
        { id: 'profile', label: 'Profile', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
        { id: 'addresses', label: 'Addresses', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
        { id: 'wishlist', label: 'Wishlist', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
    ]

    /* ═══ DASHBOARD TAB ═══ */
    const renderDashboard = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-border relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold text-dark mb-4">Hello, {user.name.split(' ')[0]}!</h1>
                    <p className="text-light text-lg max-w-md">Welcome to your dashboard. Track orders, update your profile, and manage saved addresses.</p>
                </div>
                <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Active Orders', value: String(orders.length), color: '#1A7F64' },
                    { label: 'Wishlist Items', value: String(wishlistItems.length), color: '#FF8A3D' },
                    { label: 'Saved Addresses', value: String(addresses.length), color: '#22c55e' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-border cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => setActiveTab(i === 0 ? 'orders' : i === 1 ? 'wishlist' : 'addresses')}>
                        <p className="text-light font-medium mb-1">{stat.label}</p>
                        <p className="text-4xl font-black" style={{ color: stat.color }}>{stat.value}</p>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
                <h3 className="text-xl font-bold text-dark mb-6">Explore CartNest</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link to="/products" className="p-4 rounded-2xl bg-gray-light hover:bg-primary/10 transition-colors text-center group">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:text-primary">🎧</div>
                        <span className="text-sm font-bold text-dark">Shop Audio</span>
                    </Link>
                    <Link to="/deals" className="p-4 rounded-2xl bg-gray-light hover:bg-accent/10 transition-colors text-center group">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:text-accent">🔥</div>
                        <span className="text-sm font-bold text-dark">Best Deals</span>
                    </Link>
                    <Link to="/new-arrivals" className="p-4 rounded-2xl bg-gray-light hover:bg-success/10 transition-colors text-center group">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:text-success">📦</div>
                        <span className="text-sm font-bold text-dark">New In</span>
                    </Link>
                    <Link to="/contact" className="p-4 rounded-2xl bg-gray-light hover:bg-primary/10 transition-colors text-center group">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:text-primary">💬</div>
                        <span className="text-sm font-bold text-dark">Get Help</span>
                    </Link>
                </div>
            </div>
        </div>
    )

    /* ═══ ORDERS TAB ═══ */
    const renderOrders = () => (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-dark">My Orders</h2>
            {orders.map(order => (
                <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm border border-border">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div>
                            <p className="font-bold text-dark text-lg">{order.id}</p>
                            <p className="text-sm text-light">{order.date}</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                                    'bg-orange-100 text-orange-700'
                            }`}>
                            {order.status}
                        </span>
                    </div>
                    <div className="border-t border-gray-light pt-4">
                        {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between py-1">
                                <span className="text-medium">{item.name} × {item.qty}</span>
                            </div>
                        ))}
                        <div className="flex justify-between mt-3 pt-3 border-t border-gray-light">
                            <span className="font-bold text-dark">Total</span>
                            <span className="font-bold text-primary text-lg">₹{order.total.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )

    /* ═══ PROFILE TAB ═══ */
    const renderProfile = () => (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-border">
            <h2 className="text-2xl font-bold text-dark mb-8">Personal Information</h2>
            <form onSubmit={handleProfileSave} className="space-y-6 max-w-xl">
                <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold">
                        {profileForm.name.charAt(0)}
                    </div>
                    <div>
                        <p className="font-bold text-dark text-lg">{profileForm.name}</p>
                        <p className="text-sm text-light">Member since January 2026</p>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Full Name</label>
                    <input type="text" value={profileForm.name} onChange={e => setProfileForm(p => ({ ...p, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                    <p className="text-xs text-light mt-1">This name appears on all your saved addresses too.</p>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Email Address</label>
                    <input type="email" value={profileForm.email} onChange={e => setProfileForm(p => ({ ...p, email: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-dark mb-2">Phone Number</label>
                    <input type="tel" value={profileForm.phone} onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-dark mb-2">Gender</label>
                        <select value={profileForm.gender} onChange={e => setProfileForm(p => ({ ...p, gender: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white">
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-dark mb-2">Date of Birth</label>
                        <input type="date" value={profileForm.dob} onChange={e => setProfileForm(p => ({ ...p, dob: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                    </div>
                </div>
                <div className="flex items-center gap-4 pt-4">
                    <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all">
                        Save Changes
                    </button>
                    {profileSaved && (
                        <span className="text-sm text-green-600 font-semibold flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            Saved! Name updated everywhere.
                        </span>
                    )}
                </div>
            </form>
        </div>
    )

    /* ═══ ADDRESSES TAB ═══ */
    const renderAddressForm = () => (
        <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-primary mb-6">
            <h3 className="text-lg font-bold text-dark mb-4">{editingAddress === 'new' ? 'Add New Address' : 'Edit Address'}</h3>
            <form onSubmit={handleSaveAddress} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-dark mb-1">Label *</label>
                        <select value={addressForm.label} onChange={e => setAddressForm(p => ({ ...p, label: e.target.value }))}
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white text-sm">
                            <option>Home</option><option>Office</option><option>Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-dark mb-1">Full Name *</label>
                        <input type="text" value={addressForm.name} onChange={e => setAddressForm(p => ({ ...p, name: e.target.value }))}
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" required />
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-dark mb-1">Address Line 1 *</label>
                    <input type="text" value={addressForm.line1} onChange={e => setAddressForm(p => ({ ...p, line1: e.target.value }))} placeholder="House no., Building, Street"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" required />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-dark mb-1">Address Line 2</label>
                    <input type="text" value={addressForm.line2} onChange={e => setAddressForm(p => ({ ...p, line2: e.target.value }))} placeholder="Landmark, Area (optional)"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-dark mb-1">City *</label>
                        <input type="text" value={addressForm.city} onChange={e => setAddressForm(p => ({ ...p, city: e.target.value }))}
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" required />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-dark mb-1">State *</label>
                        <input type="text" value={addressForm.state} onChange={e => setAddressForm(p => ({ ...p, state: e.target.value }))}
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" required />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-dark mb-1">PIN Code *</label>
                        <input type="text" value={addressForm.pin} onChange={e => setAddressForm(p => ({ ...p, pin: e.target.value }))} maxLength="6"
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" required />
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-dark mb-1">Phone Number</label>
                    <input type="tel" value={addressForm.phone} onChange={e => setAddressForm(p => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-light focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm" />
                </div>
                <div className="flex gap-3 pt-2">
                    <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-dark transition-all">
                        {editingAddress === 'new' ? 'Add Address' : 'Save Changes'}
                    </button>
                    <button type="button" onClick={handleCancelAddressEdit} className="px-6 py-2.5 rounded-xl font-bold text-sm border border-border hover:bg-gray-light transition-all">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )

    const renderAddresses = () => (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-dark">Saved Addresses</h2>
                {editingAddress === null && (
                    <button onClick={handleStartNewAddress} className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-dark transition-all flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                        Add New
                    </button>
                )}
            </div>

            {editingAddress === 'new' && renderAddressForm()}

            {addresses.length === 0 && editingAddress === null && (
                <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-border">
                    <div className="w-16 h-16 bg-gray-light rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                    </div>
                    <p className="text-dark font-bold mb-1">No saved addresses</p>
                    <p className="text-light text-sm mb-4">Add an address for faster checkout.</p>
                    <button onClick={handleStartNewAddress} className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm">Add your first address</button>
                </div>
            )}

            {addresses.map(addr => (
                <div key={addr.id}>
                    {editingAddress === addr.id && renderAddressForm()}
                    {editingAddress !== addr.id && (
                        <div className={`bg-white rounded-3xl p-6 shadow-sm border-2 transition-all ${addr.isDefault ? 'border-primary' : 'border-border'}`}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <span className="px-3 py-1 rounded-full bg-gray-light text-sm font-bold text-dark">{addr.label}</span>
                                    {addr.isDefault && <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">Default</span>}
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => handleStartEditAddress(addr)} className="text-sm text-primary font-semibold hover:bg-primary/5 px-3 py-1 rounded-lg transition-all">Edit</button>
                                    <button onClick={() => handleDeleteAddress(addr.id)} className="text-sm text-error font-semibold hover:bg-error/5 px-3 py-1 rounded-lg transition-all">Delete</button>
                                </div>
                            </div>
                            <p className="font-bold text-dark">{addr.name}</p>
                            <p className="text-medium text-sm mt-1">{addr.line1}</p>
                            {addr.line2 && <p className="text-medium text-sm">{addr.line2}</p>}
                            <p className="text-medium text-sm">{addr.city}, {addr.state} — {addr.pin}</p>
                            <p className="text-light text-sm mt-2">{addr.phone}</p>
                            {!addr.isDefault && (
                                <button onClick={() => handleSetDefaultAddress(addr.id)} className="mt-4 text-sm text-primary font-bold hover:underline">Set as Default</button>
                            )}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )

    /* ═══ WISHLIST TAB ═══ */
    const renderWishlist = () => (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-dark">My Wishlist ({wishlistItems.length} items)</h2>
            {wishlistLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-border animate-pulse flex gap-5">
                            <div className="w-24 h-24 bg-gray-200 rounded-2xl" />
                            <div className="flex-1 space-y-3">
                                <div className="h-4 bg-gray-200 rounded w-3/4" />
                                <div className="h-5 bg-gray-200 rounded w-1/2" />
                                <div className="h-3 bg-gray-200 rounded w-1/3" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : wishlistItems.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-border">
                    <div className="w-16 h-16 bg-gray-light rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    </div>
                    <p className="text-dark font-bold mb-1">Your wishlist is empty</p>
                    <p className="text-light text-sm mb-4">Start adding products you love!</p>
                    <Link to="/products" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm inline-block">Browse Products</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {wishlistItems.map(item => (
                        <div key={item.id} className="bg-white rounded-3xl p-6 shadow-sm border border-border flex gap-5">
                            <Link to={`/product/${item.id}`} className="w-24 h-24 bg-gray-light rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-2" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<svg class="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'; }} />
                                ) : (
                                    <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                )}
                            </Link>
                            <div className="flex-1 min-w-0">
                                <Link to={`/product/${item.id}`} className="font-bold text-dark mb-1 hover:text-primary transition-colors block truncate">{item.name}</Link>
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                    <span className="text-lg font-bold text-primary">₹{item.price.toLocaleString('en-IN')}</span>
                                    <span className="text-sm text-light line-through">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                        {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 mb-3">
                                    <span className="text-sm text-dark font-medium">⭐ {item.rating}</span>
                                    <span className="text-xs text-light">({item.reviewCount} reviews)</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className={`text-sm font-bold px-4 py-2 rounded-xl transition-all ${item.inStock ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-gray-light text-light cursor-not-allowed'}`} disabled={!item.inStock}>
                                        {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                                    </button>
                                    <button onClick={() => handleRemoveWishlistItem(item.id)} className="text-sm text-error font-semibold hover:bg-error/5 px-3 py-2 rounded-xl transition-all">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return renderDashboard()
            case 'orders': return renderOrders()
            case 'profile': return renderProfile()
            case 'addresses': return renderAddresses()
            case 'wishlist': return renderWishlist()
            default: return renderDashboard()
        }
    }

    return (
        <div style={{ backgroundColor: 'var(--color-gray-light)', minHeight: '100vh' }}>
            <Header />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="lg:w-72 flex-shrink-0">
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-border sticky top-4">
                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-light">
                                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="min-w-0">
                                    <h2 className="font-bold text-dark text-lg truncate">{user.name}</h2>
                                    <p className="text-xs text-light truncate">{user.email}</p>
                                </div>
                            </div>
                            <nav className="space-y-1">
                                {menuItems.map(item => (
                                    <button key={item.id} onClick={() => setActiveTab(item.id)}
                                        className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-medium ${activeTab === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-light hover:bg-gray-light hover:text-dark'
                                            }`}>
                                        {item.icon}
                                        {item.label}
                                    </button>
                                ))}
                            </nav>
                            <div className="mt-8 pt-8 border-t border-gray-light">
                                <button onClick={handleLogout} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-error font-medium hover:bg-error/5 transition-all">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </aside>
                    <div className="flex-1">{renderContent()}</div>
                </div>
            </main>
        </div>
    )
}
