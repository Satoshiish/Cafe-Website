"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth"
import { db, type MenuItem } from "@/lib/db"
import { useToast } from "@/hooks/use-toast"
import { Search, Plus, Edit, Trash2, Eye, EyeOff, Database } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [storageInfo, setStorageInfo] = useState({ used: 0, available: 0, percentage: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login")
      return
    }
    loadData()
  }, [isAuthenticated, router])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [items, storage] = await Promise.all([db.getMenuItems(), db.getStorageInfo()])
      setMenuItems(items)
      setStorageInfo(storage)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load menu items",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const categories = ["All", ...new Set(menuItems.map((item) => item.category))]

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleAvailability = async (id: number) => {
    const item = menuItems.find((item) => item.id === id)
    if (!item) return

    try {
      const updatedItem = await db.updateMenuItem(id, { available: !item.available })
      if (updatedItem) {
        await loadData()
        toast({
          title: "Item Updated",
          description: `${item.name} is now ${updatedItem.available ? "available" : "unavailable"}`,
          variant: "success",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update item",
        variant: "destructive",
      })
    }
  }

  const deleteItem = async (id: number) => {
    const item = menuItems.find((item) => item.id === id)
    if (!item) return

    try {
      const success = await db.deleteMenuItem(id)
      if (success) {
        await loadData()
        toast({
          title: "Item Deleted",
          description: `${item.name} has been removed from the menu`,
          variant: "success",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete item",
        variant: "destructive",
      })
    }
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  if (!isAuthenticated) {
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900">Menu Management</h1>
            <p className="text-amber-700 mt-2">Manage your café's menu items</p>
          </div>
          <Button asChild className="bg-amber-600 hover:bg-amber-700">
            <Link href="/admin/menu/new">
              <Plus className="h-4 w-4 mr-2" />
              Add New Item
            </Link>
          </Button>
        </div>

        {/* Storage Info */}
        <Card className="mb-6 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-amber-600" />
                  <span className="text-sm font-medium text-amber-900">Database Storage</span>
                </div>
                <div className="text-sm text-amber-700">
                  {formatBytes(storageInfo.used)} used
                  {storageInfo.available > 0 && ` of ${formatBytes(storageInfo.available)}`}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-amber-200 rounded-full h-2">
                  <div
                    className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(storageInfo.percentage, 100)}%` }}
                  ></div>
                </div>
                <span className="text-sm text-amber-700">{storageInfo.percentage.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <Card className="mb-8 border-amber-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
                <Input
                  placeholder="Search menu items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-amber-200 focus:border-amber-400"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-amber-600 hover:bg-amber-700"
                        : "border-amber-300 text-amber-700 hover:bg-amber-50"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.popular && <Badge className="bg-amber-600 hover:bg-amber-700">Popular</Badge>}
                  <Badge variant="secondary" className="bg-white/90 text-amber-900">
                    {item.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge
                    variant={item.available ? "default" : "destructive"}
                    className={item.available ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {item.available ? "Available" : "Unavailable"}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-playfair text-lg font-bold text-amber-900">{item.name}</h3>
                  <span className="text-lg font-bold text-amber-600">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-amber-700 text-sm mb-4 line-clamp-2">{item.description}</p>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleAvailability(item.id)}
                    className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    {item.available ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
                    {item.available ? "Hide" : "Show"}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                  >
                    <Link href={`/admin/menu/${item.id}/edit`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Menu Item</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{item.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteItem(item.id)} className="bg-red-600 hover:bg-red-700">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <Card className="border-amber-200">
            <CardContent className="p-12 text-center">
              <p className="text-amber-600 text-lg">No menu items found matching your criteria.</p>
              <Button asChild className="mt-4 bg-amber-600 hover:bg-amber-700">
                <Link href="/admin/menu/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Item
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
