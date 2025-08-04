"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Coffee, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const publicNavItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
]

const adminNavItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/menu", label: "Menu Management" },
  { href: "/admin/promotions", label: "Promotions" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { isAuthenticated, user, logout } = useAuth()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const navItems = isAuthenticated ? [...publicNavItems, ...adminNavItems] : publicNavItems

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const handleNavClick = () => {
    setIsOpen(false)
    // Small delay to ensure menu closes before scrolling
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  if (!mounted) {
    return (
      <nav className="bg-white/95 backdrop-blur-sm border-b border-amber-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-600" />
              <span className="font-playfair text-2xl font-bold text-amber-900">Cozy Corner Café</span>
            </Link>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav
      className={`bg-white/95 backdrop-blur-sm border-b border-amber-200 sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg bg-white/98" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group" onClick={handleNavClick}>
            <Coffee className="h-8 w-8 text-amber-600 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-playfair text-2xl font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
              Cozy Corner Café
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-amber-50 group ${
                  isActive(item.href) ? "text-amber-600 bg-amber-50 shadow-sm" : "text-amber-900 hover:text-amber-600"
                }`}
              >
                {item.label}
                {/* Active indicator */}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-amber-600 rounded-full"></span>
                )}
                {/* Hover indicator */}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-amber-600 rounded-full transition-all duration-200 group-hover:w-8"></span>
              </Link>
            ))}

            {isAuthenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="ml-4 text-amber-900 hover:text-amber-600">
                    <User className="h-4 w-4 mr-2" />
                    {user?.username}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem className="text-amber-700">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-900 hover:bg-amber-50"
            >
              {isOpen ? (
                <X className="h-6 w-6 rotate-90 transition-transform duration-200" />
              ) : (
                <Menu className="h-6 w-6 transition-transform duration-200" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-amber-200">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                  isActive(item.href)
                    ? "text-amber-600 bg-amber-50 border-l-4 border-amber-600"
                    : "text-amber-900 hover:text-amber-600 hover:bg-amber-50"
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}

            {isAuthenticated && (
              <>
                <div className="border-t border-amber-200 my-2"></div>
                <button
                  onClick={() => {
                    logout()
                    handleNavClick()
                  }}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-2 inline" />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
