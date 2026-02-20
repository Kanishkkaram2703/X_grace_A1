import PropTypes from 'prop-types'

/**
 * QuantitySelector component for product quantity
 * Increment/decrement buttons with number display
 */
export default function QuantitySelector({
    value = 1,
    onChange,
    min = 1,
    max = 99,
    disabled = false
}) {
    const handleDecrement = () => {
        if (value > min && !disabled) {
            onChange(value - 1)
        }
    }

    const handleIncrement = () => {
        if (value < max && !disabled) {
            onChange(value + 1)
        }
    }

    const containerStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-base)',
        overflow: 'hidden',
        opacity: disabled ? 0.5 : 1,
    }

    const buttonStyle = (isDisabled) => ({
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-white)',
        border: 'none',
        cursor: isDisabled || disabled ? 'not-allowed' : 'pointer',
        color: isDisabled || disabled ? 'var(--color-text-light)' : 'var(--color-text-dark)',
        fontSize: 'var(--font-size-lg)',
        fontWeight: 'var(--font-weight-medium)',
        transition: 'background-color var(--transition-fast)',
    })

    const valueStyle = {
        minWidth: '40px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--font-size-base)',
        fontWeight: 'var(--font-weight-medium)',
        fontFamily: 'var(--font-family)',
        color: 'var(--color-text-dark)',
        borderLeft: '1px solid var(--color-border)',
        borderRight: '1px solid var(--color-border)',
    }

    return (
        <div style={containerStyle}>
            <button
                type="button"
                onClick={handleDecrement}
                disabled={value <= min || disabled}
                style={buttonStyle(value <= min)}
                aria-label="Decrease quantity"
            >
                −
            </button>
            <span style={valueStyle}>{value}</span>
            <button
                type="button"
                onClick={handleIncrement}
                disabled={value >= max || disabled}
                style={buttonStyle(value >= max)}
                aria-label="Increase quantity"
            >
                +
            </button>
        </div>
    )
}

QuantitySelector.propTypes = {
    value: PropTypes.number,
    onChange: PropTypes.func.isRequired,
    min: PropTypes.number,
    max: PropTypes.number,
    disabled: PropTypes.bool,
}
