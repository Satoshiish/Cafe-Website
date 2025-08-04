"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth"
import { db } from "@/lib/db"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save, Upload } from "lucide-react"
import Link from "next/link"

const categories = ["Coffee", "Tea", "Pastries", "Sandwiches", "Salads", "Desserts", "Other"]

export default function NewMenuItem() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
    popular: false,
    available: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login")
    }
  }, [isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const price = Number.parseFloat(formData.price)
      if (isNaN(price) || price <= 0) {
        toast({
          title: "Invalid Price",
          description: "Please enter a valid price greater than 0",
          variant: "destructive",
        })
        return
      }

      const newItem = await db.addMenuItem({
        name: formData.name,
        category: formData.category,
        price: price,
        description: formData.description,
        image: formData.image || `/placeholder.svg?height=200&width=300&text=${encodeURIComponent(formData.name)}`,
        popular: formData.popular,
        available: formData.available,
      })

      toast({
        title: "Item Added Successfully",
        description: `${newItem.name} has been added to the menu and saved to your local database`,
        variant: "success",
      })

      router.push("/admin/menu")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add menu item. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4 text-amber-700 hover:text-amber-900 hover:bg-amber-100">
            <Link href="/admin/menu">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Menu
            </Link>
          </Button>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900">Add New Menu Item</h1>
          <p className="text-amber-700 mt-2">Create a new item for your café menu (saved locally & encrypted)</p>
        </div>

        <Card className="border-amber-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-amber-900">Item Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-amber-900 font-medium">
                    Item Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Signature Espresso"
                    className="border-amber-200 focus:border-amber-400"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-amber-900 font-medium">
                    Category *
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger className="border-amber-200 focus:border-amber-400">
                      <SelectValue placeholder="Select a category" />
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-amber-900 font-medium">
                  Price ($) *
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0.00"
                  className="border-amber-200 focus:border-amber-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-amber-900 font-medium">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your menu item..."
                  className="border-amber-200 focus:border-amber-400 min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-amber-900 font-medium">
                  Image URL
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/image.jpg (optional)"
                    className="border-amber-200 focus:border-amber-400"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-amber-600">Leave empty to use a placeholder image</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 border border-amber-200 rounded-lg">
                  <div>
                    <Label htmlFor="popular" className="text-amber-900 font-medium">
                      Popular Item
                    </Label>
                    <p className="text-sm text-amber-600">Mark as a popular menu item</p>
                  </div>
                  <Switch
                    id="popular"
                    checked={formData.popular}
                    onCheckedChange={(checked) => setFormData({ ...formData, popular: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border border-amber-200 rounded-lg">
                  <div>
                    <Label htmlFor="available" className="text-amber-900 font-medium">
                      Available
                    </Label>
                    <p className="text-sm text-amber-600">Item is available for order</p>
                  </div>
                  <Switch
                    id="available"
                    checked={formData.available}
                    onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <Button type="submit" disabled={isLoading} className="flex-1 bg-amber-600 hover:bg-amber-700">
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving to Database...
                    </div>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Add Menu Item
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                >
                  <Link href="/admin/menu">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
