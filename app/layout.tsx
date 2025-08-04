import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/toaster"
import { ScrollToTopButton } from "@/components/scroll-to-top-button"
import { ScrollToTopOnRouteChange } from "@/components/scroll-to-top-on-route-change"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "Cozy Corner Café - Premium Coffee & Fresh Pastries",
  description: "Experience the perfect blend of artisanal coffee and homemade pastries in our cozy neighborhood café.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ScrollToTopOnRouteChange />
        <Navigation />
        {children}
        <ScrollToTopButton />
        <Toaster />
        <Footer />
      </body>
    </html>
  )
}
