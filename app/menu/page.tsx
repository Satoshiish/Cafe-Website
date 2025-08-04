"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { db, type MenuItem } from "@/lib/db"

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadMenuItems = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const items = await db.getMenuItems()
        const availableItems = items.filter((item) => item.available)
        setMenuItems(availableItems)
      } catch (err) {
        console.error("Failed to load menu items:", err)
        setError("Failed to load menu items. Please try again.")
        // Fallback to empty array
        setMenuItems([])
      } finally {
        setIsLoading(false)
      }
    }

    loadMenuItems()
  }, [])

  const categories = ["All", ...new Set(menuItems.map((item) => item.category))]

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Menu</h1>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Discover our carefully crafted selection of premium beverages and fresh food, made with the finest
              ingredients
            </p>
          </div>

          {/* Loading Skeleton */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden border-amber-200 animate-pulse">
                <div className="w-full h-48 bg-amber-200"></div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div className="h-6 bg-amber-200 rounded w-3/4"></div>
                    <div className="h-6 bg-amber-200 rounded w-16"></div>
                  </div>
                  <div className="h-4 bg-amber-100 rounded mb-2"></div>
                  <div className="h-4 bg-amber-100 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Menu</h1>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Discover our carefully crafted selection of premium beverages and fresh food
            </p>
          </div>

          <Card className="border-amber-200 max-w-md mx-auto">
            <CardContent className="p-8 text-center">
              <div className="text-red-600 mb-4">
                <svg className="h-12 w-12 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Unable to Load Menu</h3>
              <p className="text-amber-700 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in-0 slide-in-from-top-4 duration-700">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Menu</h1>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Discover our carefully crafted selection of premium beverages and fresh food, made with the finest
            ingredients
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 animate-in fade-in-0 slide-in-from-top-6 duration-700">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
            <Input
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-amber-200 focus:border-amber-400 transition-all duration-200"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48 border-amber-200 transition-all duration-200">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Menu Items Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 border-amber-200 hover:-translate-y-2 animate-in fade-in-0 slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative group">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {item.popular && (
                  <Badge className="absolute top-4 left-4 bg-amber-600 hover:bg-amber-700 animate-pulse">Popular</Badge>
                )}
                <Badge variant="secondary" className="absolute top-4 right-4 bg-white/90 text-amber-900">
                  {item.category}
                </Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-playfair text-xl font-bold text-amber-900">{item.name}</h3>
                  <span className="text-xl font-bold text-amber-600">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-amber-700 text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && !isLoading && (
          <div className="text-center py-12 animate-in fade-in-0 duration-500">
            <div className="max-w-md mx-auto">
              <div className="text-amber-600 mb-4">
                <svg className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-amber-900 mb-2">No Items Found</h3>
              <p className="text-amber-700 mb-4">
                {searchTerm || selectedCategory !== "All"
                  ? "No items match your search criteria. Try adjusting your filters."
                  : "No menu items are currently available. Please check back later."}
              </p>
              {(searchTerm || selectedCategory !== "All") && (
                <button
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("All")
                  }}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
