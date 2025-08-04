"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { db } from "@/lib/db"

// Define static descriptions for categories
const categoryDescriptions: { [key: string]: string } = {
  Coffee: "Hand-crafted brews for every taste for everyone.",
  Tea: "A soothing selection of premium teas.",
  Pastries: "Freshly baked delights, perfect with your coffee.",
  Sandwiches: "Savory and satisfying, made to order.",
  Salads: "Fresh and healthy options for a light meal.",
  Desserts: "Sweet treats to complete your café experience.",
  Other: "Unique and seasonal offerings.",
}

export function QuickMenu() {
  const [menuCategories, setMenuCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const menuItems = await db.getMenuItems()
        const availableItems = menuItems.filter((item) => item.available)

        // Group items by category
        const categoryMap = new Map()
        availableItems.forEach((item) => {
          if (!categoryMap.has(item.category)) {
            categoryMap.set(item.category, [])
          }
          categoryMap.get(item.category).push(item)
        })

        // Convert to array with counts and add descriptions
        const categories = Array.from(categoryMap.entries()).map(([name, items]) => ({
          name,
          image: `/placeholder.svg?height=200&width=300&text=${encodeURIComponent(name)}`,
          itemCount: items.length,
          description: categoryDescriptions[name] || `Explore our ${name.toLowerCase()} selection.`,
        }))

        setMenuCategories(categories)
      } catch (error) {
        console.error("Failed to load menu categories:", error)
        // Fallback to default categories with descriptions
        setMenuCategories([
          {
            name: "Coffee",
            image: "/placeholder.svg?height=200&width=300&text=Coffee",
            itemCount: 0,
            description: categoryDescriptions.Coffee,
          },
          {
            name: "Tea",
            image: "/placeholder.svg?height=200&width=300&text=Tea",
            itemCount: 0,
            description: categoryDescriptions.Tea,
          },
          {
            name: "Pastries",
            image: "/placeholder.svg?height=200&width=300&text=Pastries",
            itemCount: 0,
            description: categoryDescriptions.Pastries,
          },
          {
            name: "Sandwiches",
            image: "/placeholder.svg?height=200&width=300&text=Sandwiches",
            itemCount: 0,
            description: categoryDescriptions.Sandwiches,
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    loadCategories()
  }, [])

  if (isLoading) {
    return (
      <section className="py-16 px-4 max-w-7xl mx-auto bg-white/50 rounded-3xl mx-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Our Menu Categories</h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Explore our carefully curated selection of premium beverages and fresh food
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 justify-items-center">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden border-amber-200 animate-pulse">
              <div className="w-full h-48 bg-amber-200"></div>
              <CardContent className="p-6 text-center">
                <div className="h-6 bg-amber-200 rounded mb-1"></div>
                <div className="h-4 bg-amber-100 rounded w-16 mx-auto"></div>
                <div className="h-4 bg-amber-100 rounded w-3/4 mt-2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-white/50 rounded-3xl mx-4">
      <div className="text-center mb-12">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-4">Our Menu Categories</h2>
        <p className="text-lg text-amber-700 max-w-2xl mx-auto">
          Explore our carefully curated selection of premium beverages and fresh food
        </p>
      </div>

      <div
        className={`grid gap-8 mb-8 ${
          menuCategories.length === 1
            ? "sm:grid-cols-1 justify-items-center max-w-md mx-auto"
            : menuCategories.length === 2
              ? "sm:grid-cols-2 justify-items-center max-w-2xl mx-auto"
              : menuCategories.length === 3
                ? "sm:grid-cols-2 lg:grid-cols-3 justify-items-center max-w-4xl mx-auto"
                : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {menuCategories.map((category) => (
          <Card
            key={category.name}
            className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow border-amber-200 group"
          >
            <div className="relative">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                width={400}
                height={300}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Badge variant="secondary" className="absolute top-4 right-4 bg-white/90 text-amber-900">
                {category.name}
              </Badge>
            </div>
            <CardContent className="p-6">
              {" "}
              {/* Removed text-center */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-playfair text-xl font-bold text-amber-900">{category.name}</h3>
                <span className="text-xl font-bold text-amber-600">
                  {" "}
                  {/* Adjusted font size and color */}
                  {category.itemCount} {category.itemCount === 1 ? "item" : "items"}
                </span>
              </div>
              <p className="text-amber-700 text-sm leading-relaxed line-clamp-2">{category.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8">
          <Link href="/menu">View Full Menu</Link>
        </Button>
      </div>
    </section>
  )
}
