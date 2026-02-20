import PropTypes from 'prop-types'

/**
 * StarRating component for displaying product ratings
 * Yellow filled stars with optional count
 */
export default function StarRating({ rating = 0, count = null, size = 'md', showCount = true }) {
    const maxStars = 5
    const filledStars = Math.round(rating)

    const sizeStyles = {
        sm: { starSize: 12, fontSize: '11px', gap: '2px' },
        md: { starSize: 14, fontSize: '12px', gap: '3px' },
        lg: { starSize: 18, fontSize: '14px', gap: '4px' },
    }

    const { starSize, fontSize, gap } = sizeStyles[size]

    const containerStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
    }

    const starsStyle = {
        display: 'flex',
        alignItems: 'center',
        gap,
    }

    const countStyle = {
        fontSize,
        color: 'var(--color-text-light)',
        fontFamily: 'var(--font-family)',
    }

    return (
        <div style={containerStyle}>
            <div style={starsStyle}>
                {[...Array(maxStars)].map((_, index) => (
                    <svg
                        key={index}
                        width={starSize}
                        height={starSize}
                        viewBox="0 0 20 20"
                        fill={index < filledStars ? 'var(--color-star)' : 'var(--color-gray)'}
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
            {showCount && count !== null && (
                <span style={countStyle}>({count})</span>
            )}
        </div>
    )
}

StarRating.propTypes = {
    rating: PropTypes.number,
    count: PropTypes.number,
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    showCount: PropTypes.bool,
}
