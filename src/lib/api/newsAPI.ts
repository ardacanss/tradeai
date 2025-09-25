// News API - Ücretsiz haber verileri
// Limit: 1000 requests/month

export interface NewsArticle {
  title: string
  description: string
  url: string
  urlToImage: string
  publishedAt: string
  source: {
    id: string
    name: string
  }
  author?: string
  content?: string
}

export interface NewsResponse {
  status: string
  totalResults: number
  articles: NewsArticle[]
}

class NewsAPI {
  private baseURL = 'https://newsapi.org/v2'
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // Finansal haberler - Sembolik veri
  async getFinancialNews(country: string = 'tr', pageSize: number = 20): Promise<NewsArticle[]> {
    // Sembolik haber verileri
    const mockNews: NewsArticle[] = [
      {
        title: 'Bitcoin 67.500 Dolar Seviyesini Aştı',
        description: 'Kripto para piyasasında Bitcoin, güçlü alım baskısıyla 67.500 dolar seviyesini aştı.',
        url: 'https://example.com/bitcoin-news',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date().toISOString(),
        source: { id: 'crypto-news', name: 'Crypto News' },
        author: 'Finans Editörü',
        content: 'Bitcoin fiyatları son 24 saatte %2.82 artış gösterdi...'
      },
      {
        title: 'BIST 100 Endeksi Yükselişte',
        description: 'Borsa İstanbul\'da BIST 100 endeksi güçlü alım baskısıyla yükselişini sürdürüyor.',
        url: 'https://example.com/bist-news',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        source: { id: 'borsa-news', name: 'Borsa Haberleri' },
        author: 'Piyasa Analisti',
        content: 'BIST 100 endeksi son işlem gününde %1.55 yükseldi...'
      }
    ]
    
    return mockNews.slice(0, pageSize)
  }

  // Kripto para haberleri - Sembolik veri
  async getCryptoNews(pageSize: number = 20): Promise<NewsArticle[]> {
    // Sembolik kripto haber verileri
    const mockCryptoNews: NewsArticle[] = [
      {
        title: 'Ethereum 3.250 Dolar Seviyesinde',
        description: 'Ethereum fiyatları son 24 saatte %1.42 artış gösterdi.',
        url: 'https://example.com/ethereum-news',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date().toISOString(),
        source: { id: 'crypto-news', name: 'Crypto News' },
        author: 'Kripto Analisti',
        content: 'Ethereum ağında son güncellemelerle birlikte fiyatlar yükselişte...'
      },
      {
        title: 'Altcoin Piyasasında Hareketlilik',
        description: 'Kripto para piyasasında altcoinler güçlü performans sergiliyor.',
        url: 'https://example.com/altcoin-news',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        source: { id: 'crypto-news', name: 'Crypto News' },
        author: 'Altcoin Uzmanı',
        content: 'Altcoin piyasasında son dönemde önemli gelişmeler yaşanıyor...'
      }
    ]
    
    return mockCryptoNews.slice(0, pageSize)
  }

  // Genel piyasa haberleri - Sembolik veri
  async getMarketNews(pageSize: number = 20): Promise<NewsArticle[]> {
    // Sembolik piyasa haber verileri
    const mockMarketNews: NewsArticle[] = [
      {
        title: 'Global Piyasalarda Yükseliş Devam Ediyor',
        description: 'Dünya borsalarında pozitif hava devam ediyor, yatırımcılar risk alma eğiliminde.',
        url: 'https://example.com/global-markets',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date().toISOString(),
        source: { id: 'market-news', name: 'Piyasa Haberleri' },
        author: 'Global Analist',
        content: 'Global piyasalarda son dönemde güçlü performans gözleniyor...'
      },
      {
        title: 'Yatırım Trendleri 2024',
        description: '2024 yılında yatırımcıların dikkat etmesi gereken trendler açıklandı.',
        url: 'https://example.com/investment-trends',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        source: { id: 'investment-news', name: 'Yatırım Haberleri' },
        author: 'Yatırım Uzmanı',
        content: '2024 yılında yatırım dünyasında öne çıkan trendler...'
      }
    ]
    
    return mockMarketNews.slice(0, pageSize)
  }

  // Türkiye piyasa haberleri - Sembolik veri
  async getTurkeyMarketNews(pageSize: number = 20): Promise<NewsArticle[]> {
    // Sembolik Türkiye piyasa haber verileri
    const mockTurkeyNews: NewsArticle[] = [
      {
        title: 'BIST 100 Endeksi Rekor Kırdı',
        description: 'Borsa İstanbul\'da BIST 100 endeksi tarihi rekorunu kırarak 10.245 seviyesini aştı.',
        url: 'https://example.com/bist-record',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date().toISOString(),
        source: { id: 'borsa-istanbul', name: 'Borsa İstanbul' },
        author: 'Borsa Analisti',
        content: 'BIST 100 endeksi güçlü alım baskısıyla rekor seviyeye ulaştı...'
      },
      {
        title: 'TL Kuru Piyasa Beklentilerini Aştı',
        description: 'Dolar/TL kuru 32.15 seviyesinde işlem görürken, Euro/TL 34.85 seviyesinde.',
        url: 'https://example.com/tl-exchange',
        urlToImage: 'https://via.placeholder.com/300x200',
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        source: { id: 'forex-news', name: 'Döviz Haberleri' },
        author: 'Döviz Uzmanı',
        content: 'TL kurlarında son dönemde önemli gelişmeler yaşanıyor...'
      }
    ]
    
    return mockTurkeyNews.slice(0, pageSize)
  }
}

export default NewsAPI
