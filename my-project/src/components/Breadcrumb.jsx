import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

/**
 * Breadcrumb navigation component
 * Path-based navigation with clickable links
 */
export default function Breadcrumb({ items = [] }) {
    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--spacing-sm)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
    }

    const itemStyle = {
        color: 'var(--color-text-light)',
        textDecoration: 'none',
        transition: 'color var(--transition-fast)',
    }

    const separatorStyle = {
        color: 'var(--color-text-light)',
    }

    const activeStyle = {
        color: 'var(--color-text-dark)',
        fontWeight: 'var(--font-weight-medium)',
    }

    return (
        <nav aria-label="Breadcrumb" style={containerStyle}>
            {items.map((item, index) => {
                const isLast = index === items.length - 1

                return (
                    <span key={item.path || index} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                        {isLast ? (
                            <span style={{ ...itemStyle, ...activeStyle }}>{item.label}</span>
                        ) : (
                            <Link to={item.path} style={itemStyle}>
                                {item.label}
                            </Link>
                        )}
                        {!isLast && <span style={separatorStyle}>/</span>}
                    </span>
                )
            })}
        </nav>
    )
}

Breadcrumb.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string.isRequired,
        path: PropTypes.string,
    })),
}
