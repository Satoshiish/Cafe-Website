"use client"

import { openDB, type DBSchema, type IDBPDatabase } from "idb"

// Simple encryption/decryption using Web Crypto API
class CryptoManager {
  private static key: CryptoKey | null = null

  static async getKey(): Promise<CryptoKey> {
    if (!this.key) {
      // Generate or retrieve key from localStorage (in production, use more secure method)
      const keyData = localStorage.getItem("cafe-db-key")
      if (keyData) {
        const keyBuffer = new Uint8Array(JSON.parse(keyData))
        this.key = await crypto.subtle.importKey("raw", keyBuffer, { name: "AES-GCM" }, false, ["encrypt", "decrypt"])
      } else {
        this.key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"])
        const keyBuffer = await crypto.subtle.exportKey("raw", this.key)
        localStorage.setItem("cafe-db-key", JSON.stringify(Array.from(new Uint8Array(keyBuffer))))
      }
    }
    return this.key
  }

  static async encrypt(data: string): Promise<{ encrypted: string; iv: string }> {
    const key = await this.getKey()
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const encodedData = new TextEncoder().encode(data)

    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encodedData)

    return {
      encrypted: Array.from(new Uint8Array(encrypted)).join(","),
      iv: Array.from(iv).join(","),
    }
  }

  static async decrypt(encryptedData: string, ivString: string): Promise<string> {
    const key = await this.getKey()
    const iv = new Uint8Array(ivString.split(",").map(Number))
    const encrypted = new Uint8Array(encryptedData.split(",").map(Number))

    const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, encrypted)

    return new TextDecoder().decode(decrypted)
  }
}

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

interface CafeDB extends DBSchema {
  menuItems: {
    key: number
    value: {
      id: number
      data: string // encrypted data
      iv: string
      updatedAt: number
    }
  }
  promotions: {
    key: number
    value: {
      id: number
      data: string // encrypted data
      iv: string
      updatedAt: number
    }
  }
  metadata: {
    key: string
    value: {
      key: string
      value: any
      updatedAt: number
    }
  }
}

class IndexedDBManager {
  private db: IDBPDatabase<CafeDB> | null = null
  private readonly DB_NAME = "CafeDB"
  private readonly DB_VERSION = 1
  private readonly MAX_STORAGE_SIZE = 50 * 1024 * 1024 // 50MB limit

  async init(): Promise<void> {
    if (this.db) return

    this.db = await openDB<CafeDB>(this.DB_NAME, this.DB_VERSION, {
      upgrade(db) {
        // Create object stores
        if (!db.objectStoreNames.contains("menuItems")) {
          db.createObjectStore("menuItems", { keyPath: "id" })
        }
        if (!db.objectStoreNames.contains("promotions")) {
          db.createObjectStore("promotions", { keyPath: "id" })
        }
        if (!db.objectStoreNames.contains("metadata")) {
          db.createObjectStore("metadata", { keyPath: "key" })
        }
      },
    })

    // Initialize with default data if empty
    await this.initializeDefaultData()
  }

