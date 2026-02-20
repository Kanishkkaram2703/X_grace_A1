import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/Header'
import Button from '../../components/Button'
import Badge from '../../components/Badge'

const API_BASE = 'http://localhost:8080/api'

export default function AdminUsersPage() {
    const navigate = useNavigate()
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        fetchUsers()
    }, [])

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token')
        const user = JSON.parse(localStorage.getItem('user') || '{}')

        if (!token || user.role !== 'ADMIN') {
            navigate('/login')
            return null
        }
        return {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    }

    const fetchUsers = async () => {
        const headers = getAuthHeaders()
        if (!headers) return

        try {
            const response = await fetch(`${API_BASE}/admin/users`, { headers })
            const data = await response.json()

            if (data.success) {
                setUsers(data.data || [])
            }
        } catch (error) {
            console.error('Failed to fetch users:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (loading) {
        return (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                        <div className="bg-white rounded-lg p-6">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="flex gap-4 py-3 border-b last:border-0">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                    <div className="flex-1">
                                        <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                                        <div className="h-3 bg-gray-200 rounded w-1/4" />
                                    </div>
                                </div>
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
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1
                            style={{
                                fontFamily: 'var(--font-family)',
                                fontSize: 'var(--font-size-2xl)',
                                fontWeight: 'var(--font-weight-medium)',
                                color: 'var(--color-text-dark)'
                            }}
                        >
                            Users Management
                        </h1>
                        <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>
                            {users.length} total users
                        </p>
                    </div>

                    {/* Search */}
                    <div className="w-full sm:w-72">
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg text-sm focus:outline-none transition-colors"
                            style={{
                                borderColor: 'var(--color-border)',
                                fontFamily: 'var(--font-family)'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
                        />
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr style={{ backgroundColor: 'var(--color-background)' }}>
                                    <th className="text-left px-6 py-3 text-xs font-semibold uppercase" style={{ color: 'var(--color-text-light)' }}>User</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold uppercase" style={{ color: 'var(--color-text-light)' }}>Email</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold uppercase" style={{ color: 'var(--color-text-light)' }}>Role</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold uppercase" style={{ color: 'var(--color-text-light)' }}>Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y" style={{ divideColor: 'var(--color-border-light)' }}>
                                {filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center" style={{ color: 'var(--color-text-light)' }}>
                                            {searchQuery ? 'No users found matching your search.' : 'No users found.'}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map(user => (
                                        <tr key={user.userId} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className="w-9 h-9 rounded-full flex items-center justify-center font-medium text-white text-sm"
                                                        style={{ backgroundColor: 'var(--color-primary)' }}
                                                    >
                                                        {user.name?.charAt(0)?.toUpperCase() || '?'}
                                                    </div>
                                                    <span
                                                        className="font-medium text-sm"
                                                        style={{ color: 'var(--color-text-dark)' }}
                                                    >
                                                        {user.name || 'Unknown'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-text-medium)' }}>
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className="inline-flex px-2 py-1 rounded-full text-xs font-medium"
                                                    style={{
                                                        backgroundColor: user.role === 'ADMIN'
                                                            ? 'rgba(44, 95, 45, 0.1)'
                                                            : 'rgba(107, 114, 128, 0.1)',
                                                        color: user.role === 'ADMIN'
                                                            ? 'var(--color-primary)'
                                                            : 'var(--color-text-medium)'
                                                    }}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-text-light)' }}>
                                                {user.createdAt
                                                    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })
                                                    : '-'
                                                }
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Back to Admin */}
                <div className="mt-6">
                    <Button variant="outline" onClick={() => navigate('/admin')}>
                        ← Back to Admin Dashboard
                    </Button>
                </div>
            </div>
        </div>
    )
}
