// Canlı veri servisi - Altın, Döviz, BIST, Bitcoin verileri
// 15 dakikada bir yenilenir

export interface LiveDataItem {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  lastUpdate: string
  category: 'forex' | 'crypto' | 'commodity' | 'stock'
  logo?: string
  color?: string
}

export interface LiveDataResponse {
  success: boolean
  data: LiveDataItem[]
  lastUpdate: string
  nextUpdate: string
}

class LiveDataService {
  private cache: Map<string, LiveDataItem> = new Map()
  private lastUpdate: Date = new Date()
  private updateInterval: number = 15 * 60 * 1000 // 15 dakika

  // API anahtarları artık gerekli değil - sadece sembolik veriler kullanılıyor

  // Altın fiyatı (TL) - Sembolik veri
  async getGoldPrice(): Promise<LiveDataItem> {
    // Sembolik veri - API çağrısı yok
    return {
      symbol: 'XAU/TRY',
      name: 'Altın (Gram)',
      price: 2456.89,
      change: 18.75,
      changePercent: 0.77,
      lastUpdate: new Date().toISOString(),
      category: 'commodity',
      logo: '🥇',
      color: '#FFD700'
    }
  }

  // USD/TRY - Sembolik veri
  async getUSDTRY(): Promise<LiveDataItem> {
    // Sembolik veri - API çağrısı yok
    return {
      symbol: 'USD/TRY',
      name: 'Dolar/TL',
      price: 32.15,
      change: 0.25,
      changePercent: 0.78,
      lastUpdate: new Date().toISOString(),
      category: 'forex',
      logo: '💵',
      color: '#2E8B57'
    }
  }

  // EUR/TRY - Sembolik veri
  async getEURTRY(): Promise<LiveDataItem> {
    // Sembolik veri - API çağrısı yok
    return {
      symbol: 'EUR/TRY',
      name: 'Euro/TL',
      price: 34.85,
      change: 0.18,
      changePercent: 0.52,
      lastUpdate: new Date().toISOString(),
      category: 'forex',
      logo: '💶',
      color: '#4169E1'
    }
  }

  // BIST 100 - Sembolik veri
  async getBIST100(): Promise<LiveDataItem> {
    // Sembolik veri - API çağrısı yok
    return {
      symbol: 'XU100',
      name: 'BIST 100',
      price: 10245.67,
      change: 156.23,
      changePercent: 1.55,
      lastUpdate: new Date().toISOString(),
      category: 'stock',
      logo: '📈',
      color: '#8B4513'
    }
  }

  // Bitcoin fiyatı - Sembolik veri
  async getBitcoinPrice(): Promise<LiveDataItem> {
    // Sembolik veri - API çağrısı yok
    return {
      symbol: 'BTC/USD',
      name: 'Bitcoin',
      price: 67500,
      change: 1850.75,
      changePercent: 2.82,
      lastUpdate: new Date().toISOString(),
      category: 'crypto',
      logo: '₿',
      color: '#F7931A'
    }
  }

  // Tüm canlı verileri getir
  async getAllLiveData(): Promise<LiveDataResponse> {
    try {
      const [gold, usdTry, eurTry, bist100, bitcoin] = await Promise.all([
        this.getGoldPrice(),
        this.getUSDTRY(),
        this.getEURTRY(),
        this.getBIST100(),
        this.getBitcoinPrice()
      ])

      const data = [gold, usdTry, eurTry, bist100, bitcoin]
      
      // Cache'e kaydet
      data.forEach(item => {
        this.cache.set(item.symbol, item)
      })
      
      this.lastUpdate = new Date()
      const nextUpdate = new Date(this.lastUpdate.getTime() + this.updateInterval)

      return {
        success: true,
        data,
        lastUpdate: this.lastUpdate.toISOString(),
        nextUpdate: nextUpdate.toISOString()
      }
    } catch (error) {
      console.error('Live data error:', error)
      throw error
    }
  }

  // Cache'den veri al
  getCachedData(symbol: string): LiveDataItem | null {
    return this.cache.get(symbol) || null
  }

  // Son güncelleme zamanı
  getLastUpdateTime(): Date {
    return this.lastUpdate
  }

  // Güncelleme gerekli mi?
  needsUpdate(): boolean {
    const now = new Date()
    return (now.getTime() - this.lastUpdate.getTime()) > this.updateInterval
  }
}

export default LiveDataService
