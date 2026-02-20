/**
 * Shared fallback image placeholder — inline SVG data URI.
 * Works offline, no external dependencies, never returns 404.
 */
export const FALLBACK_IMAGE = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" fill="none">
    <rect width="300" height="300" fill="#F3F4F6"/>
    <rect x="90" y="70" width="120" height="140" rx="16" stroke="#D1D5DB" stroke-width="3" fill="none"/>
    <path d="M105 85 Q150 45 195 85" stroke="#D1D5DB" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="135" r="20" stroke="#D1D5DB" stroke-width="2.5" fill="none"/>
    <circle cx="170" cy="135" r="20" stroke="#D1D5DB" stroke-width="2.5" fill="none"/>
    <text x="150" y="260" text-anchor="middle" fill="#9CA3AF" font-size="16" font-family="system-ui, sans-serif">No Image</text>
  </svg>`
)}`

/**
 * onError handler for <img> tags — sets src to the fallback SVG.
 * Prevents infinite error loops by checking if already set to fallback.
 */
export const handleImageError = (e) => {
    if (e.target.src !== FALLBACK_IMAGE) {
        e.target.src = FALLBACK_IMAGE
    }
}
