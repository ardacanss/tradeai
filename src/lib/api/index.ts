// Ana API servis dosyası - Tüm API'leri birleştirir

import AlphaVantageAPI from './alphaVantage'
import NewsAPI from './newsAPI'
import CoinGeckoAPI from './coinGecko'
import GeminiAPI from './gemini'
import LiveDataService from './liveData'

export interface APIConfig {
  alphaVantageKey: string
  newsAPIKey: string
  geminiAPIKey: string
}

class FinancialDataService {
  private alphaVantage: AlphaVantageAPI
  private newsAPI: NewsAPI
  private coinGecko: CoinGeckoAPI
  private gemini: GeminiAPI
  private liveData: LiveDataService

  constructor(config: APIConfig) {
    this.alphaVantage = new AlphaVantageAPI(config.alphaVantageKey)
    this.newsAPI = new NewsAPI(config.newsAPIKey)
    this.coinGecko = new CoinGeckoAPI()
    this.gemini = new GeminiAPI(config.geminiAPIKey)
    this.liveData = new LiveDataService()
  }

  // Hisse senedi verileri
  async getStockData(symbol: string) {
    try {
      const [quote, dailyData] = await Promise.all([
        this.alphaVantage.getQuote(symbol),
        this.alphaVantage.getDailyData(symbol)
      ])
      return { quote, dailyData }
    } catch (error) {
      console.error('Stock data error:', error)
      throw error
    }
  }

  // Kripto para verileri
  async getCryptoData() {
    try {
      const [topCryptos, trending, globalData] = await Promise.all([
        this.coinGecko.getTopCryptos(10),
        this.coinGecko.getTrendingCryptos(),
        this.coinGecko.getGlobalCryptoData()
      ])
      return { topCryptos, trending, globalData }
    } catch (error) {
      console.error('Crypto data error:', error)
      throw error
    }
  }

  // Finansal haberler
  async getFinancialNews() {
    try {
      const [financialNews, cryptoNews, turkeyNews] = await Promise.all([
        this.newsAPI.getFinancialNews('tr', 10),
        this.newsAPI.getCryptoNews(5),
        this.newsAPI.getTurkeyMarketNews(5)
      ])
      return { financialNews, cryptoNews, turkeyNews }
    } catch (error) {
      console.error('News data error:', error)
      throw error
    }
  }

  // AI analiz
  async getAIAnalysis(symbol: string, marketData: any) {
    try {
      return await this.gemini.analyzeMarket(symbol, marketData)
    } catch (error) {
      console.error('AI analysis error:', error)
      throw error
    }
  }

  // Haber analizi
  async getNewsAnalysis(articles: any[]) {
    try {
      return await this.gemini.analyzeNews(articles)
    } catch (error) {
      console.error('News analysis error:', error)
      throw error
    }
  }

  // Grafik analizi
  async getChartAnalysis(imageBase64: string, symbol: string) {
    try {
      return await this.gemini.analyzeChart(imageBase64, symbol)
    } catch (error) {
      console.error('Chart analysis error:', error)
      throw error
    }
  }

  // Finansal soru-cevap
  async askQuestion(question: string) {
    try {
      return await this.gemini.askFinancialQuestion(question)
    } catch (error) {
      console.error('Q&A error:', error)
      throw error
    }
  }

  // Döviz kurları
  async getForexRates() {
    try {
      const [usdTry, eurTry, gbpTry] = await Promise.all([
        this.alphaVantage.getForexRate('USD', 'TRY'),
        this.alphaVantage.getForexRate('EUR', 'TRY'),
        this.alphaVantage.getForexRate('GBP', 'TRY')
      ])
      return { usdTry, eurTry, gbpTry }
    } catch (error) {
      console.error('Forex data error:', error)
      throw error
    }
  }

  // Canlı veriler (15 dakikada bir yenilenir)
  async getLiveData() {
    try {
      return await this.liveData.getAllLiveData()
    } catch (error) {
      console.error('Live data error:', error)
      throw error
    }
  }

  // Tüm verileri bir arada getir
  async getAllData() {
    try {
      const [cryptoData, newsData, forexData, liveData] = await Promise.all([
        this.getCryptoData(),
        this.getFinancialNews(),
        this.getForexRates(),
        this.getLiveData()
      ])
      
      return {
        crypto: cryptoData,
        news: newsData,
        forex: forexData,
        live: liveData,
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.error('All data error:', error)
      throw error
    }
  }
}

export default FinancialDataService

// API konfigürasyonu için environment variables
export const getAPIConfig = (): APIConfig => {
  return {
    alphaVantageKey: process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY || '',
    newsAPIKey: process.env.NEXT_PUBLIC_NEWS_API_KEY || '',
    geminiAPIKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || ''
  }
}
