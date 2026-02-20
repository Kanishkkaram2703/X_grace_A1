import PropTypes from 'prop-types'

/**
 * Modal component for dialogs and success messages
 * Supports gradient background for success modals
 */
export default function Modal({
    isOpen,
    onClose,
    children,
    variant = 'default',
    showCloseButton = true,
}) {
    if (!isOpen) return null

    const overlayStyle = {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-base)',
        zIndex: 1000,
        animation: 'fadeIn var(--transition-fast)',
    }

    const variantStyles = {
        default: {
            background: 'var(--color-white)',
        },
        success: {
            background: 'linear-gradient(135deg, #D4E4FF 0%, #C8F5E8 100%)',
        },
    }

    const modalStyle = {
        ...variantStyles[variant],
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--spacing-2xl)',
        maxWidth: '480px',
        width: '100%',
        position: 'relative',
        boxShadow: 'var(--shadow-2xl)',
        animation: 'scaleIn var(--transition-normal)',
    }

    const closeButtonStyle = {
        position: 'absolute',
        top: 'var(--spacing-base)',
        right: 'var(--spacing-base)',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: 'var(--color-text-light)',
        borderRadius: 'var(--radius-full)',
        transition: 'background-color var(--transition-fast)',
    }

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div style={overlayStyle} onClick={handleOverlayClick}>
            <div style={modalStyle}>
                {showCloseButton && (
                    <button
                        type="button"
                        onClick={onClose}
                        style={closeButtonStyle}
                        aria-label="Close modal"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
                {children}
            </div>
        </div>
    )
}

// Success Modal Content Component
export function SuccessModalContent({
    title = "Your order has been accepted",
    transactionId,
    onContinue,
}) {
    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'var(--spacing-lg) 0',
    }

    const iconContainerStyle = {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        backgroundColor: 'var(--color-success)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 'var(--spacing-lg)',
        boxShadow: '0 0 0 12px rgba(127, 217, 87, 0.2), 0 0 0 24px rgba(127, 217, 87, 0.1)',
    }

    const titleStyle = {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--color-text-dark)',
        marginBottom: 'var(--spacing-sm)',
        fontFamily: 'var(--font-family)',
    }

    const transactionStyle = {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-light)',
        marginBottom: 'var(--spacing-lg)',
        fontFamily: 'var(--font-family)',
    }

    const buttonStyle = {
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-white)',
        padding: '12px 32px',
        borderRadius: 'var(--radius-full)',
        border: 'none',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-semibold)',
        fontFamily: 'var(--font-family)',
        cursor: 'pointer',
        transition: 'background-color var(--transition-fast)',
    }

    return (
        <div style={containerStyle}>
            <div style={iconContainerStyle}>
                <svg width="48" height="48" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h3 style={titleStyle}>{title}</h3>
            {transactionId && (
                <p style={transactionStyle}>Transaction ID: {transactionId}</p>
            )}
            <button
                type="button"
                style={buttonStyle}
                onClick={onContinue}
            >
                Continue Shopping
            </button>
        </div>
    )
}

Modal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['default', 'success']),
    showCloseButton: PropTypes.bool,
}

SuccessModalContent.propTypes = {
    title: PropTypes.string,
    transactionId: PropTypes.string,
    onContinue: PropTypes.func.isRequired,
}
