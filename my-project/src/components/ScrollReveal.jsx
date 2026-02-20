import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

export default function ScrollReveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  threshold = 0.18,
  ...rest
}) {
  const nodeRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const Component = as

  return (
    <Component
      ref={nodeRef}
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Component>
  )
}

ScrollReveal.propTypes = {
  as: PropTypes.oneOfType([PropTypes.string, PropTypes.elementType]),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  threshold: PropTypes.number,
}
