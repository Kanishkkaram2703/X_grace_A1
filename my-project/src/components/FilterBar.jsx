import { useState } from 'react'
import PropTypes from 'prop-types'

/**
 * FilterBar component with dropdown filters and sort
 * Matches Shopcart design for product filtering
 */
export default function FilterBar({
    filters = [],
    sortOptions = [],
    onFilterChange,
    onSortChange,
    activeFilters = {},
    sortBy = '',
}) {
    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-base) 0',
    }

    const filtersContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--spacing-sm)',
    }

    return (
        <div style={containerStyle}>
            <div style={filtersContainerStyle}>
                {filters.map((filter) => (
                    <FilterDropdown
                        key={filter.key}
                        label={filter.label}
                        options={filter.options}
                        value={activeFilters[filter.key]}
                        onChange={(value) => onFilterChange(filter.key, value)}
                    />
                ))}
                <FilterButton label="All Filters" hasIcon />
            </div>

            {sortOptions.length > 0 && (
                <FilterDropdown
                    label="Sort by"
                    options={sortOptions}
                    value={sortBy}
                    onChange={onSortChange}
                />
            )}
        </div>
    )
}

function FilterDropdown({ label, options = [], value, onChange }) {
    const [isOpen, setIsOpen] = useState(false)

    const buttonStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        padding: '8px 16px',
        backgroundColor: 'var(--color-white)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
        color: 'var(--color-text-dark)',
        cursor: 'pointer',
        transition: 'border-color var(--transition-fast)',
    }

    const dropdownStyle = {
        position: 'absolute',
        top: '100%',
        left: 0,
        marginTop: '4px',
        minWidth: '160px',
        backgroundColor: 'var(--color-white)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-base)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 100,
        overflow: 'hidden',
    }

    const optionStyle = {
        display: 'block',
        width: '100%',
        padding: '10px 16px',
        textAlign: 'left',
        backgroundColor: 'transparent',
        border: 'none',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
        color: 'var(--color-text-dark)',
        cursor: 'pointer',
        transition: 'background-color var(--transition-fast)',
    }

    return (
        <div style={{ position: 'relative' }}>
            <button
                type="button"
                style={buttonStyle}
                onClick={() => setIsOpen(!isOpen)}
            >
                {label}
                <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && options.length > 0 && (
                <div style={dropdownStyle}>
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            style={{
                                ...optionStyle,
                                backgroundColor: value === option.value ? 'var(--color-gray-light)' : 'transparent',
                            }}
                            onClick={() => {
                                onChange(option.value)
                                setIsOpen(false)
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

function FilterButton({ label, hasIcon }) {
    const buttonStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        padding: '8px 16px',
        backgroundColor: 'var(--color-white)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
        color: 'var(--color-text-dark)',
        cursor: 'pointer',
    }

    return (
        <button type="button" style={buttonStyle}>
            {label}
            {hasIcon && (
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
            )}
        </button>
    )
}

FilterBar.propTypes = {
    filters: PropTypes.arrayOf(PropTypes.shape({
        key: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        options: PropTypes.arrayOf(PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })),
    })),
    sortOptions: PropTypes.arrayOf(PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
    })),
    onFilterChange: PropTypes.func,
    onSortChange: PropTypes.func,
    activeFilters: PropTypes.object,
    sortBy: PropTypes.string,
}

FilterDropdown.propTypes = {
    label: PropTypes.string.isRequired,
    options: PropTypes.array,
    value: PropTypes.string,
    onChange: PropTypes.func,
}

FilterButton.propTypes = {
    label: PropTypes.string.isRequired,
    hasIcon: PropTypes.bool,
}
