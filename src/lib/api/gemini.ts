// Gemini 2.5 Pro API - AI analiz ve görüntü işleme
// Limit: 100 requests/day (ücretsiz)

export interface GeminiAnalysis {
  summary: string
  sentiment: 'positive' | 'negative' | 'neutral'
  confidence: number
  recommendations: string[]
  riskLevel: 'low' | 'medium' | 'high'
  keyPoints: string[]
}

export interface MarketAnalysis {
  trend: 'bullish' | 'bearish' | 'sideways'
  strength: number
  timeframe: string
  support: number
  resistance: number
  analysis: string
}

export interface NewsAnalysis {
  sentiment: 'positive' | 'negative' | 'neutral'
  impact: 'high' | 'medium' | 'low'
  summary: string
  keyEvents: string[]
  marketReaction: string
}

class GeminiAPI {
  private apiKey: string
  private baseURL = 'https://generativelanguage.googleapis.com/v1beta'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // Piyasa analizi
  async analyzeMarket(symbol: string, data: any): Promise<GeminiAnalysis> {
    // Sembolik AI piyasa analizi - API çağrısı yok
    return {
      summary: `${symbol} için sembolik AI analizi: Trend nötr, volatilite orta düzeyde. Kısa vadede yatay, haber akışına duyarlı.`,
      sentiment: 'neutral',
      confidence: 72,
      recommendations: [
        'Pozisyon boyutunu sınırlayın',
        'Kademeli alım/satım planı uygulayın',
        'Destek/direnç bölgelerini takip edin',
        'Haber akışını izleyin'
      ],
      riskLevel: 'medium',
      keyPoints: [
        'Trend gücü orta',
        'Likidite yeterli',
        'Haber etkisi yüksek olabilir'
      ]
    }
  }

  // Haber analizi
  async analyzeNews(articles: any[]): Promise<NewsAnalysis> {
    // Sembolik haber analizi - API çağrısı yok
    return {
      sentiment: 'neutral',
      impact: 'medium',
      summary: 'Sembolik haber akışı karışık sinyaller veriyor. Piyasa kısa vadede haber odaklı dalgalanabilir.',
      keyEvents: ['BTC fiyatında sembolik artış', 'BIST 100 rekor denemesi', 'Döviz kurlarında yatay seyir'],
      marketReaction: 'Kısa vadede yatay; belirgin haberlerde yön netleşebilir'
    }
  }

  // Görüntü analizi (grafik analizi)
  async analyzeChart(imageBase64: string, symbol: string): Promise<MarketAnalysis> {
    // Sembolik grafik analizi - API çağrısı yok
    return {
      trend: 'sideways',
      strength: 48,
      timeframe: '1D',
      support: 100,
      resistance: 110,
      analysis: `${symbol} için sembolik grafik analizi: Fiyat bant içinde sıkışıyor, destek ve direnç bölgeleri test ediliyor.`
    }
  }

  // Genel finansal soru-cevap
  async askFinancialQuestion(question: string): Promise<string> {
    // Sembolik soru-cevap - API çağrısı yok
    return `Sembol: ${question}

Bilgilendirme: Bu yanıt sembolik verilere dayanmaktadır. Gerçek zamanlı veri kullanılmamıştır. Yatırım kararı almadan önce kendi araştırmanızı yapın. Risk yönetimi uygulayın.`
  }
}

export default GeminiAPI
