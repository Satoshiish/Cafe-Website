"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { db } from "@/lib/db"

export function FeaturedDeals() {
  const [deals, setDeals] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadDeals = async () => {
      try {
        const promotions = await db.getPromotions()
        const activePromotions = promotions.filter((p) => p.active).slice(0, 3)

        const dealsData = activePromotions.map((promo) => ({
          id: promo.id,
          title: promo.title,
          description: promo.subtitle,
          price: "Special Offer",
          image: promo.image,
          badge: promo.badge,
        }))

        // If no promotions, show default deals
        if (dealsData.length === 0) {
          setDeals([
            {
              id: 1,
              title: "Morning Special",
              description: "Coffee + Croissant combo",
              price: "$8.99",
              originalPrice: "$12.99",
              image: "/placeholder.svg?height=300&width=400&text=Morning+Special",
              badge: "Limited Time",
            },
            {
              id: 2,
              title: "Happy Hour",
              description: "20% off all beverages 3-5 PM",
              price: "20% OFF",
              image: "/placeholder.svg?height=300&width=400&text=Happy+Hour",
              badge: "Daily Deal",
            },
            {
              id: 3,
              title: "Weekend Brunch",
              description: "Specialty sandwiches + drink",
              price: "$15.99",
              originalPrice: "$19.99",
              image: "/placeholder.svg?height=300&width=400&text=Weekend+Brunch",
              badge: "Weekends Only",
            },
          ])
        } else {
          setDeals(dealsData)
        }
      } catch (error) {
        console.error("Failed to load deals:", error)
        // Fallback to default deals
        setDeals([
          {
            id: 1,
            title: "Morning Special",
            description: "Coffee + Croissant combo",
            price: "$8.99",
            originalPrice: "$12.99",
            image: "/placeholder.svg?height=300&width=400&text=Morning+Special",
            badge: "Limited Time",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    loadDeals()
  }, [])

  if (isLoading) {
    return (
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Today's Special Offers</h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Don't miss out on these amazing deals, crafted just for you
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden border-amber-200 animate-pulse">
              <div className="w-full h-48 bg-amber-200"></div>
              <CardContent className="p-6">
                <div className="h-6 bg-amber-200 rounded mb-2"></div>
                <div className="h-4 bg-amber-100 rounded mb-4"></div>
                <div className="h-8 bg-amber-200 rounded w-20"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Today's Special Offers</h2>
        <p className="text-lg text-amber-700 max-w-2xl mx-auto">
          Don't miss out on these amazing deals, crafted just for you
        </p>
      </div>

      <div
        className={`grid gap-8 ${
          deals.length === 1
            ? "md:grid-cols-1 justify-items-center max-w-md mx-auto"
            : deals.length === 2
              ? "md:grid-cols-2 justify-items-center max-w-2xl mx-auto"
              : "md:grid-cols-3"
        }`}
      >
        {deals.map((deal) => (
          <Card key={deal.id} className="overflow-hidden hover:shadow-lg transition-shadow border-amber-200">
            <div className="relative">
              <Image
                src={deal.image || "/placeholder.svg"}
                alt={deal.title}
                width={400}
                height={300}
                className="w-full h-48 object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-amber-600 hover:bg-amber-700">{deal.badge}</Badge>
            </div>
            <CardContent className="p-6">
              <h3 className="font-playfair text-xl font-bold text-amber-900 mb-2">{deal.title}</h3>
              <p className="text-amber-700 mb-4">{deal.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-amber-600">{deal.price}</span>
                  {deal.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">{deal.originalPrice}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
