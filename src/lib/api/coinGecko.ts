// CoinGecko API - Ücretsiz kripto para verileri ve genişletilmiş finansal veriler
// Limit: 10-50 calls/minute

export interface CryptoPrice {
  id: string
  symbol: string
  name: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number | null
  max_supply: number | null
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  last_updated: string
}

export interface TrendingCrypto {
  id: string
  coin_id: number
  name: string
  symbol: string
  market_cap_rank: number
  thumb: string
  small: string
  large: string
  slug: string
  price_btc: number
  score: number
}

class CoinGeckoAPI {
  private baseURL = 'https://api.coingecko.com/api/v3'

  // En popüler kripto paralar - Sembolik veri
  async getTopCryptos(limit: number = 20): Promise<CryptoPrice[]> {
    // Sembolik kripto para verileri
    const mockCryptos: CryptoPrice[] = [
      {
        id: 'bitcoin',
        symbol: 'btc',
        name: 'Bitcoin',
        current_price: 67500,
        market_cap: 1320000000000,
        market_cap_rank: 1,
        fully_diluted_valuation: 1410000000000,
        total_volume: 28000000000,
        high_24h: 68000,
        low_24h: 66000,
        price_change_24h: 1850.75,
        price_change_percentage_24h: 2.82,
        market_cap_change_24h: 35000000000,
        market_cap_change_percentage_24h: 2.72,
        circulating_supply: 19500000,
        total_supply: 21000000,
        max_supply: 21000000,
        ath: 69000,
        ath_change_percentage: -2.17,
        ath_date: '2024-01-01T00:00:00.000Z',
        atl: 67.81,
        atl_change_percentage: 99500.0,
        atl_date: '2013-07-06T00:00:00.000Z',
        last_updated: new Date().toISOString()
      },
      {
        id: 'ethereum',
        symbol: 'eth',
        name: 'Ethereum',
        current_price: 3250,
        market_cap: 390000000000,
        market_cap_rank: 2,
        fully_diluted_valuation: 390000000000,
        total_volume: 15000000000,
        high_24h: 3300,
        low_24h: 3200,
        price_change_24h: 45.50,
        price_change_percentage_24h: 1.42,
        market_cap_change_24h: 5500000000,
        market_cap_change_percentage_24h: 1.43,
        circulating_supply: 120000000,
        total_supply: 120000000,
        max_supply: null,
        ath: 4800,
        ath_change_percentage: -32.29,
        ath_date: '2021-11-10T00:00:00.000Z',
        atl: 0.432979,
        atl_change_percentage: 750000.0,
        atl_date: '2015-10-20T00:00:00.000Z',
        last_updated: new Date().toISOString()
      }
    ]
    
    return mockCryptos.slice(0, limit)
  }

  // Belirli kripto para fiyatı - Sembolik veri
  async getCryptoPrice(id: string): Promise<CryptoPrice> {
    // Sembolik veri döndür
    return {
      id: id,
      symbol: id === 'bitcoin' ? 'btc' : 'eth',
      name: id === 'bitcoin' ? 'Bitcoin' : 'Ethereum',
      current_price: id === 'bitcoin' ? 67500 : 3250,
      market_cap: id === 'bitcoin' ? 1320000000000 : 390000000000,
      market_cap_rank: id === 'bitcoin' ? 1 : 2,
      fully_diluted_valuation: id === 'bitcoin' ? 1410000000000 : 390000000000,
      total_volume: id === 'bitcoin' ? 28000000000 : 15000000000,
      high_24h: id === 'bitcoin' ? 68000 : 3300,
      low_24h: id === 'bitcoin' ? 66000 : 3200,
      price_change_24h: id === 'bitcoin' ? 1850.75 : 45.50,
      price_change_percentage_24h: id === 'bitcoin' ? 2.82 : 1.42,
      market_cap_change_24h: id === 'bitcoin' ? 35000000000 : 5500000000,
      market_cap_change_percentage_24h: id === 'bitcoin' ? 2.72 : 1.43,
      circulating_supply: id === 'bitcoin' ? 19500000 : 120000000,
      total_supply: id === 'bitcoin' ? 21000000 : 120000000,
      max_supply: id === 'bitcoin' ? 21000000 : null,
      ath: id === 'bitcoin' ? 69000 : 4800,
      ath_change_percentage: id === 'bitcoin' ? -2.17 : -32.29,
      ath_date: '2024-01-01T00:00:00.000Z',
      atl: id === 'bitcoin' ? 67.81 : 0.432979,
      atl_change_percentage: id === 'bitcoin' ? 99500.0 : 750000.0,
      atl_date: '2013-07-06T00:00:00.000Z',
      last_updated: new Date().toISOString()
    }
  }

  // Trend kripto paralar - Sembolik veri
  async getTrendingCryptos(): Promise<TrendingCrypto[]> {
    // Sembolik trend verileri
    return [
      {
        id: 'bitcoin',
        coin_id: 1,
        name: 'Bitcoin',
        symbol: 'btc',
        market_cap_rank: 1,
        thumb: 'https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png',
        small: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
        large: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
        slug: 'bitcoin',
        price_btc: 1.0,
        score: 0
      },
      {
        id: 'ethereum',
        coin_id: 2,
        name: 'Ethereum',
        symbol: 'eth',
        market_cap_rank: 2,
        thumb: 'https://assets.coingecko.com/coins/images/279/thumb/ethereum.png',
        small: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
        large: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
        slug: 'ethereum',
        price_btc: 0.048,
        score: 0
      }
    ]
  }

