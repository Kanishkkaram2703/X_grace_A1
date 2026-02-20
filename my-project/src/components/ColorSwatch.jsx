import PropTypes from 'prop-types'

/**
 * ColorSwatch component for product color selection
 * Circular swatches with selection border
 */
export default function ColorSwatch({
    colors = [],
    selectedColor,
    onColorSelect,
    size = 'md'
}) {
    const sizeStyles = {
        sm: { diameter: 28 },
        md: { diameter: 36 },
        lg: { diameter: 44 },
    }

    const { diameter } = sizeStyles[size]

    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        flexWrap: 'wrap',
    }

    const getSwatchStyle = (color, isSelected) => ({
        width: `${diameter}px`,
        height: `${diameter}px`,
        borderRadius: '50%',
        backgroundColor: color.hex,
        border: isSelected
            ? '2px solid var(--color-text-dark)'
            : '2px solid transparent',
        outline: isSelected ? 'none' : '1px solid var(--color-border)',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        position: 'relative',
    })

    return (
        <div style={containerStyle}>
            {colors.map((color) => (
                <button
                    key={color.id || color.name}
                    type="button"
                    style={getSwatchStyle(color, selectedColor === color.id || selectedColor === color.name)}
                    onClick={() => onColorSelect(color.id || color.name)}
                    title={color.name}
                    aria-label={`Select ${color.name} color`}
                />
            ))}
        </div>
    )
}

ColorSwatch.propTypes = {
    colors: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        name: PropTypes.string.isRequired,
        hex: PropTypes.string.isRequired,
    })),
    selectedColor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onColorSelect: PropTypes.func.isRequired,
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
}
