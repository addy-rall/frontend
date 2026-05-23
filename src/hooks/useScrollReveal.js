import { useEffect } from 'react'

/**
 * Watches for elements with .reveal, .reveal-left, .reveal-right classes
 * and adds .visible when they enter the viewport.
 */
export function useScrollReveal(threshold = 0.15) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Unobserve after reveal for performance
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [threshold])
}
