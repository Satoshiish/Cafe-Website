"use client"

import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ComponentProps } from "react"

interface EnhancedLinkProps extends ComponentProps<typeof Link> {
  scrollToTop?: boolean
  sectionId?: string
  offset?: number
}

export function EnhancedLink({
  scrollToTop = true,
  sectionId,
  offset = 80,
  onClick,
  children,
  ...props
}: EnhancedLinkProps) {
  const router = useRouter()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Call original onClick if provided
    if (onClick) {
      onClick(e)
    }

    // Handle section scrolling on same page
    if (sectionId && typeof window !== "undefined") {
      e.preventDefault()
      const element = document.getElementById(sectionId)
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
      return
    }

    // Handle scroll to top for page navigation
    if (scrollToTop && typeof window !== "undefined") {
      // Small delay to ensure navigation completes
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }, 100)
    }
  }

  return (
    <Link {...props} onClick={handleClick}>
      {children}
    </Link>
  )
}
