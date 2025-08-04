"use client"

import { persistentDB, type MenuItem as IndexedDBMenuItem, type Promotion as IndexedDBPromotion } from "./indexed-db"

// Simple in-memory database simulation
export interface MenuItem {
  id: number
  name: string
  category: string
  price: number
  description: string
  image: string
  popular: boolean
  available: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Promotion {
  id: number
  title: string
  subtitle: string
  image: string
  cta: string
  badge: string
  startDate: Date
  endDate: Date
  active: boolean
}

// Initial menu data
const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Signature Espresso",
    category: "Coffee",
    price: 3.5,
    description: "Rich, bold espresso with notes of chocolate and caramel",
    image: "/placeholder.svg?height=200&width=300&text=Signature+Espresso",
    popular: true,
    available: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    name: "Vanilla Latte",
    category: "Coffee",
    price: 4.75,
    description: "Smooth espresso with steamed milk and vanilla syrup",
    image: "/placeholder.svg?height=200&width=300&text=Vanilla+Latte",
    popular: false,
    available: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    name: "Cappuccino",
    category: "Coffee",
    price: 4.25,
    description: "Classic Italian coffee with equal parts espresso, steamed milk, and foam",
    image: "/placeholder.svg?height=200&width=300&text=Cappuccino",
    popular: true,
    available: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 4,
    name: "Earl Grey Tea",
    category: "Tea",
    price: 3.25,
    description: "Traditional black tea with bergamot oil and cornflower petals",
    image: "/placeholder.svg?height=200&width=300&text=Earl+Grey+Tea",
    popular: false,
    available: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 5,
    name: "Butter Croissant",
    category: "Pastries",
    price: 2.95,
    description: "Flaky, buttery French pastry baked fresh daily",
    image: "/placeholder.svg?height=200&width=300&text=Butter+Croissant",
    popular: true,
    available: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const promotions: Promotion[] = [
  {
    id: 1,
    title: "Morning Special",
    subtitle: "Coffee + Croissant combo for just $8.99",
    image: "/placeholder.svg?height=600&width=1200&text=Morning+Special",
    cta: "Order Now",
    badge: "Limited Time",
    startDate: new Date(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    active: true,
  },
  {
    id: 2,
    title: "Fresh Pastries Daily",
    subtitle: "Baked fresh every morning with premium ingredients",
    image: "/placeholder.svg?height=600&width=1200&text=Fresh+Pastries",
    cta: "View Pastries",
    badge: "Daily Fresh",
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    active: true,
  },
]

// Database operations
export const db = {
  // Menu operations
  getMenuItems: (): Promise<MenuItem[]> => persistentDB.getMenuItems(),

  getMenuItem: (id: number): Promise<MenuItem | undefined> => persistentDB.getMenuItem(id),

  addMenuItem: (item: Omit<MenuItem, "id" | "createdAt" | "updatedAt">): Promise<MenuItem> =>
    persistentDB.addMenuItem(item),

  updateMenuItem: (id: number, updates: Partial<MenuItem>): Promise<MenuItem | null> =>
    persistentDB.updateMenuItem(id, updates),

  deleteMenuItem: (id: number): Promise<boolean> => persistentDB.deleteMenuItem(id),

  // Promotion operations
  getPromotions: (): Promise<Promotion[]> => persistentDB.getPromotions(),

  getPromotion: (id: number): Promise<Promotion | undefined> => persistentDB.getPromotion(id),

  addPromotion: (promo: Omit<Promotion, "id">): Promise<Promotion> => persistentDB.addPromotion(promo),

  updatePromotion: (id: number, updates: Partial<Promotion>): Promise<Promotion | null> =>
    persistentDB.updatePromotion(id, updates),

  deletePromotion: (id: number): Promise<boolean> => persistentDB.deletePromotion(id),

  // Storage management
  getStorageInfo: () => persistentDB.getStorageInfo(),
  clearAllData: () => persistentDB.clearAllData(),
}

// Re-export types
export type { IndexedDBMenuItem as MenuItem, IndexedDBPromotion as Promotion }
