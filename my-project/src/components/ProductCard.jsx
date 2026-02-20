import { useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import StarRating from './StarRating'
import Button from './Button'
import { FALLBACK_IMAGE, handleImageError } from '../utils/fallbackImage'

/**
 * ProductCard component with Shopcart styling
 * Heart icon, image, name, description, rating, price, add to cart
 */
export default function ProductCard({ product, onAddToCart, onWishlistToggle }) {
    const [isWishlisted, setIsWishlisted] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    // Get primary image or first image or placeholder
    const primaryImage = product.images?.find(img => img.isPrimary)?.imageUrl
        || product.images?.[0]?.imageUrl
        || product.imageUrl
        || FALLBACK_IMAGE

    const handleWishlistClick = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsWishlisted(!isWishlisted)
        onWishlistToggle?.(product.productId || product.id, !isWishlisted)
    }

    const handleAddToCart = (e) => {
        e.preventDefault()
        e.stopPropagation()
        onAddToCart?.(product)
    }

    const cardStyle = {
        display: 'block',
        backgroundColor: 'var(--color-background-alt)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        textDecoration: 'none',
        transition: 'box-shadow var(--transition-normal), transform var(--transition-normal)',
        boxShadow: isHovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: isHovered ? 'translateY(-4px)' : 'none',
    }

    const imageContainerStyle = {
        position: 'relative',
        aspectRatio: '1',
        overflow: 'hidden',
        backgroundColor: 'var(--color-gray-light)',
        padding: 'var(--spacing-base)',
    }

    const imageStyle = {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        transition: 'transform var(--transition-slow)',
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
    }

    const wishlistButtonStyle = {
        position: 'absolute',
        top: 'var(--spacing-md)',
        right: 'var(--spacing-md)',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-white)',
        border: 'none',
        borderRadius: 'var(--radius-full)',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all var(--transition-fast)',
        zIndex: 10,
    }

    const contentStyle = {
        padding: 'var(--spacing-base)',
    }

    const titleContainerStyle = {
        marginBottom: 'var(--spacing-xs)',
    }

    const titleStyle = {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-dark)',
        fontFamily: 'var(--font-family)',
        margin: 0,
        flex: 1,
    }

    const priceStyle = {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-text-dark)',
        fontFamily: 'var(--font-family)',
    }

    const priceSupStyle = {
        fontSize: 'var(--font-size-xs)',
        verticalAlign: 'super',
    }

    const descriptionStyle = {
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-light)',
        fontFamily: 'var(--font-family)',
        marginBottom: 'var(--spacing-sm)',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        lineHeight: 1.4,
    }

    const ratingContainerStyle = {
        marginBottom: 'var(--spacing-md)',
    }

    // Format price in Indian Rupees
    const formatPrice = (price) => {
        return '₹' + price.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
    }

    const formattedPrice = formatPrice(product.price || 0)

    return (
        <Link
            to={`/product/${product.productId || product.id}`}
            style={cardStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={imageContainerStyle}>
                <button
                    type="button"
                    style={wishlistButtonStyle}
                    onClick={handleWishlistClick}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <svg
                        width="18"
                        height="18"
                        fill={isWishlisted ? 'var(--color-error)' : 'none'}
                        stroke={isWishlisted ? 'var(--color-error)' : 'var(--color-text-light)'}
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                <img
                    src={primaryImage}
                    alt={product.name}
                    style={imageStyle}
                    onError={handleImageError}
                />
            </div>

            <div style={contentStyle}>
                <div style={titleContainerStyle}>
                    <h3 style={titleStyle}>{product.name}</h3>
                    <p style={priceStyle}>
                        {formattedPrice}
                    </p>
                </div>

                {product.description && (
                    <p style={descriptionStyle}>{product.description}</p>
                )}

                <div style={ratingContainerStyle}>
                    <StarRating
                        rating={product.rating || 4.5}
                        count={product.reviewCount || 121}
                        size="sm"
                    />
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddToCart}
                    style={{ width: 'auto' }}
                >
                    Add to Cart
                </Button>
            </div>
        </Link>
    )
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        productId: PropTypes.number,
        id: PropTypes.number,
        name: PropTypes.string.isRequired,
        description: PropTypes.string,
        price: PropTypes.number.isRequired,
        stock: PropTypes.number,
        rating: PropTypes.number,
        reviewCount: PropTypes.number,
        categoryName: PropTypes.string,
        imageUrl: PropTypes.string,
        images: PropTypes.arrayOf(PropTypes.shape({
            imageId: PropTypes.number,
            imageUrl: PropTypes.string,
            isPrimary: PropTypes.bool
        }))
    }).isRequired,
    onAddToCart: PropTypes.func,
    onWishlistToggle: PropTypes.func,
}
