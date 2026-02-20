import PropTypes from 'prop-types'

/**
 * Checkbox component with teal styling
 */
export default function Checkbox({
    label,
    name,
    checked,
    onChange,
    disabled = false,
    className = '',
    ...props
}) {
    return (
        <label
            className={`
        inline-flex items-center cursor-pointer
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
        >
            <div className="relative">
                <input
                    type="checkbox"
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    disabled={disabled}
                    className="sr-only peer"
                    {...props}
                />
                <div
                    className={`
            w-5 h-5
            border rounded
            transition-all duration-200
            peer-focus:ring-2 peer-focus:ring-[#007C89] peer-focus:ring-opacity-20
            ${checked
                            ? 'bg-[#007C89] border-[#007C89]'
                            : 'bg-white border-[#C3C3C3]'
                        }
          `}
                >
                    {checked && (
                        <svg
                            className="w-5 h-5 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="3"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    )}
                </div>
            </div>
            {label && (
                <span
                    className="ml-2 text-sm"
                    style={{
                        color: 'var(--color-text-dark)',
                        fontFamily: 'var(--font-family)'
                    }}
                >
                    {label}
                </span>
            )}
        </label>
    )
}

Checkbox.propTypes = {
    label: PropTypes.string,
    name: PropTypes.string.isRequired,
    checked: PropTypes.bool,
    onChange: PropTypes.func,
    disabled: PropTypes.bool,
    className: PropTypes.string,
}
