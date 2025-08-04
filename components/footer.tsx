import Link from "next/link"
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8 text-amber-400" />
              <span className="font-playfair text-2xl font-bold">Cozy Corner Café</span>
            </div>
            <p className="text-amber-200 mb-4 max-w-md">
              Your neighborhood coffee haven, serving premium beverages and fresh pastries with a warm, welcoming
              atmosphere since 2020.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-amber-400 hover:text-amber-300 cursor-pointer" />
              <Instagram className="h-6 w-6 text-amber-400 hover:text-amber-300 cursor-pointer" />
              <Twitter className="h-6 w-6 text-amber-400 hover:text-amber-300 cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-amber-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-amber-300 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-300 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Contact Info</h3>
            <ul className="space-y-2 text-amber-200">
              <li>123 Coffee Street</li>
              <li>City, State 12345</li>
              <li>(555) 123-CAFE</li>
              <li>hello@cozycornercafe.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-amber-300">
          <p>&copy; 2024 Cozy Corner Café. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
