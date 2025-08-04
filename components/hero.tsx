"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { db } from "@/lib/db"
import Link from "next/link"

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [heroSlides, setHeroSlides] = useState([])

  useEffect(() => {
    const loadPromotions = async () => {
      try {
        const promotions = await db.getPromotions()
        const activePromotions = promotions.filter((p) => p.active)

        // Map promotions to hero slides, ensuring appropriate CTAs and links
        const mappedPromotions = activePromotions.map((promo) => {
          let ctaText = promo.cta || "View Details"
          let href = "/menu" // Default to menu

          if (promo.title.toLowerCase().includes("pastries") || promo.subtitle.toLowerCase().includes("pastries")) {
            ctaText = "View Pastries"
            href = "/menu"
          } else if (promo.title.toLowerCase().includes("coffee") || promo.subtitle.toLowerCase().includes("coffee")) {
            ctaText = "Explore Coffee"
            href = "/menu"
          } else if (promo.title.toLowerCase().includes("special") || promo.subtitle.toLowerCase().includes("deal")) {
            ctaText = "See Offer"
            href = "/menu"
          } else {
            // For general promotions, link to about or menu
            ctaText = "Learn More"
            href = "/about"
          }

          return {
            id: promo.id,
            title: promo.title,
            subtitle: promo.subtitle,
            image: promo.image,
            cta: ctaText,
            href: href,
          }
        })

        // Fallback to default slides if no active promotions or if there's an issue
        if (mappedPromotions.length === 0) {
          setHeroSlides([
            {
              id: 1,
              title: "More About Cozy Corner Café",
              subtitle: "Discover our story, values, and commitment to community.",
              image: "/placeholder.svg?height=600&width=1200&text=About+Us+Cafe",
              cta: "Learn More",
              href: "/about",
            },
            {
              id: 2,
              title: "Fresh Pastries Daily",
              subtitle: "Baked fresh every morning with premium ingredients",
              image: "/placeholder.svg?height=600&width=1200&text=Fresh+Pastries",
              cta: "View Pastries",
              href: "/menu",
            },
            {
              id: 3,
              title: "Discover Our Menu",
              subtitle: "Explore a wide selection of coffee, tea, and more",
              image: "/placeholder.svg?height=600&width=1200&text=Our+Menu",
              cta: "Explore Menu",
              href: "/menu",
            },
          ])
        } else {
          setHeroSlides(mappedPromotions)
        }
      } catch (error) {
        console.error("Failed to load promotions:", error)
        // Fallback to default slides if database fails
        setHeroSlides([
          {
            id: 1,
            title: "More About Cozy Corner Café",
            subtitle: "Discover our story, values, and commitment to community.",
            image: "/placeholder.svg?height=600&width=1200&text=About+Us+Cafe",
            cta: "Learn More",
            href: "/about",
          },
          {
            id: 2,
            title: "Fresh Pastries Daily",
            subtitle: "Baked fresh every morning with premium ingredients",
            image: "/placeholder.svg?height=600&width=1200&text=Fresh+Pastries",
            cta: "View Pastries",
            href: "/menu",
          },
          {
            id: 3,
            title: "Discover Our Menu",
            subtitle: "Explore a wide selection of coffee, tea, and more",
            image: "/placeholder.svg?height=600&width=1200&text=Our+Menu",
            cta: "Explore Menu",
            href: "/menu",
          },
        ])
      }
    }

    loadPromotions()
  }, [])

  useEffect(() => {
    if (heroSlides.length === 0) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  if (heroSlides.length === 0) {
    // This state should ideally not be reached if default slides are set as fallback
    return (
      <section className="relative h-[70vh] overflow-hidden bg-amber-100 flex items-center justify-center">
        <div className="text-center text-amber-900">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-4">Welcome to Cozy Corner Café</h1>
          <p className="text-xl md:text-2xl mb-8 text-amber-700">Your neighborhood coffee haven</p>
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg hover:scale-105 transition-all duration-200"
            asChild
          >
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </section>
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative h-[70vh] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl px-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
              <p className="text-xl md:text-2xl mb-8 text-amber-100">{slide.subtitle}</p>
              <Button
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg hover:scale-105 transition-all duration-200"
                asChild
              >
                <Link href={slide.href}>{slide.cta}</Link>
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
