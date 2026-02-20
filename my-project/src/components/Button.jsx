import PropTypes from 'prop-types'

/**
 * Button component with Shopcart styling
 * Variants: primary (dark green), secondary (outlined), accent (orange)
 */
export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    disabled = false,
    loading = false,
    fullWidth = false,
    onClick,
    className = '',
    ...props
}) {
    const baseStyles = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-family)',
        fontWeight: 'var(--font-weight-semibold)',
        borderRadius: 'var(--radius-base)',
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all var(--transition-fast)',
        textDecoration: 'none',
    }

    const sizeStyles = {
        sm: {
            padding: '8px 16px',
            fontSize: 'var(--font-size-sm)',
            minHeight: '36px',
        },
        md: {
            padding: '12px 32px',
            fontSize: 'var(--font-size-sm)',
            minHeight: '44px',
        },
        lg: {
            padding: '16px 40px',
            fontSize: 'var(--font-size-base)',
            minHeight: '52px',
        },
    }

    const variantStyles = {
        primary: {
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-white)',
            border: 'none',
        },
        secondary: {
            backgroundColor: 'var(--color-white)',
            color: 'var(--color-primary)',
            border: '1px solid var(--color-primary)',
        },
        accent: {
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-white)',
            border: 'none',
        },
        outline: {
            backgroundColor: 'transparent',
            color: 'var(--color-text-dark)',
            border: '1px solid var(--color-border)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--color-text-dark)',
            border: 'none',
        },
    }

    const combinedStyles = {
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...(fullWidth && { width: '100%' }),
    }

    const handleMouseEnter = (e) => {
        if (disabled) return
        const hoverStyles = {
            primary: { backgroundColor: 'var(--color-primary-dark)' },
            secondary: { backgroundColor: 'var(--color-primary)', color: 'var(--color-white)' },
            accent: { backgroundColor: 'var(--color-accent-dark)' },
            outline: { backgroundColor: 'var(--color-gray-light)' },
            ghost: { backgroundColor: 'var(--color-gray-light)' },
        }
        Object.assign(e.target.style, hoverStyles[variant])
    }

    const handleMouseLeave = (e) => {
        if (disabled) return
        Object.assign(e.target.style, variantStyles[variant])
    }

    return (
        <button
            type={type}
            disabled={disabled || loading}
            onClick={onClick}
            style={combinedStyles}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={className}
            {...props}
        >
            {loading ? (
                <>
                    <svg
                        style={{
                            animation: 'spin 1s linear infinite',
                            marginRight: '8px',
                            width: '16px',
                            height: '16px',
                        }}
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            style={{ opacity: 0.25 }}
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            style={{ opacity: 0.75 }}
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    Loading...
                </>
            ) : (
                children
            )}
        </button>
    )
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'accent', 'outline', 'ghost']),
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    type: PropTypes.oneOf(['button', 'submit', 'reset']),
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
    fullWidth: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
}