  private async initializeDefaultData(): Promise<void> {
    const menuCount = await this.db!.count("menuItems")
    const promoCount = await this.db!.count("promotions")

    if (menuCount === 0) {
      const defaultMenuItems: MenuItem[] = [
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

      for (const item of defaultMenuItems) {
        await this.addMenuItem(item)
      }
    }

    if (promoCount === 0) {
      const defaultPromotions: Promotion[] = [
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

      for (const promo of defaultPromotions) {
        await this.addPromotion(promo)
      }
    }
  }

  private async checkStorageLimit(): Promise<void> {
    if (!navigator.storage || !navigator.storage.estimate) return

    const estimate = await navigator.storage.estimate()
    if (estimate.usage && estimate.usage > this.MAX_STORAGE_SIZE) {
      // Clean up old data if storage limit exceeded
      await this.cleanupOldData()
    }
  }

  private async cleanupOldData(): Promise<void> {
    const tx = this.db!.transaction(["menuItems", "promotions"], "readwrite")

    // Remove items older than 30 days that are not available
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000

    const menuItems = await tx.objectStore("menuItems").getAll()
    for (const item of menuItems) {
      if (item.updatedAt < thirtyDaysAgo) {
        const decryptedData = await CryptoManager.decrypt(item.data, item.iv)
        const menuItem: MenuItem = JSON.parse(decryptedData)
        if (!menuItem.available) {
          await tx.objectStore("menuItems").delete(item.id)
        }
      }
    }

    const promotions = await tx.objectStore("promotions").getAll()
    for (const promo of promotions) {
      if (promo.updatedAt < thirtyDaysAgo) {
        const decryptedData = await CryptoManager.decrypt(promo.data, promo.iv)
        const promotion: Promotion = JSON.parse(decryptedData)
        if (!promotion.active) {
          await tx.objectStore("promotions").delete(promo.id)
        }
      }
    }

    await tx.done
  }

  // Menu Items Methods
  async getMenuItems(): Promise<MenuItem[]> {
    await this.init()
    const items = await this.db!.getAll("menuItems")
    const decryptedItems: MenuItem[] = []

    for (const item of items) {
      try {
        const decryptedData = await CryptoManager.decrypt(item.data, item.iv)
        const menuItem: MenuItem = JSON.parse(decryptedData)
        // Convert date strings back to Date objects
        menuItem.createdAt = new Date(menuItem.createdAt)
        menuItem.updatedAt = new Date(menuItem.updatedAt)
        decryptedItems.push(menuItem)
      } catch (error) {
        console.error("Failed to decrypt menu item:", error)
      }
    }

    return decryptedItems.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  }

  async getMenuItem(id: number): Promise<MenuItem | undefined> {
    await this.init()
    const item = await this.db!.get("menuItems", id)
    if (!item) return undefined

    try {
      const decryptedData = await CryptoManager.decrypt(item.data, item.iv)
      const menuItem: MenuItem = JSON.parse(decryptedData)
      menuItem.createdAt = new Date(menuItem.createdAt)
      menuItem.updatedAt = new Date(menuItem.updatedAt)
      return menuItem
    } catch (error) {
      console.error("Failed to decrypt menu item:", error)
      return undefined
    }
  }

  async addMenuItem(item: Omit<MenuItem, "id" | "createdAt" | "updatedAt"> | MenuItem): Promise<MenuItem> {
    await this.init()
    await this.checkStorageLimit()

    let newItem: MenuItem
    if ("id" in item) {
      newItem = item as MenuItem
    } else {
      const existingItems = await this.getMenuItems()
      const maxId = existingItems.length > 0 ? Math.max(...existingItems.map((i) => i.id)) : 0
      newItem = {
        ...item,
        id: maxId + 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }

    const { encrypted, iv } = await CryptoManager.encrypt(JSON.stringify(newItem))

    await this.db!.put("menuItems", {
      id: newItem.id,
      data: encrypted,
      iv,
      updatedAt: Date.now(),
    })

    return newItem
  }

  async updateMenuItem(id: number, updates: Partial<MenuItem>): Promise<MenuItem | null> {
    await this.init()
    const existingItem = await this.getMenuItem(id)
    if (!existingItem) return null

    const updatedItem: MenuItem = {
      ...existingItem,
      ...updates,
      id,
      updatedAt: new Date(),
    }

    const { encrypted, iv } = await CryptoManager.encrypt(JSON.stringify(updatedItem))

    await this.db!.put("menuItems", {
      id,
      data: encrypted,
      iv,
      updatedAt: Date.now(),
    })

    return updatedItem
  }

  async deleteMenuItem(id: number): Promise<boolean> {
    await this.init()
    try {
      await this.db!.delete("menuItems", id)
      return true
    } catch (error) {
      console.error("Failed to delete menu item:", error)
      return false
    }
  }

  // Promotions Methods
  async getPromotions(): Promise<Promotion[]> {
    await this.init()
    const items = await this.db!.getAll("promotions")
    const decryptedItems: Promotion[] = []

    for (const item of items) {
      try {
        const decryptedData = await CryptoManager.decrypt(item.data, item.iv)
        const promotion: Promotion = JSON.parse(decryptedData)
        promotion.startDate = new Date(promotion.startDate)
        promotion.endDate = new Date(promotion.endDate)
        decryptedItems.push(promotion)
      } catch (error) {
        console.error("Failed to decrypt promotion:", error)
      }
    }

    return decryptedItems.sort((a, b) => b.endDate.getTime() - a.endDate.getTime())
  }

  async getPromotion(id: number): Promise<Promotion | undefined> {
    await this.init()
    const item = await this.db!.get("promotions", id)
    if (!item) return undefined

    try {
      const decryptedData = await CryptoManager.decrypt(item.data, item.iv)
      const promotion: Promotion = JSON.parse(decryptedData)
      promotion.startDate = new Date(promotion.startDate)
      promotion.endDate = new Date(promotion.endDate)
      return promotion
    } catch (error) {
      console.error("Failed to decrypt promotion:", error)
      return undefined
    }
  }

  async addPromotion(promo: Omit<Promotion, "id"> | Promotion): Promise<Promotion> {
    await this.init()
    await this.checkStorageLimit()

    let newPromo: Promotion
    if ("id" in promo) {
      newPromo = promo as Promotion
    } else {
      const existingPromos = await this.getPromotions()
      const maxId = existingPromos.length > 0 ? Math.max(...existingPromos.map((p) => p.id)) : 0
      newPromo = {
        ...promo,
        id: maxId + 1,
      }
    }

    const { encrypted, iv } = await CryptoManager.encrypt(JSON.stringify(newPromo))

    await this.db!.put("promotions", {
      id: newPromo.id,
      data: encrypted,
      iv,
      updatedAt: Date.now(),
    })

    return newPromo
  }

  async updatePromotion(id: number, updates: Partial<Promotion>): Promise<Promotion | null> {
    await this.init()
    const existingPromo = await this.getPromotion(id)
    if (!existingPromo) return null

    const updatedPromo: Promotion = {
      ...existingPromo,
      ...updates,
      id,
    }

    const { encrypted, iv } = await CryptoManager.encrypt(JSON.stringify(updatedPromo))

    await this.db!.put("promotions", {
      id,
      data: encrypted,
      iv,
      updatedAt: Date.now(),
    })

    return updatedPromo
  }

  async deletePromotion(id: number): Promise<boolean> {
    await this.init()
    try {
      await this.db!.delete("promotions", id)
      return true
    } catch (error) {
      console.error("Failed to delete promotion:", error)
      return false
    }
  }

  // Storage management
  async getStorageInfo(): Promise<{ used: number; available: number; percentage: number }> {
    if (!navigator.storage || !navigator.storage.estimate) {
      return { used: 0, available: 0, percentage: 0 }
    }

    const estimate = await navigator.storage.estimate()
    const used = estimate.usage || 0
    const available = estimate.quota || 0
    const percentage = available > 0 ? (used / available) * 100 : 0

    return { used, available, percentage }
  }

  async clearAllData(): Promise<void> {
    await this.init()
    const tx = this.db!.transaction(["menuItems", "promotions", "metadata"], "readwrite")
    await tx.objectStore("menuItems").clear()
    await tx.objectStore("promotions").clear()
    await tx.objectStore("metadata").clear()
    await tx.done
  }
}

// Export singleton instance
export const persistentDB = new IndexedDBManager()
