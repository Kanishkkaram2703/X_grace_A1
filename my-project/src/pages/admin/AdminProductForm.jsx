import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../../components/Header'
import Button from '../../components/Button'
import Input from '../../components/Input'

const API_BASE = 'http://localhost:8080/api'

export default function AdminProductForm() {
    const navigate = useNavigate()
    const { productId } = useParams()
    const isEditing = Boolean(productId)

    const [loading, setLoading] = useState(isEditing)
    const [saving, setSaving] = useState(false)
    const [categories, setCategories] = useState([])
    const [errors, setErrors] = useState({})

    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        categoryId: '',
        isActive: true
    })

    useEffect(() => {
        fetchCategories()
        if (isEditing) {
            fetchProduct()
        }
    }, [productId])

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return null
        }
        return {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    }

    const fetchCategories = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/categories`, { headers })
            const data = await response.json()
            if (data.success) {
                setCategories(data.data || [])
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error)
        }
    }

    const fetchProduct = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/products/${productId}`, { headers })
            const data = await response.json()

            if (data.success && data.data) {
                const product = data.data
                setForm({
                    name: product.name || '',
                    description: product.description || '',
                    price: product.price?.toString() || '',
                    stock: product.stock?.toString() || '',
                    categoryId: product.categoryId?.toString() || '',
                    isActive: product.isActive ?? true
                })
            }
        } catch (error) {
            console.error('Failed to fetch product:', error)
        } finally {
            setLoading(false)
        }
    }

    const validate = () => {
        const newErrors = {}
        if (!form.name.trim()) newErrors.name = 'Name is required'
        if (!form.price || parseFloat(form.price) <= 0) newErrors.price = 'Valid price is required'
        if (!form.stock || parseInt(form.stock) < 0) newErrors.stock = 'Valid stock is required'
        if (!form.categoryId) newErrors.categoryId = 'Category is required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return

        const headers = getAuthHeaders()
        if (!headers) return

        setSaving(true)
        try {
            const payload = {
                name: form.name.trim(),
                description: form.description.trim(),
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
                categoryId: parseInt(form.categoryId),
                isActive: form.isActive
            }

            const url = isEditing
                ? `${API_BASE}/products/${productId}`
                : `${API_BASE}/products`

            const response = await fetch(url, {
                method: isEditing ? 'PUT' : 'POST',
                headers,
                body: JSON.stringify(payload)
            })

            const data = await response.json()

            if (data.success) {
                navigate('/admin/products')
            } else {
                setErrors({ submit: data.message || 'Failed to save product' })
            }
        } catch (error) {
            setErrors({ submit: 'Failed to save product' })
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-2xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            <div className="space-y-4">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="h-12 bg-gray-200 rounded" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-2xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/admin/products"
                        className="text-sm hover:underline mb-2 inline-block"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        ← Back to Products
                    </Link>
                    <h1
                        style={{
                            fontFamily: 'var(--font-family)',
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-dark)'
                        }}
                    >
                        {isEditing ? 'Edit Product' : 'Add New Product'}
                    </h1>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6">
                    {errors.submit && (
                        <div
                            className="mb-4 p-3 rounded text-sm"
                            style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
                        >
                            {errors.submit}
                        </div>
                    )}

                    <div className="space-y-4">
                        <Input
                            label="Product Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            error={errors.name}
                            placeholder="Enter product name"
                        />

                        <div>
                            <label
                                className="block mb-2 font-medium text-sm"
                                style={{ color: 'var(--color-text-dark)' }}
                            >
                                Description
                            </label>
                            <textarea
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                placeholder="Enter product description"
                                rows={4}
                                className="w-full px-4 py-3 rounded border transition-colors"
                                style={{
                                    borderColor: 'var(--color-border)',
                                    fontFamily: 'var(--font-family)'
                                }}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={form.price}
                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                                error={errors.price}
                                placeholder="0.00"
                            />

                            <Input
                                label="Stock"
                                type="number"
                                min="0"
                                value={form.stock}
                                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                error={errors.stock}
                                placeholder="0"
                            />
                        </div>

                        <div>
                            <label
                                className="block mb-2 font-medium text-sm"
                                style={{ color: 'var(--color-text-dark)' }}
                            >
                                Category
                            </label>
                            <select
                                value={form.categoryId}
                                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                                className="w-full px-4 py-3 rounded border transition-colors"
                                style={{
                                    borderColor: errors.categoryId ? '#DC2626' : 'var(--color-border)',
                                    fontFamily: 'var(--font-family)'
                                }}
                            >
                                <option value="">Select a category</option>
                                {categories.map(cat => (
                                    <option key={cat.categoryId} value={cat.categoryId}>
                                        {cat.categoryName}
                                    </option>
                                ))}
                            </select>
                            {errors.categoryId && (
                                <p className="text-sm mt-1" style={{ color: '#DC2626' }}>
                                    {errors.categoryId}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isActive"
                                checked={form.isActive}
                                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                                className="w-4 h-4"
                            />
                            <label
                                htmlFor="isActive"
                                style={{ color: 'var(--color-text-dark)' }}
                            >
                                Product is active (visible to customers)
                            </label>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6 pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product')}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate('/admin/products')}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
