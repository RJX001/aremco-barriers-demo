import { useState } from 'react'

export const FALLBACK_PRODUCT_IMAGE = '/images/cat-height-barriers.jpg'

export default function ProductImage({ src, alt, className }) {
  const primary = src || FALLBACK_PRODUCT_IMAGE
  const [failedPrimary, setFailedPrimary] = useState(null)
  const current = failedPrimary === primary ? FALLBACK_PRODUCT_IMAGE : primary

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => {
        if (current !== FALLBACK_PRODUCT_IMAGE) setFailedPrimary(primary)
      }}
    />
  )
}