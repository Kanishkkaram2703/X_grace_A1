import { useState } from 'react'
import PropTypes from 'prop-types'

/**
 * Input component with Shopcart styling
 * Light gray background, 8px radius, dark green focus
 */
export default function Input({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    error,
    helperText,
    required = false,
    disabled = false,
    icon,
    className = '',
    ...props
}) {
    const [showPassword, setShowPassword] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type

    const containerStyle = {
        width: '100%',
    }

    const labelStyle = {
        display: 'block',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-medium)',
        marginBottom: 'var(--spacing-sm)',
        color: 'var(--color-text-dark)',
        fontFamily: 'var(--font-family)',
    }

    const inputContainerStyle = {
        position: 'relative',
    }

    const inputStyle = {
        width: '100%',
        height: '48px',
        padding: icon ? '12px 16px 12px 44px' : '12px 16px',
        paddingRight: isPassword ? '48px' : '16px',
        backgroundColor: disabled ? 'var(--color-gray-light)' : 'var(--color-white)',
        border: `1px solid ${error ? 'var(--color-error)' : isFocused ? 'var(--color-primary)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-base)',
        fontSize: 'var(--font-size-sm)',
        fontFamily: 'var(--font-family)',
        color: 'var(--color-text-dark)',
        outline: 'none',
        transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
        cursor: disabled ? 'not-allowed' : 'text',
        boxShadow: isFocused && !error ? '0 0 0 3px rgba(44, 95, 45, 0.1)' : 'none',
    }

    const iconStyle = {
        position: 'absolute',
        left: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--color-text-light)',
        pointerEvents: 'none',
    }

    const toggleButtonStyle = {
        position: 'absolute',
        right: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px',
        color: 'var(--color-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }

    const errorStyle = {
        marginTop: 'var(--spacing-xs)',
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-error)',
        fontFamily: 'var(--font-family)',
    }

    const helperStyle = {
        marginTop: 'var(--spacing-xs)',
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-light)',
        fontFamily: 'var(--font-family)',
    }

    return (
        <div style={containerStyle} className={className}>
            {label && (
                <label htmlFor={name} style={labelStyle}>
                    {label}
                    {required && <span style={{ color: 'var(--color-error)', marginLeft: '4px' }}>*</span>}
                </label>
            )}

            <div style={inputContainerStyle}>
                {icon && (
                    <span style={iconStyle}>
                        {icon}
                    </span>
                )}

                <input
                    type={inputType}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    style={inputStyle}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={toggleButtonStyle}
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        )}
                    </button>
                )}
            </div>

            {error && <p style={errorStyle}>{error}</p>}
            {helperText && !error && <p style={helperStyle}>{helperText}</p>}
        </div>
    )
}

Input.propTypes = {
    label: PropTypes.string,
    type: PropTypes.string,
    name: PropTypes.string.isRequired,
    value: PropTypes.string,
    onChange: PropTypes.func,
    placeholder: PropTypes.string,
    error: PropTypes.string,
    helperText: PropTypes.string,
    required: PropTypes.bool,
    disabled: PropTypes.bool,
    icon: PropTypes.node,
    className: PropTypes.string,
}
