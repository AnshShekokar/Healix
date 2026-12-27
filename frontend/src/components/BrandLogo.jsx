import React from 'react'

/**
 * Custom Healix botanical-cross brand mark:
 * Warm Terracotta pulse dot nested inside a sculpted Deep Pine / Cream cross leaf.
 */
const BrandLogo = ({ theme = 'light', className = '' }) => {
  const isDark = theme === 'dark'
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="11"
          fill={isDark ? '#FBF8F3' : '#0F4C45'}
        />
        <path
          d="M18 8.5C19.6 8.5 20.9 9.8 20.9 11.4V15.1H24.6C26.2 15.1 27.5 16.4 27.5 18C27.5 19.6 26.2 20.9 24.6 20.9H20.9V24.6C20.9 26.2 19.6 27.5 18 27.5C16.4 27.5 15.1 26.2 15.1 24.6V20.9H11.4C9.8 20.9 8.5 19.6 8.5 18C8.5 16.4 9.8 15.1 11.4 15.1H15.1V11.4C15.1 9.8 16.4 8.5 18 8.5Z"
          fill={isDark ? '#0F4C45' : '#FBF8F3'}
        />
        <circle cx="18" cy="18" r="3" fill="#E05A47" />
      </svg>
      <span className="inline-flex items-baseline leading-none">
        <span
          className={`font-editorial text-[1.55rem] font-semibold tracking-[-0.03em] ${
            isDark ? 'text-[#FBF8F3]' : 'text-[#0F4C45]'
          }`}
        >
          Heal
        </span>
        <span
          className={`font-editorial italic text-[1.55rem] font-medium tracking-[-0.03em] ${
            isDark ? 'text-[#F29C8F]' : 'text-[#E05A47]'
          }`}
        >
          ix
        </span>
      </span>
    </span>
  )
}

export default BrandLogo
