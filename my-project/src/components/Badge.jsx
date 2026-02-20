import PropTypes from 'prop-types'

/**
 * Badge component for labels, stock warnings, and categories
 */
export default function Badge({
    children,
    variant = 'default',
    size = 'md',
}) {
    const sizeStyles = {
        sm: {
            padding: '2px 8px',
            fontSize: 'var(--font-size-xs)',
        },
        md: {
            padding: '4px 12px',
            fontSize: 'var(--font-size-xs)',
        },
        lg: {
            padding: '6px 16px',
            fontSize: 'var(--font-size-sm)',
        },
    }

    const variantStyles = {
        default: {
            backgroundColor: 'var(--color-gray-light)',
            color: 'var(--color-text-medium)',
        },
        warning: {
            backgroundColor: 'rgba(255, 145, 66, 0.15)',
            color: 'var(--color-warning)',
        },
        error: {
            backgroundColor: 'rgba(232, 65, 65, 0.15)',
            color: 'var(--color-error)',
        },
        success: {
            backgroundColor: 'rgba(127, 217, 87, 0.15)',
            color: 'var(--color-success-dark)',
        },
        stock: {
            backgroundColor: 'transparent',
            color: 'var(--color-error)',
        },
    }

    const badgeStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        fontWeight: 'var(--font-weight-medium)',
        fontFamily: 'var(--font-family)',
        borderRadius: 'var(--radius-md)',
        ...sizeStyles[size],
        ...variantStyles[variant],
    }

    return (
        <span style={badgeStyle}>
            {children}
        </span>
    )
}

// Convenience component for stock warning
export function StockBadge({ count }) {
    if (count > 10) return null

    const style = {
        fontSize: 'var(--font-size-xs)',
        fontFamily: 'var(--font-family)',
    }

    return (
        <span style={style}>
            <span style={{ color: 'var(--color-text-dark)' }}>Only </span>
            <span style={{ color: 'var(--color-error)', fontWeight: 'var(--font-weight-medium)' }}>{count} Items</span>
            <span style={{ color: 'var(--color-text-dark)' }}> Left!</span>
        </span>
    )
}

Badge.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['default', 'warning', 'error', 'success', 'stock']),
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
}

StockBadge.propTypes = {
    count: PropTypes.number.isRequired,
}
