"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { db } from "@/lib/db"
import { Coffee, Package, TrendingUp, Users, Plus, Settings } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalItems: 0,
    activePromotions: 0,
    categories: 0,
    availableItems: 0,
  })
  const [recentItems, setRecentItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login")
      return
    }

    loadDashboardData()
  }, [isAuthenticated, router])

  const loadDashboardData = async () => {
    try {
      const [menuItems, promotions] = await Promise.all([db.getMenuItems(), db.getPromotions()])

      const activePromotions = promotions.filter((p) => p.active)

      setStats({
        totalItems: menuItems.length,
        activePromotions: activePromotions.length,
        categories: new Set(menuItems.map((item) => item.category)).size,
        availableItems: menuItems.filter((item) => item.available).length,
      })

      setRecentItems(menuItems.slice(0, 5))
    } catch (error) {
      console.error("Failed to load dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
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

  const statsData = [
    {
      title: "Total Menu Items",
      value: stats.totalItems,
      icon: Coffee,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "Active Promotions",
      value: stats.activePromotions,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Categories",
      value: stats.categories,
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Available Items",
      value: stats.availableItems,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900 mb-2">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-amber-700">Manage your café's menu and promotions from here.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat) => (
            <Card
              key={stat.title}
              className="border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-amber-700 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-amber-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="border-amber-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-amber-900 flex items-center">
                <Coffee className="h-5 w-5 mr-2" />
                Menu Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-700 mb-4">Add, edit, or remove menu items from your café's offerings.</p>
              <div className="flex gap-3">
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/admin/menu">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Menu
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                >
                  <Link href="/admin/menu/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Item
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-amber-900 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Promotions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-700 mb-4">Create and manage promotional banners and special offers.</p>
              <div className="flex gap-3">
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/admin/promotions">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Promotions
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                >
                  <Link href="/admin/promotions/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Promotion
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-amber-200">
          <CardHeader>
            <CardTitle className="text-amber-900">Recent Menu Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-amber-200 rounded-lg flex items-center justify-center">
                      <Coffee className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-medium text-amber-900">{item.name}</p>
                      <p className="text-sm text-amber-600">
                        {item.category} • ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.popular && (
                      <span className="px-2 py-1 bg-amber-200 text-amber-800 text-xs rounded-full">Popular</span>
                    )}
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        item.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
              ))}
              {recentItems.length === 0 && (
                <p className="text-amber-600 text-center py-4">No menu items found. Add your first item!</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