  // Kripto para geçmiş fiyatları - Sembolik veri
  async getCryptoHistory(id: string, days: number = 7): Promise<any> {
    // Sembolik geçmiş veri
    const prices = []
    const marketCaps = []
    const volumes = []
    
    for (let i = days; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const timestamp = Math.floor(date.getTime() / 1000) * 1000
      
      const basePrice = id === 'bitcoin' ? 67500 : 3250
      const variation = (Math.random() - 0.5) * 0.1 // ±5% varyasyon
      const price = basePrice * (1 + variation)
      
      prices.push([timestamp, price])
      marketCaps.push([timestamp, price * (id === 'bitcoin' ? 19500000 : 120000000)])
      volumes.push([timestamp, Math.random() * 1000000000])
    }
    
    return {
      prices,
      market_caps: marketCaps,
      total_volumes: volumes
    }
  }

  // Global kripto para verileri - Sembolik veri
  async getGlobalCryptoData(): Promise<any> {
    // Sembolik global veri
    return {
      data: {
        active_cryptocurrencies: 8500,
        upcoming_icos: 0,
        ongoing_icos: 49,
        ended_icos: 3376,
        markets: 800,
        total_market_cap: {
          usd: 2500000000000
        },
        total_volume: {
          usd: 120000000000
        },
        market_cap_percentage: {
          btc: 45.2,
          eth: 18.5
        },
        market_cap_change_percentage_24h_usd: 2.5,
        updated_at: Math.floor(Date.now() / 1000)
      }
    }
  }
  
  // Hisse senedi fiyatı - Sembolik veri
  async getStockQuote(symbol: string): Promise<any> {
    // Sembolik hisse senedi verisi
    return {
      symbol: symbol,
      price: 10245.67,
      change: 156.23,
      changePercent: '1.55%',
      volume: 125000000,
      high: 10300.50,
      low: 10100.25,
      open: 10150.00,
      previousClose: 10089.44
    }
  }
  
  // Günlük hisse senedi verileri - Sembolik veri
  async getStockDailyData(symbol: string): Promise<any> {
    // Sembolik günlük veri
    const timeSeriesData: Record<string, any> = {}
    const basePrice = 10245.67
    
    for (let i = 0; i < 30; i++) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const parts = date.toISOString().split('T')
      const dateStr = (parts[0] ?? '') as string
      
      const variation = (Math.random() - 0.5) * 0.05 // ±2.5% varyasyon
      const price = basePrice * (1 + variation)
      
      timeSeriesData[dateStr] = {
        '1. open': price * 0.99,
        '2. high': price * 1.02,
        '3. low': price * 0.98,
        '4. close': price,
        '5. volume': Math.floor(Math.random() * 100000000) + 50000000
      }
    }
    
    return {
      'Meta Data': {
        '1. Information': 'Daily Prices',
        '2. Symbol': symbol,
        '3. Last Refreshed': new Date().toISOString().split('T')[0]
      },
      'Time Series (Daily)': timeSeriesData
    }
  }
  
  // Döviz kurları - Sembolik veri
  async getForexRate(fromCurrency: string, toCurrency: string): Promise<any> {
    // Sembolik döviz kuru
    let rate = 1.0
    
    if (fromCurrency === 'USD' && toCurrency === 'TRY') {
      rate = 32.15
    } else if (fromCurrency === 'EUR' && toCurrency === 'TRY') {
      rate = 34.85
    } else if (fromCurrency === 'GBP' && toCurrency === 'TRY') {
      rate = 40.25
    }
    
    return {
      '1. From_Currency Code': fromCurrency,
      '2. From_Currency Name': fromCurrency,
      '3. To_Currency Code': toCurrency,
      '4. To_Currency Name': toCurrency,
      '5. Exchange Rate': rate.toString(),
      '6. Last Refreshed': new Date().toISOString(),
      '7. Time Zone': 'UTC'
    }
  }


  // Kripto para detayları - Sembolik veri
  async getCryptoDetails(id: string): Promise<any> {
    // Sembolik kripto para detayları
    return {
      id: id,
      symbol: id === 'bitcoin' ? 'btc' : 'eth',
      name: id === 'bitcoin' ? 'Bitcoin' : 'Ethereum',
      market_data: {
        current_price: {
          usd: id === 'bitcoin' ? 67500 : 3250
        },
        market_cap: {
          usd: id === 'bitcoin' ? 1320000000000 : 390000000000
        },
        total_volume: {
          usd: id === 'bitcoin' ? 28000000000 : 15000000000
        },
        price_change_percentage_24h: id === 'bitcoin' ? 2.82 : 1.42
      },
      last_updated: new Date().toISOString()
    }
  }
}

export default CoinGeckoAPI
