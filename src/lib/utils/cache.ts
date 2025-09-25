// Veri önbellekleme sistemi - Local Storage ve API limitlerini optimize etme

export interface CacheItem<T> {
  data: T
  timestamp: number
  expiry: number
}

export class DataCache {
  private static instance: DataCache
  private cache: Map<string, CacheItem<any>> = new Map()
  private readonly DEFAULT_TTL = 5 * 60 * 1000 // 5 dakika

  static getInstance(): DataCache {
    if (!DataCache.instance) {
      DataCache.instance = new DataCache()
    }
    return DataCache.instance
  }

  // Cache'e veri ekle
  set<T>(key: string, data: T, ttl: number = this.DEFAULT_TTL): void {
    const item: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      expiry: Date.now() + ttl
    }
    
    this.cache.set(key, item)
    
    // Local storage'a da kaydet
    try {
      localStorage.setItem(`cache_${key}`, JSON.stringify(item))
    } catch (error) {
      console.warn('Local storage yazma hatası:', error)
    }
  }

  // Cache'den veri al
  get<T>(key: string): T | null {
    // Önce memory cache'den kontrol et
    const memoryItem = this.cache.get(key)
    if (memoryItem && this.isValid(memoryItem)) {
      return memoryItem.data
    }

    // Sonra local storage'dan kontrol et
    try {
      const storedItem = localStorage.getItem(`cache_${key}`)
      if (storedItem) {
        const item: CacheItem<T> = JSON.parse(storedItem)
        if (this.isValid(item)) {
          // Memory cache'e geri yükle
          this.cache.set(key, item)
          return item.data
        } else {
          // Expired item'ı temizle
          localStorage.removeItem(`cache_${key}`)
        }
      }
    } catch (error) {
      console.warn('Local storage okuma hatası:', error)
    }

    return null
  }

  // Cache geçerliliğini kontrol et
  private isValid(item: CacheItem<any>): boolean {
    return Date.now() < item.expiry
  }

  // Cache'i temizle
  clear(key?: string): void {
    if (key) {
      this.cache.delete(key)
      localStorage.removeItem(`cache_${key}`)
    } else {
      this.cache.clear()
      // Tüm cache key'lerini temizle
      Object.keys(localStorage).forEach(k => {
        if (k.startsWith('cache_')) {
          localStorage.removeItem(k)
        }
      })
    }
  }

  // Cache istatistikleri
  getStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    }
  }

  // Expired item'ları temizle
  cleanup(): void {
    const now = Date.now()
    for (const [key, item] of this.cache.entries()) {
      if (now >= item.expiry) {
        this.cache.delete(key)
        localStorage.removeItem(`cache_${key}`)
      }
    }
  }
}

// Cache hook'u
export const useCache = () => {
  const cache = DataCache.getInstance()

  const getCachedData = <T>(key: string): T | null => {
    return cache.get<T>(key)
  }

  const setCachedData = <T>(key: string, data: T, ttl?: number): void => {
    cache.set(key, data, ttl)
  }

  const clearCache = (key?: string): void => {
    cache.clear(key)
  }

  const getCacheStats = () => {
    return cache.getStats()
  }

  return {
    getCachedData,
    setCachedData,
    clearCache,
    getCacheStats
  }
}

// API rate limiting
export class RateLimiter {
  private static instance: RateLimiter
  private requests: Map<string, number[]> = new Map()

  static getInstance(): RateLimiter {
    if (!RateLimiter.instance) {
      RateLimiter.instance = new RateLimiter()
    }
    return RateLimiter.instance
  }

  // Rate limit kontrolü
  canMakeRequest(apiKey: string, limit: number, windowMs: number): boolean {
    const now = Date.now()
    const requests = this.requests.get(apiKey) || []
    
    // Eski istekleri temizle
    const validRequests = requests.filter(time => now - time < windowMs)
    this.requests.set(apiKey, validRequests)

    return validRequests.length < limit
  }

  // İstek kaydet
  recordRequest(apiKey: string): void {
    const now = Date.now()
    const requests = this.requests.get(apiKey) || []
    requests.push(now)
    this.requests.set(apiKey, requests)
  }

  // Kalan istek sayısı
  getRemainingRequests(apiKey: string, limit: number, windowMs: number): number {
    const now = Date.now()
    const requests = this.requests.get(apiKey) || []
    const validRequests = requests.filter(time => now - time < windowMs)
    return Math.max(0, limit - validRequests.length)
  }
}

// Cache key'leri
export const CACHE_KEYS = {
  CRYPTO_DATA: 'crypto_data',
  NEWS_DATA: 'news_data',
  FOREX_DATA: 'forex_data',
  AI_ANALYSIS: 'ai_analysis',
  USER_SETTINGS: 'user_settings'
} as const

// TTL değerleri (milisaniye)
export const TTL = {
  CRYPTO: 2 * 60 * 1000, // 2 dakika
  NEWS: 10 * 60 * 1000, // 10 dakika
  FOREX: 5 * 60 * 1000, // 5 dakika
  AI_ANALYSIS: 15 * 60 * 1000, // 15 dakika
  USER_SETTINGS: 24 * 60 * 60 * 1000 // 24 saat
} as const
