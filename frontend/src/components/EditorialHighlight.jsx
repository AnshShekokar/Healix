import React from 'react'
import { motion } from 'motion/react'

/**
 * Aceternity UI HeroHighlight-inspired editorial marker sweep
 * for serif italic accents on light sunlit paper.
 */
const EditorialHighlight = ({ children, color = 'rgba(224, 90, 71, 0.2)', className = '' }) => {
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: color, transformOrigin: 'left center' }}
        className="absolute left-[-0.1em] right-[-0.1em] bottom-[0.06em] h-[0.34em] rounded-full -z-0"
      />
      <span className="relative z-10">{children}</span>
    </span>
  )
}

export default EditorialHighlight
