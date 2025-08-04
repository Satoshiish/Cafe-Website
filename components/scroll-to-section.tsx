"use client"

import { useEffect } from "react"

interface ScrollToSectionProps {
  targetId?: string
  offset?: number
}

export function ScrollToSection({ targetId, offset = 80 }: ScrollToSectionProps) {
  useEffect(() => {
    if (!targetId) return

    const scrollToElement = () => {
      const element = document.getElementById(targetId)
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }

    // Small delay to ensure page is loaded
    const timer = setTimeout(scrollToElement, 100)
    return () => clearTimeout(timer)
  }, [targetId, offset])

  return null
}
