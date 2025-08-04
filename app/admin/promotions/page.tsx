"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth"
import { db, type Promotion } from "@/lib/db"
import { useToast } from "@/hooks/use-toast"
import { Plus, Edit, Trash2, Eye, EyeOff, Calendar } from "lucide-react"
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

export default function PromotionsManagement() {
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login")
      return
    }
    setPromotions(db.getPromotions())
  }, [isAuthenticated, router])

  const toggleActive = (id: number) => {
    const promotion = promotions.find((p) => p.id === id)
    if (!promotion) return

    const updatedPromotion = db.updatePromotion(id, { active: !promotion.active })
    if (updatedPromotion) {
      setPromotions(db.getPromotions())
      toast({
        title: "Promotion Updated",
        description: `${promotion.title} is now ${updatedPromotion.active ? "active" : "inactive"}`,
        variant: "success",
      })
    }
  }

  const deletePromotion = (id: number) => {
    const promotion = promotions.find((p) => p.id === id)
    if (!promotion) return

    const success = db.deletePromotion(id)
    if (success) {
      setPromotions(db.getPromotions())
      toast({
        title: "Promotion Deleted",
        description: `${promotion.title} has been removed`,
        variant: "success",
      })
    }
  }

  const isExpired = (endDate: Date) => {
    return new Date() > new Date(endDate)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-amber-900">Promotions Management</h1>
            <p className="text-amber-700 mt-2">Manage your café's promotional campaigns</p>
          </div>
          <Button asChild className="bg-amber-600 hover:bg-amber-700">
            <Link href="/admin/promotions/new">
              <Plus className="h-4 w-4 mr-2" />
              Add New Promotion
            </Link>
          </Button>
        </div>

        {/* Promotions Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {promotions.map((promotion) => (
            <Card
              key={promotion.id}
              className="overflow-hidden border-amber-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                <Image
                  src={promotion.image || "/placeholder.svg"}
                  alt={promotion.title}
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-amber-600 hover:bg-amber-700">{promotion.badge}</Badge>
                  <Badge
                    variant={promotion.active ? "default" : "secondary"}
                    className={promotion.active ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {promotion.active ? "Active" : "Inactive"}
                  </Badge>
                  {isExpired(promotion.endDate) && <Badge variant="destructive">Expired</Badge>}
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-playfair text-xl font-bold text-amber-900 mb-2">{promotion.title}</h3>
                <p className="text-amber-700 mb-4">{promotion.subtitle}</p>

                <div className="flex items-center text-sm text-amber-600 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>
                    {new Date(promotion.startDate).toLocaleDateString()} -{" "}
                    {new Date(promotion.endDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleActive(promotion.id)}
                    className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    {promotion.active ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
                    {promotion.active ? "Deactivate" : "Activate"}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                  >
                    <Link href={`/admin/promotions/${promotion.id}/edit`}>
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
                        <AlertDialogTitle>Delete Promotion</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{promotion.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => deletePromotion(promotion.id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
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

        {promotions.length === 0 && (
          <Card className="border-amber-200">
            <CardContent className="p-12 text-center">
              <p className="text-amber-600 text-lg mb-4">No promotions found.</p>
              <Button asChild className="bg-amber-600 hover:bg-amber-700">
                <Link href="/admin/promotions/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Promotion
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
