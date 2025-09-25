'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import FinancialDataService, { getAPIConfig } from '../api'
import type { StockQuote } from '../api/alphaVantage'
import type { CryptoPrice, TrendingCrypto } from '../api/coinGecko'
import type { NewsArticle } from '../api/newsAPI'
import type { LiveDataResponse } from '../api/liveData'
import type { GeminiAnalysis, MarketAnalysis, NewsAnalysis } from '../api/gemini'

// API servisini başlat
const apiService = new FinancialDataService(getAPIConfig())

// Types
type StockDataResponse = { quote: StockQuote; dailyData: any }
type CryptoDataResponse = { topCryptos: CryptoPrice[]; trending: TrendingCrypto[]; globalData: any }
type FinancialNewsResponse = { financialNews: NewsArticle[]; cryptoNews: NewsArticle[]; turkeyNews: NewsArticle[] }
type ForexRatesResponse = { usdTry: any; eurTry: any; gbpTry: any }
type AllDataResponse = { crypto: CryptoDataResponse; news: FinancialNewsResponse; forex: ForexRatesResponse; live: LiveDataResponse; timestamp: string }

// Hisse senedi verileri hook'u
export const useStockData = (symbol: string) => {
  return useQuery<StockDataResponse>({
    queryKey: ['stock', symbol],
    queryFn: () => apiService.getStockData(symbol),
    enabled: !!symbol,
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// Kripto para verileri hook'u
export const useCryptoData = () => {
  return useQuery<CryptoDataResponse>({
    queryKey: ['crypto'],
    queryFn: () => apiService.getCryptoData(),
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// Finansal haberler hook'u
export const useFinancialNews = () => {
  return useQuery<FinancialNewsResponse>({
    queryKey: ['news'],
    queryFn: () => apiService.getFinancialNews(),
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// Döviz kurları hook'u
export const useForexRates = () => {
  return useQuery<ForexRatesResponse>({
    queryKey: ['forex'],
    queryFn: () => apiService.getForexRates(),
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// Canlı veriler hook'u
export const useLiveData = () => {
  return useQuery<LiveDataResponse>({
    queryKey: ['liveData'],
    queryFn: () => apiService.getLiveData(),
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// Tüm verileri getir hook'u
export const useAllData = () => {
  return useQuery<AllDataResponse>({
    queryKey: ['allData'],
    queryFn: () => apiService.getAllData(),
    staleTime: Infinity,
    refetchInterval: false,
  })
}

// AI analiz hook'u
export const useAIAnalysis = (symbol: string, marketData: any) => {
  return useQuery<GeminiAnalysis>({
    queryKey: ['aiAnalysis', symbol],
    queryFn: () => apiService.getAIAnalysis(symbol, marketData),
    enabled: !!symbol && !!marketData,
    staleTime: Infinity,
  })
}

// AI analiz - lazy (button-triggered) kullanım
export const useAIAnalysisLazy = () => {
  return useMutation({
    mutationFn: ({ symbol, marketData }: { symbol: string; marketData: any }) =>
      apiService.getAIAnalysis(symbol, marketData),
  })
}

// Haber analizi hook'u
export const useNewsAnalysis = (articles: any[]) => {
  return useQuery<NewsAnalysis>({
    queryKey: ['newsAnalysis', articles.length],
    queryFn: () => apiService.getNewsAnalysis(articles),
    enabled: articles.length > 0,
    staleTime: Infinity,
  })
}

// Grafik analizi hook'u
export const useChartAnalysis = (imageBase64: string, symbol: string) => {
  return useQuery<MarketAnalysis>({
    queryKey: ['chartAnalysis', symbol],
    queryFn: () => apiService.getChartAnalysis(imageBase64, symbol),
    enabled: !!imageBase64 && !!symbol,
    staleTime: Infinity,
  })
}

// Finansal soru-cevap hook'u
export const useFinancialQA = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (question: string) => apiService.askQuestion(question),
    onSuccess: () => {
      // Başarılı olduğunda cache'i güncelle
      queryClient.invalidateQueries({ queryKey: ['aiAnalysis'] })
    },
  })
}

// Veri yenileme hook'u
export const useRefreshData = () => {
  const queryClient = useQueryClient()
  
  return {
    refreshAll: () => {
      queryClient.invalidateQueries()
    },
    refreshStock: (symbol: string) => {
      queryClient.invalidateQueries({ queryKey: ['stock', symbol] })
    },
    refreshCrypto: () => {
      queryClient.invalidateQueries({ queryKey: ['crypto'] })
    },
    refreshNews: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] })
    },
    refreshForex: () => {
      queryClient.invalidateQueries({ queryKey: ['forex'] })
    },
  }
}

// Hata yönetimi hook'u
export const useErrorHandler = () => {
  return {
    handleAPIError: (error: any) => {
      console.error('API Error:', error)
      
      if (error.message?.includes('rate limit')) {
        return 'API limit aşıldı. Lütfen daha sonra tekrar deneyin.'
      }
      
      if (error.message?.includes('API key')) {
        return 'API anahtarı geçersiz. Lütfen ayarları kontrol edin.'
      }
      
      if (error.message?.includes('network')) {
        return 'Ağ bağlantısı hatası. İnternet bağlantınızı kontrol edin.'
      }
      
      return 'Beklenmeyen bir hata oluştu. Lütfen sayfayı yenileyin.'
    }
  }
}
