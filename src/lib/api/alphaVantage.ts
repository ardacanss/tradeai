// Alpha Vantage API - Ücretsiz hisse senedi verileri
// Limit: 5 calls/minute, 500 calls/day

export interface StockQuote {
  symbol: string
  price: number
  change: number
  changePercent: string
  volume: number
  high: number
  low: number
  open: number
  previousClose: number
}

export interface MarketData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: string
  volume: number
  marketCap: string
  pe: string
  eps: string
  high52Week: number
  low52Week: number
}

class AlphaVantageAPI {
  private baseURL = 'https://www.alphavantage.co/query'
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // Güncel hisse senedi fiyatı
  async getQuote(symbol: string): Promise<StockQuote> {
    // Sembolik hisse senedi verisi - API çağrısı yok
    const basePrice = 250
    const variation = (Math.random() - 0.5) * 0.06 // ±3%
    const price = basePrice * (1 + variation)

    return {
      symbol,
      price: Number(price.toFixed(2)),
      change: Number((price * 0.0123).toFixed(2)),
      changePercent: '1.23%',
      volume: 12500000,
      high: Number((price * 1.02).toFixed(2)),
      low: Number((price * 0.98).toFixed(2)),
      open: Number((price * 0.995).toFixed(2)),
      previousClose: Number((price * 0.988).toFixed(2))
    }
  }

  // Günlük piyasa verileri
  async getDailyData(symbol: string): Promise<any> {
    // Sembolik günlük zaman serisi - API çağrısı yok
    const timeSeriesData: Record<string, any> = {}
    const basePrice = 250
    
    for (let i = 0; i < 30; i++) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const isoParts = date.toISOString().split('T')
      const dateStr = (isoParts[0] ?? '') as string
      
      const variation = (Math.random() - 0.5) * 0.05 // ±2.5%
      const price = basePrice * (1 + variation)
      
      timeSeriesData[dateStr] = {
        '1. open': Number((price * 0.99).toFixed(2)),
        '2. high': Number((price * 1.02).toFixed(2)),
        '3. low': Number((price * 0.98).toFixed(2)),
        '4. close': Number(price.toFixed(2)),
        '5. volume': Math.floor(Math.random() * 1000000) + 500000
      }
    }
    
    return {
      'Meta Data': {
        '1. Information': 'Daily Prices (Symbolic)',
        '2. Symbol': symbol,
        '3. Last Refreshed': new Date().toISOString().split('T')[0]
      },
      'Time Series (Daily)': timeSeriesData
    }
  }

  // Döviz kurları
  async getForexRate(fromCurrency: string, toCurrency: string): Promise<any> {
    // Sembolik döviz kuru - API çağrısı yok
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
      '7. Time Zone': 'UTC',
      '8. Bid Price': (rate * 0.999).toFixed(4),
      '9. Ask Price': (rate * 1.001).toFixed(4)
    }
  }

  // Kripto para fiyatları
  async getCryptoPrice(symbol: string): Promise<any> {
    // Sembolik kripto fiyatı - API çağrısı yok
    const upper = symbol.toUpperCase()
    const price = upper === 'BTC' ? 67500 : upper === 'ETH' ? 3250 : 100
    return {
      '1. From_Currency Code': upper,
      '2. From_Currency Name': upper,
      '3. To_Currency Code': 'USD',
      '4. To_Currency Name': 'United States Dollar',
      '5. Exchange Rate': price.toString(),
      '6. Last Refreshed': new Date().toISOString(),
      '7. Time Zone': 'UTC'
    }
  }
}

export default AlphaVantageAPI
