/**
 * Centralized API service for CartNest e-commerce application
 * Handles all HTTP requests to the backend with consistent error handling
 */

const API_BASE = 'http://localhost:8080/api'

// Get authentication token from localStorage
export const getToken = () => localStorage.getItem('token')

// Get current user from localStorage
export const getUser = () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
}

// Save auth data to localStorage
export const saveAuth = (token, user) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
}

// Clear auth data from localStorage
export const clearAuth = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
}

// Check if user is authenticated
export const isAuthenticated = () => !!getToken()

// Create headers with optional authentication
const createHeaders = (includeAuth = false, contentType = 'application/json') => {
    const headers = {}
    if (contentType) {
        headers['Content-Type'] = contentType
    }
    if (includeAuth) {
        const token = getToken()
        if (token) {
            headers['Authorization'] = `Bearer ${token}`
        }
    }
    return headers
}

// Generic API request handler
const apiRequest = async (endpoint, options = {}) => {
    const { method = 'GET', body, auth = false, contentType = 'application/json' } = options

    const config = {
        method,
        headers: createHeaders(auth, contentType),
    }

    if (body && contentType === 'application/json') {
        config.body = JSON.stringify(body)
    } else if (body) {
        config.body = body
    }

    const response = await fetch(`${API_BASE}${endpoint}`, config)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'Request failed')
    }

    return data
}

// ==================== AUTH API ====================

export const authAPI = {
    login: async (email, password) => {
        const data = await apiRequest('/auth/login', {
            method: 'POST',
            body: { email, password }
        })
        if (data.success && data.data) {
            saveAuth(data.data.token, data.data.user)
        }
        return data
    },

    register: async (userData) => {
        const data = await apiRequest('/auth/register', {
            method: 'POST',
            body: userData
        })
        if (data.success && data.data) {
            saveAuth(data.data.token, data.data.user)
        }
        return data
    },

    logout: () => {
        clearAuth()
    },

    forgotPassword: async (email) => {
        return apiRequest('/auth/forgot-password', {
            method: 'POST',
            body: { email }
        })
    }
}

// ==================== PRODUCTS API ====================

export const productsAPI = {
    getAll: (categoryId = null, search = null) => {
        let endpoint = '/products'
        const params = new URLSearchParams()
        if (categoryId) params.append('categoryId', categoryId)
        if (search) params.append('search', search)
        if (params.toString()) endpoint += `?${params.toString()}`
        return apiRequest(endpoint)
    },

    getById: (productId) => apiRequest(`/products/${productId}`),
}

// ==================== CATEGORIES API ====================

export const categoriesAPI = {
    getAll: (flat = false) => apiRequest(`/categories?flat=${flat}`),
    getById: (categoryId) => apiRequest(`/categories/${categoryId}`),
}

// ==================== CART API ====================

export const cartAPI = {
    get: () => apiRequest('/cart', { auth: true }),

    addItem: (productId, quantity = 1) => apiRequest('/cart/items', {
        method: 'POST',
        body: { productId, quantity },
        auth: true
    }),

    updateItem: (cartItemId, quantity) => apiRequest(`/cart/items/${cartItemId}?quantity=${quantity}`, {
        method: 'PUT',
        auth: true
    }),

    removeItem: (cartItemId) => apiRequest(`/cart/items/${cartItemId}`, {
        method: 'DELETE',
        auth: true
    }),

    clear: () => apiRequest('/cart', { method: 'DELETE', auth: true }),
}

// ==================== ORDERS API ====================

export const ordersAPI = {
    getAll: () => apiRequest('/orders', { auth: true }),

    getById: (orderId) => apiRequest(`/orders/${orderId}`, { auth: true }),

    checkout: () => apiRequest('/orders/checkout', { method: 'POST', auth: true }),

    cancel: (orderId) => apiRequest(`/orders/${orderId}/cancel`, { method: 'POST', auth: true }),
}

// ==================== PROFILE API ====================

export const profileAPI = {
    get: () => apiRequest('/profile', { auth: true }),

    update: (userData) => apiRequest('/profile', {
        method: 'PUT',
        body: userData,
        auth: true
    }),
}

// ==================== CONTACT API ====================

export const contactAPI = {
    submit: (contactData) => apiRequest('/contact', {
        method: 'POST',
        body: contactData
    }),
}

// ==================== ADMIN API ====================

export const adminAPI = {
    getUsers: () => apiRequest('/admin/users', { auth: true }),

    updateOrderStatus: (orderId, status) => apiRequest(`/orders/${orderId}/status`, {
        method: 'PUT',
        body: { status },
        auth: true
    }),

    getAllOrders: () => apiRequest('/orders/admin/all', { auth: true }),
}

// ==================== WISHLIST (localStorage) ====================

export const wishlistAPI = {
    get: () => {
        const stored = localStorage.getItem('wishlist')
        return stored ? JSON.parse(stored) : []
    },

    add: (product) => {
        const wishlist = wishlistAPI.get()
        if (!wishlist.find(item => item.productId === product.productId)) {
            wishlist.push(product)
            localStorage.setItem('wishlist', JSON.stringify(wishlist))
        }
        return wishlist
    },

    remove: (productId) => {
        const wishlist = wishlistAPI.get().filter(item => item.productId !== productId)
        localStorage.setItem('wishlist', JSON.stringify(wishlist))
        return wishlist
    },

    isInWishlist: (productId) => {
        return wishlistAPI.get().some(item => item.productId === productId)
    },
}

// ==================== ADDRESSES (localStorage) ====================

export const addressAPI = {
    getAll: () => {
        const stored = localStorage.getItem('addresses')
        return stored ? JSON.parse(stored) : []
    },

    save: (address) => {
        const addresses = addressAPI.getAll()
        if (address.id) {
            const index = addresses.findIndex(a => a.id === address.id)
            if (index >= 0) addresses[index] = address
        } else {
            address.id = Date.now().toString()
            addresses.push(address)
        }
        localStorage.setItem('addresses', JSON.stringify(addresses))
        return addresses
    },

    remove: (id) => {
        const addresses = addressAPI.getAll().filter(a => a.id !== id)
        localStorage.setItem('addresses', JSON.stringify(addresses))
        return addresses
    },

    getDefault: () => {
        return addressAPI.getAll().find(a => a.isDefault) || null
    },
}

export default {
    auth: authAPI,
    products: productsAPI,
    categories: categoriesAPI,
    cart: cartAPI,
    orders: ordersAPI,
    profile: profileAPI,
    contact: contactAPI,
    admin: adminAPI,
    wishlist: wishlistAPI,
    address: addressAPI,
}
