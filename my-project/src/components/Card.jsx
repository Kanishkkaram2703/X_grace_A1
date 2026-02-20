import PropTypes from 'prop-types'

/**
 * Card component with white background and subtle shadow
 * Max-width 480px, 48px padding
 */
export default function Card({
    children,
    className = '',
    maxWidth = '480px',
    padding = 'lg',
    ...props
}) {
    const paddingStyles = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-12',
    }

    return (
        <div
            className={`
        bg-white
        rounded-lg
        shadow-md
        ${paddingStyles[padding]}
        ${className}
      `}
            style={{
                maxWidth: maxWidth,
                width: '100%',
                boxShadow: 'var(--shadow-md)',
                borderRadius: 'var(--radius-md)',
            }}
            {...props}
        >
            {children}
        </div>
    )
}

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    maxWidth: PropTypes.string,
    padding: PropTypes.oneOf(['sm', 'md', 'lg']),
}
