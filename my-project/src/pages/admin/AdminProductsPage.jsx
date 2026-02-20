import { useState, useEffect } from 'react'
import { FALLBACK_IMAGE, handleImageError } from '../../utils/fallbackImage'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header'
import Button from '../../components/Button'

const API_BASE = 'http://localhost:8080/api'

export default function AdminProductsPage() {
    const navigate = useNavigate()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [deleting, setDeleting] = useState(null)

    useEffect(() => {
        fetchProducts()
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

    const fetchProducts = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/products`, { headers })
            const data = await response.json()

            if (data.success) {
                setProducts(data.data || [])
            }
        } catch (error) {
            console.error('Failed to fetch products:', error)
        } finally {
            setLoading(false)
        }
    }

    const deleteProduct = async (productId) => {
        if (!confirm('Are you sure you want to delete this product?')) return

        const headers = getAuthHeaders()
        if (!headers) return

        setDeleting(productId)
        try {
            const response = await fetch(`${API_BASE}/products/${productId}`, {
                method: 'DELETE',
                headers
            })

            if (response.ok) {
                setProducts(products.filter(p => p.productId !== productId))
            } else {
                alert('Failed to delete product')
            }
        } catch (error) {
            console.error('Failed to delete product:', error)
        } finally {
            setDeleting(null)
        }
    }

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="h-16 bg-gray-200 rounded mb-4" />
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

            <div className="max-w-6xl mx-auto px-4 py-8">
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
                            Manage Products
                        </h1>
                    </div>
                    <Link to="/admin/products/new">
                        <Button variant="primary">
                            + Add Product
                        </Button>
                    </Link>
                </div>

                {/* Products Table */}
                <div className="bg-white rounded-lg overflow-hidden">
                    {products.length === 0 ? (
                        <div className="p-12 text-center">
                            <p style={{ color: 'var(--color-text-light)' }}>No products found</p>
                            <Link to="/admin/products/new">
                                <Button variant="primary" className="mt-4">
                                    Add Your First Product
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--color-border)' }}>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Product</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Category</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Price</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Stock</th>
                                    <th className="text-left p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Status</th>
                                    <th className="text-right p-4 font-medium" style={{ color: 'var(--color-text-dark)' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr
                                        key={product.productId}
                                        className={`border-b ${deleting === product.productId ? 'opacity-50' : ''}`}
                                        style={{ borderColor: 'var(--color-border)' }}
                                    >
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={product.primaryImage || FALLBACK_IMAGE}
                                                    alt={product.name}
                                                    className="w-12 h-12 object-cover rounded"
                                                    onError={(e) => {
                                                        handleImageError(e)
                                                    }}
                                                />
                                                <div>
                                                    <p
                                                        className="font-medium line-clamp-1"
                                                        style={{ color: 'var(--color-text-dark)' }}
                                                    >
                                                        {product.name}
                                                    </p>
                                                    <p
                                                        className="text-sm line-clamp-1"
                                                        style={{ color: 'var(--color-text-light)' }}
                                                    >
                                                        ID: {product.productId}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span style={{ color: 'var(--color-text-medium)' }}>
                                                {product.categoryName || 'Uncategorized'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span style={{ color: 'var(--color-text-dark)' }}>
                                                ₹{product.price?.toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span
                                                style={{
                                                    color: product.stock <= 5 ? '#DC2626' : 'var(--color-text-dark)'
                                                }}
                                            >
                                                {product.stock}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span
                                                className="px-2 py-1 rounded text-xs font-medium"
                                                style={{
                                                    backgroundColor: product.isActive ? '#D1FAE5' : '#FEE2E2',
                                                    color: product.isActive ? '#047857' : '#DC2626'
                                                }}
                                            >
                                                {product.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    to={`/admin/products/${product.productId}/edit`}
                                                    className="text-sm hover:underline"
                                                    style={{ color: 'var(--color-primary)' }}
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => deleteProduct(product.productId)}
                                                    disabled={deleting === product.productId}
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
