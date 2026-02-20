import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'

export default function AddressesPage() {
    const [addresses, setAddresses] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        isDefault: false
    })

    useEffect(() => {
        const stored = localStorage.getItem('addresses')
        if (stored) {
            setAddresses(JSON.parse(stored))
        }
    }, [])

    const saveAddresses = (items) => {
        setAddresses(items)
        localStorage.setItem('addresses', JSON.stringify(items))
    }

    const resetForm = () => {
        setFormData({ fullName: '', phone: '', street: '', city: '', state: '', zipCode: '', isDefault: false })
        setEditingId(null)
        setShowForm(false)
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (editingId) {
            const updated = addresses.map(addr =>
                addr.id === editingId
                    ? { ...formData, id: editingId }
                    : formData.isDefault ? { ...addr, isDefault: false } : addr
            )
            saveAddresses(updated)
        } else {
            const newAddr = { ...formData, id: Date.now().toString() }
            if (newAddr.isDefault) {
                const updated = addresses.map(a => ({ ...a, isDefault: false }))
                saveAddresses([...updated, newAddr])
            } else {
                saveAddresses([...addresses, newAddr])
            }
        }

        resetForm()
    }

    const handleEdit = (address) => {
        setFormData(address)
        setEditingId(address.id)
        setShowForm(true)
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this address?')) {
            saveAddresses(addresses.filter(a => a.id !== id))
        }
    }

    const setAsDefault = (id) => {
        const updated = addresses.map(a => ({ ...a, isDefault: a.id === id }))
        saveAddresses(updated)
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <h1
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        My Addresses
                    </h1>
                    <Button variant="primary" onClick={() => setShowForm(true)}>
                        + Add Address
                    </Button>
                </div>

                {addresses.length === 0 ? (
                    <div className="bg-white rounded-lg p-12 text-center">
                        <svg
                            className="w-20 h-20 mx-auto mb-4"
                            style={{ color: 'var(--color-border)' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <h2
                            className="text-lg mb-2"
                            style={{ fontFamily: 'var(--font-family)', color: 'var(--color-text-dark)' }}
                        >
                            No addresses saved
                        </h2>
                        <p className="mb-6" style={{ color: 'var(--color-text-light)' }}>
                            Add a shipping address for faster checkout
                        </p>
                        <Button variant="primary" onClick={() => setShowForm(true)}>
                            Add Your First Address
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map(address => (
                            <div
                                key={address.id}
                                className="bg-white rounded-lg p-5 border-2 relative"
                                style={{
                                    borderColor: address.isDefault ? 'var(--color-primary)' : 'transparent'
                                }}
                            >
                                {address.isDefault && (
                                    <span
                                        className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full font-medium"
                                        style={{
                                            backgroundColor: 'rgba(44, 95, 45, 0.1)',
                                            color: 'var(--color-primary)'
                                        }}
                                    >
                                        Default
                                    </span>
                                )}

                                <h3
                                    className="font-medium mb-1"
                                    style={{ color: 'var(--color-text-dark)' }}
                                >
                                    {address.fullName}
                                </h3>
                                <p className="text-sm" style={{ color: 'var(--color-text-medium)' }}>
                                    {address.street}
                                </p>
                                <p className="text-sm" style={{ color: 'var(--color-text-medium)' }}>
                                    {address.city}, {address.state} - {address.zipCode}
                                </p>
                                <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>
                                    📞 {address.phone}
                                </p>

                                <div className="flex gap-3 mt-4 pt-3 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
                                    <button
                                        onClick={() => handleEdit(address)}
                                        className="text-sm font-medium hover:underline"
                                        style={{ color: 'var(--color-primary)' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(address.id)}
                                        className="text-sm font-medium hover:underline"
                                        style={{ color: '#DC2626' }}
                                    >
                                        Delete
                                    </button>
                                    {!address.isDefault && (
                                        <button
                                            onClick={() => setAsDefault(address.id)}
                                            className="text-sm font-medium hover:underline"
                                            style={{ color: 'var(--color-text-medium)' }}
                                        >
                                            Set as Default
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add/Edit Address Modal */}
            {showForm && (
                <Modal
                    title={editingId ? 'Edit Address' : 'Add New Address'}
                    onClose={resetForm}
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Recipient name"
                                required
                            />
                            <Input
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone number"
                                required
                            />
                        </div>
                        <Input
                            label="Street Address"
                            name="street"
                            value={formData.street}
                            onChange={handleChange}
                            placeholder="House no., Building, Street"
                            required
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                                label="City"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="City"
                                required
                            />
                            <Input
                                label="State"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                placeholder="State"
                                required
                            />
                            <Input
                                label="PIN Code"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                                placeholder="PIN Code"
                                required
                            />
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                name="isDefault"
                                checked={formData.isDefault}
                                onChange={handleChange}
                                className="accent-[#2C5F2D]"
                            />
                            <span className="text-sm" style={{ color: 'var(--color-text-medium)' }}>
                                Set as default address
                            </span>
                        </label>

                        <div className="flex gap-3 pt-2">
                            <Button variant="outline" type="button" onClick={resetForm}>
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                {editingId ? 'Update Address' : 'Save Address'}
                            </Button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    )
}
