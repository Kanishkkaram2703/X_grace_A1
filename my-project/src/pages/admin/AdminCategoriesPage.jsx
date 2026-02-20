import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header'
import Button from '../../components/Button'
import Input from '../../components/Input'

const API_BASE = 'http://localhost:8080/api'

export default function AdminCategoriesPage() {
    const navigate = useNavigate()
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState(null)
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(null)
    const [form, setForm] = useState({ name: '', parentId: '' })
    const [error, setError] = useState('')

    useEffect(() => {
        fetchCategories()
    }, [])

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
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.name.trim()) {
            setError('Category name is required')
            return
        }

        const headers = getAuthHeaders()
        if (!headers) return

        setSaving(true)
        setError('')

        try {
            const url = editing
                ? `${API_BASE}/categories/${editing}`
                : `${API_BASE}/categories`

            const payload = {
                categoryName: form.name.trim(),
                parentCategoryId: form.parentId ? parseInt(form.parentId) : null
            }

            const response = await fetch(url, {
                method: editing ? 'PUT' : 'POST',
                headers,
                body: JSON.stringify(payload)
            })

            const data = await response.json()

            if (data.success) {
                fetchCategories()
                setShowForm(false)
                setEditing(null)
                setForm({ name: '', parentId: '' })
            } else {
                setError(data.message || 'Failed to save category')
            }
        } catch (error) {
            setError('Failed to save category')
        } finally {
            setSaving(false)
        }
    }

    const startEdit = (category) => {
        setEditing(category.categoryId)
        setForm({
            name: category.categoryName,
            parentId: category.parentCategoryId?.toString() || ''
        })
        setShowForm(true)
        setError('')
    }

    const cancelForm = () => {
        setShowForm(false)
        setEditing(null)
        setForm({ name: '', parentId: '' })
        setError('')
    }

    const deleteCategory = async (categoryId) => {
        if (!confirm('Are you sure you want to delete this category?')) return

        const headers = getAuthHeaders()
        if (!headers) return

        setDeleting(categoryId)
        try {
            const response = await fetch(`${API_BASE}/categories/${categoryId}`, {
                method: 'DELETE',
                headers
            })

            const data = await response.json()

            if (response.ok) {
                setCategories(categories.filter(c => c.categoryId !== categoryId))
            } else {
                alert(data.message || 'Failed to delete category')
            }
        } catch (error) {
            alert('Failed to delete category')
        } finally {
            setDeleting(null)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-12 bg-gray-200 rounded mb-4" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
            <Header />

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link
                            to="/admin"
                            className="text-sm hover:underline mb-2 inline-block"
                            style={{ color: 'var(--color-primary)' }}
                        >
                            ← Back to Dashboard
                        </Link>
                        <h1
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: 'var(--font-size-2xl)',
                                fontWeight: 'var(--font-weight-medium)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            Manage Categories
                        </h1>
                    </div>
                    {!showForm && (
                        <Button variant="primary" onClick={() => setShowForm(true)}>
                            + Add Category
                        </Button>
                    )}
                </div>

                {/* Form */}
                {showForm && (
                    <div className="bg-white rounded-lg p-6 mb-6">
                        <h2
                            className="font-medium mb-4"
                            style={{
                                fontFamily: 'var(--font-family)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            {editing ? 'Edit Category' : 'Add New Category'}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            {error && (
                                <div
                                    className="mb-4 p-3 rounded text-sm"
                                    style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
                                >
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <Input
                                    label="Category Name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="Enter category name"
                                />

                                <div>
                                    <label
                                        className="block mb-2 font-medium text-sm"
                                        style={{ color: 'var(--color-text-dark)' }}
                                    >
                                        Parent Category (optional)
                                    </label>
                                    <select
                                        value={form.parentId}
                                        onChange={(e) => setForm({ ...form, parentId: e.target.value })}
                                        className="w-full px-4 py-3 rounded border"
                                        style={{ borderColor: 'var(--color-border)' }}
                                    >
                                        <option value="">None (Top Level)</option>
                                        {categories
                                            .filter(c => c.categoryId !== editing)
                                            .map(cat => (
                                                <option key={cat.categoryId} value={cat.categoryId}>
                                                    {cat.categoryName}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button type="submit" variant="primary" disabled={saving}>
                                    {saving ? 'Saving...' : (editing ? 'Update' : 'Create')}
                                </Button>
                                <Button type="button" variant="outline" onClick={cancelForm}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Categories List */}
                <div className="bg-white rounded-lg overflow-hidden">
                    {categories.length === 0 ? (
                        <div className="p-12 text-center">
                            <p style={{ color: 'var(--color-text-light)' }}>No categories found</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--color-border)' }}>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Category</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Parent</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Products</th>
                                    <th className="text-right p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map(category => (
                                    <tr
                                        key={category.categoryId}
                                        className={`border-b ${deleting === category.categoryId ? 'opacity-50' : ''}`}
                                        style={{ borderColor: 'var(--color-border)' }}
                                    >
                                        <td className="p-4">
                                            <span style={{ color: 'var(--color-text-dark)' }}>
                                                {category.categoryName}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span style={{ color: 'var(--color-text-light)' }}>
                                                {category.parentCategoryName || '—'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span style={{ color: 'var(--color-text-medium)' }}>
                                                {category.productCount || 0}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => startEdit(category)}
                                                    className="text-sm hover:underline"
                                                    style={{ color: 'var(--color-primary)' }}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => deleteCategory(category.categoryId)}
                                                    disabled={deleting === category.categoryId}
                                                    className="text-sm hover:underline disabled:opacity-50"
                                                    style={{ color: '#DC2626' }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    )
}
