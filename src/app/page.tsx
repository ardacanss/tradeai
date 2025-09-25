'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Brain, 
  Menu, 
  TrendingUp, 
  DollarSign, 
  Globe,
  Settings,
  History,
  Bell,
  Loader2,
  AlertCircle,
  RefreshCw
} from 'lucide-react'
import { useAllData, useLiveData, useRefreshData, useErrorHandler, useAIAnalysisLazy, useFinancialQA } from '@/lib/hooks/useFinancialData'
import type { LiveDataResponse } from '@/lib/api/liveData'

// Sol Panel - AI Analiz
const AIAnalysisPanel = ({ getPanelThemeClasses, isMobile, selectedSymbol, setSelectedSymbol }: { getPanelThemeClasses: () => string, isMobile: boolean, selectedSymbol: string, setSelectedSymbol: (s: string) => void }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisMode, setAnalysisMode] = useState<'screenshot' | 'quick' | 'advanced'>('quick')
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [customText, setCustomText] = useState('')
  const [showChatHistory, setShowChatHistory] = useState(false)
  const [chatHistory, setChatHistory] = useState<any[]>([])
  const { data: allData } = useAllData()
  const aiMutation = useAIAnalysisLazy()
  const [aiAnalysis, setAiAnalysis] = useState<any | null>(null)
  const [dailyUsage, setDailyUsage] = useState<number>(0)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aiDailyUsage')
      setDailyUsage(saved ? parseInt(saved) : 0)
    }
  }, [])
  const { mutate: askQuestion, data: qaResponse, isPending: qaLoading } = useFinancialQA()
  const [question, setQuestion] = useState('')
  
  const handleAnalyze = async () => {
    if (isAnalyzing) return
    setIsAnalyzing(true)
    try {
      const start = Date.now()
      const result = await aiMutation.mutateAsync({ symbol: selectedSymbol, marketData: (allData as any)?.crypto })
      const elapsed = Date.now() - start
      const minDelay = 3500
      if (elapsed < minDelay) {
        await new Promise(res => setTimeout(res, minDelay - elapsed))
      }
      setAiAnalysis(result)
      const next = dailyUsage + 1
      setDailyUsage(next)
      localStorage.setItem('aiDailyUsage', String(next))
    } catch (e) {
      console.error(e)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleAskQuestion = () => {
    console.log('Ask question button clicked!')
    if (question.trim()) {
      askQuestion(question)
      // Sohbet geçmişine ekle
      setChatHistory(prev => [...prev, { question, answer: 'Analiz ediliyor...', timestamp: new Date() }])
      setQuestion('')
    }
  }

  // Q&A yanıtı geldiğinde geçmişi güncelle
  React.useEffect(() => {
    if (qaResponse) {
      setChatHistory(prev => {
        const updated = [...prev]
        if (updated.length > 0) {
          updated[updated.length - 1].answer = qaResponse
        }
        return updated
      })
    }
  }, [qaResponse])
  
  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`w-full md:w-1/3 shadow-lg ${getPanelThemeClasses()} ${isMobile ? 'min-h-screen' : 'rounded-2xl'}`}
    >
      <div className={`p-4 md:p-6 h-full flex flex-col ${isMobile ? 'pb-20' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 md:w-6 md:h-6 text-blue-600 animate-pulse" />
            <h2 className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">AI Analiz</h2>
          </div>
          <button 
            onClick={() => setShowChatHistory(!showChatHistory)}
            className="p-2 hover:bg-blue-100 dark:hover:bg-blue-800 rounded-full transition-all duration-200 hover:scale-110"
          >
            <History className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Analysis Mode Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Analiz Modu
          </label>
          <div className="grid grid-cols-3 gap-1 md:gap-2">
            <button
              onClick={() => setAnalysisMode('quick')}
              className={`p-1 md:p-2 text-xs rounded-lg transition-all duration-200 hover:shadow-md ${
                analysisMode === 'quick'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Hızlı
            </button>
            <button
              onClick={() => setAnalysisMode('screenshot')}
              className={`p-1 md:p-2 text-xs rounded-lg transition-all duration-200 hover:shadow-md ${
                analysisMode === 'screenshot'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <span className="hidden md:inline">Ekran Görüntüsü</span>
              <span className="md:hidden">Ekran</span>
            </button>
            <button
              onClick={() => setAnalysisMode('advanced')}
              className={`p-1 md:p-2 text-xs rounded-lg transition-all duration-200 hover:shadow-md ${
                analysisMode === 'advanced'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Gelişmiş
            </button>
          </div>
        </div>

        {/* Symbol Selection - Only for Quick Mode */}
        {analysisMode === 'quick' && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Analiz Edilecek Sembol
            </label>
            <select
              value={selectedSymbol}
              onChange={(e) => setSelectedSymbol(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow"
            >
              <option value="BTC">Bitcoin</option>
              <option value="ETH">Ethereum</option>
              <option value="BNB">Binance Coin</option>
              <option value="ADA">Cardano</option>
              <option value="SOL">Solana</option>
              <option value="USD/TRY">USD/TRY</option>
              <option value="EUR/TRY">EUR/TRY</option>
              <option value="XAU/TRY">Altın (Gram)</option>
              <option value="XU100">BIST 100</option>
            </select>
          </div>
        )}

        {/* Screenshot Upload - Only for Screenshot Mode */}
        {analysisMode === 'screenshot' && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Ekran Görüntüsü Yükle
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  const reader = new FileReader()
                  reader.onload = (e) => {
                    setUploadedImage(e.target?.result as string)
                  }
                  reader.readAsDataURL(file)
                }
              }}
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            {uploadedImage && (
              <div className="mt-2">
                <img src={uploadedImage} alt="Uploaded" className="w-full h-32 object-cover rounded-lg" />
              </div>
            )}
          </div>
        )}

        {/* Custom Text Input - For Screenshot and Advanced Mode */}
        {(analysisMode === 'screenshot' || analysisMode === 'advanced') && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Ek Analiz Metni
            </label>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Analiz için ek bilgi ekleyin..."
              className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white h-16 md:h-20 resize-none"
            />
          </div>
        )}

        {/* Chat History Panel */}
        {showChatHistory && (
          <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Sohbet Geçmişi</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {chatHistory.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">Henüz sohbet geçmişi yok</p>
              ) : (
                chatHistory.map((chat, index) => (
                  <div key={index} className="text-sm p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <p className="font-medium text-gray-800 dark:text-white">{chat.question}</p>
                    <p className="text-gray-600 dark:text-gray-300">{chat.answer}</p>
                  </div>
                ))
              )}
            </div>
            <button
              onClick={() => setChatHistory([])}
              className="mt-2 text-xs text-red-600 hover:text-red-800"
            >
              Geçmişi Temizle
            </button>
          </div>
        )}

        {/* AI Analysis Content */}
        <div className="flex-1 space-y-4">
          {/* AI Analysis Results */}
          {aiAnalysis && (
            <div className="glass-card">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">AI Analiz Sonucu</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Özet:</strong> {aiAnalysis.summary}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Duygu:</strong> 
                  <span className={`ml-1 px-2 py-1 rounded text-xs ${
                    aiAnalysis.sentiment === 'positive' ? 'bg-green-100 text-green-800' :
                    aiAnalysis.sentiment === 'negative' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {aiAnalysis.sentiment}
                  </span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Güven:</strong> {aiAnalysis.confidence}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Risk:</strong> 
                  <span className={`ml-1 px-2 py-1 rounded text-xs ${
                    aiAnalysis.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                    aiAnalysis.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {aiAnalysis.riskLevel}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Q&A Section */}
          <div className="glass-card">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">AI Danışman</h3>
            <div className="space-y-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Finansal soru sorun..."
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              />
              <button
                onClick={handleAskQuestion}
                disabled={qaLoading || !question.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-2 px-4 rounded-lg text-sm transition-colors"
              >
                {qaLoading ? 'Sorgulanıyor...' : 'Sor'}
              </button>
              {qaResponse && (
                <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-sm text-gray-700 dark:text-gray-300">
                  {qaResponse}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-blue-200/80">Bugünkü kullanımınız {dailyUsage}/∞</div>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-2 md:py-3 px-3 md:px-4 rounded-lg text-sm md:text-base font-medium transition-colors"
            >
              {isAnalyzing ? (
                <div className="flex items-center justify-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analiz Ediliyor...</span>
                </div>
              ) : (
                'AI Analiz Başlat'
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Orta Panel - Ana Sayfa
const MainDashboard = ({ getPanelThemeClasses, onSelectSymbol }: { getPanelThemeClasses: () => string, onSelectSymbol: (s: string) => void }) => {
  const { isLoading, error } = useAllData()
  const { data: liveData, isLoading: liveDataLoading } = useLiveData()
  const { refreshAll } = useRefreshData()
  const { handleAPIError } = useErrorHandler()

  if (error) {
    return (
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 bg-white dark:bg-gray-900 flex items-center justify-center"
      >
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
            Veri Yüklenemedi
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {handleAPIError(error)}
          </p>
          <button
            onClick={() => refreshAll()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Tekrar Dene</span>
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`flex-1 ${getPanelThemeClasses()}`}
    >
      <div className="p-6 h-full">
        {/* Header */}
        <div className="glass-strong p-4 md:p-5 rounded-2xl flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold gradient-text">Finansal Analiz</h1>
            <p className="muted-foreground text-sm">Sembolik piyasa verileri</p>
          </div>
          <div className="flex items-center space-x-4">
          <button
            onClick={() => {
              console.log('Refresh button clicked!')
              refreshAll()
            }}
            disabled={isLoading}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
          >
              <RefreshCw className={`w-5 h-5 text-gray-600 dark:text-gray-300 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500">Sembolik</span>
            </div>
          </div>
        </div>

        {isLoading || liveDataLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="ml-2 text-gray-600 dark:text-gray-300">Sembolik veriler yükleniyor...</span>
          </div>
        ) : (
          <>
            {/* Sembolik Market Data Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {/* Bitcoin */}
              {(liveData as LiveDataResponse | undefined)?.data?.find((item: any) => item.symbol === 'BTC/USD') && (
                (() => {
                  const bitcoin = (liveData as LiveDataResponse).data.find((item: any) => item.symbol === 'BTC/USD')!
                  return (
                    <div key="bitcoin" className="glass-card glow-amber border border-orange-200 dark:border-orange-800 cursor-pointer" onClick={() => onSelectSymbol('BTC')}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <img src="/icons/btc.svg" alt="BTC" className="w-8 h-8" />
                            <p className="text-sm text-gray-600 dark:text-gray-300">Bitcoin (BTC)</p>
                          </div>
                          <p className="text-2xl font-bold text-gray-800 dark:text-white">
                            ${bitcoin.price.toLocaleString()}
                          </p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-orange-500" />
                      </div>
                      <p className={`text-sm mt-1 ${
                        bitcoin.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {bitcoin.changePercent >= 0 ? '+' : ''}{bitcoin.changePercent.toFixed(2)}%
                      </p>
                      <div className="mt-2 text-xs text-gray-500 flex items-center">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sembolik veri
                      </div>
                    </div>
                  )
                })()
              )}

              {/* USD/TRY */}
              {(liveData as LiveDataResponse | undefined)?.data?.find((item: any) => item.symbol === 'USD/TRY') && (
                (() => {
                  const usdTry = (liveData as LiveDataResponse).data.find((item: any) => item.symbol === 'USD/TRY')!
                  return (
                    <div key="usd-try" className="glass-card glow-green border border-green-200 dark:border-green-800 cursor-pointer" onClick={() => onSelectSymbol('USD/TRY')}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <img src="/icons/usd.svg" alt="USD" className="w-8 h-8" />
                            <p className="text-sm text-gray-600 dark:text-gray-300">USD/TRY</p>
                          </div>
                          <p className="text-2xl font-bold text-gray-800 dark:text-white">
                            {usdTry.price.toFixed(2)}
                          </p>
                        </div>
                        <DollarSign className="w-8 h-8 text-green-500" />
                      </div>
                      <p className={`text-sm mt-1 ${
                        usdTry.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {usdTry.changePercent >= 0 ? '+' : ''}{usdTry.changePercent.toFixed(2)}%
                      </p>
                      <div className="mt-2 text-xs text-gray-500 flex items-center">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sembolik veri
                      </div>
                    </div>
                  )
                })()
              )}

              {/* EUR/TRY */}
              {(liveData as LiveDataResponse | undefined)?.data?.find((item: any) => item.symbol === 'EUR/TRY') && (
                (() => {
                  const eurTry = (liveData as LiveDataResponse).data.find((item: any) => item.symbol === 'EUR/TRY')!
                  return (
                    <div key="eur-try" className="glass-card glow-blue border border-blue-200 dark:border-blue-800 cursor-pointer" onClick={() => onSelectSymbol('EUR/TRY')}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <img src="/icons/eur.svg" alt="EUR" className="w-8 h-8" />
                            <p className="text-sm text-gray-600 dark:text-gray-300">EUR/TRY</p>
                          </div>
                          <p className="text-2xl font-bold text-gray-800 dark:text-white">
                            {eurTry.price.toFixed(2)}
                          </p>
                        </div>
                        <DollarSign className="w-8 h-8 text-blue-500" />
                      </div>
                      <p className={`text-sm mt-1 ${
                        eurTry.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {eurTry.changePercent >= 0 ? '+' : ''}{eurTry.changePercent.toFixed(2)}%
                      </p>
                      <div className="mt-2 text-xs text-gray-500 flex items-center">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sembolik veri
                      </div>
                    </div>
                  )
                })()
              )}

              {/* BIST 100 */}
              {(liveData as LiveDataResponse | undefined)?.data?.find((item: any) => item.symbol === 'XU100') && (
                (() => {
                  const bist100 = (liveData as LiveDataResponse).data.find((item: any) => item.symbol === 'XU100')!
                  return (
                    <div key="bist100" className="glass-card glow-purple border border-purple-200 dark:border-purple-800 cursor-pointer" onClick={() => onSelectSymbol('XU100')}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <img src="/icons/xu100.svg" alt="BIST 100" className="w-8 h-8" />
                            <p className="text-sm text-gray-600 dark:text-gray-300">BIST 100</p>
                          </div>
                          <p className="text-2xl font-bold text-gray-800 dark:text-white">
                            {bist100.price.toLocaleString()}
                          </p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-purple-500" />
                      </div>
                      <p className={`text-sm mt-1 ${
                        bist100.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {bist100.changePercent >= 0 ? '+' : ''}{bist100.changePercent.toFixed(2)}%
                      </p>
                      <div className="mt-2 text-xs text-gray-500 flex items-center">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sembolik veri
                      </div>
                    </div>
                  )
                })()
              )}

              {/* Altın */}
              {(liveData as LiveDataResponse | undefined)?.data?.find((item: any) => item.symbol === 'XAU/TRY') && (
                (() => {
                  const gold = (liveData as LiveDataResponse).data.find((item: any) => item.symbol === 'XAU/TRY')!
                  return (
                    <div key="gold" className="glass-card glow-yellow border border-yellow-200 dark:border-yellow-800 cursor-pointer" onClick={() => onSelectSymbol('XAU/TRY')}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <img src="/icons/xau.svg" alt="XAU" className="w-8 h-8" />
                            <p className="text-sm text-gray-600 dark:text-gray-300">Altın (Gram)</p>
                          </div>
                          <p className="text-2xl font-bold text-gray-800 dark:text-white">
                            {gold.price.toLocaleString()} ₺
                          </p>
                        </div>
                        <DollarSign className="w-8 h-8 text-yellow-500" />
                      </div>
                      <p className={`text-sm mt-1 ${
                        gold.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {gold.changePercent >= 0 ? '+' : ''}{gold.changePercent.toFixed(2)}%
                      </p>
                      <div className="mt-2 text-xs text-gray-500 flex items-center">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sembolik veri
                      </div>
                    </div>
                  )
                })()
              )}
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}

// Sağ Panel - Menü/Ayarlar
const SettingsPanel = ({ getPanelThemeClasses }: { getPanelThemeClasses: () => string }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('settings')
  const [notifications, setNotifications] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  
  const menuItems = [
    { id: 'settings', label: 'Ayarlar', icon: Settings },
    { id: 'notifications', label: 'Bildirimler', icon: Bell },
    { id: 'history', label: 'Geçmiş', icon: History },
  ]
  
  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`w-1/3 ${getPanelThemeClasses()} rounded-2xl`}
    >
      <div className="p-6 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            <span className="font-medium text-gray-800 dark:text-white">Menü</span>
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-gray-800 dark:text-white">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Settings Content */}
        {activeTab === 'settings' && (
          <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Ayarlar</h3>
            <div className="space-y-3">
              {/* Tema seçimi sağ üstteki butona taşındı */}
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Bildirimler</span>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Otomatik Yenileme</span>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    autoRefresh ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    autoRefresh ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Content */}
        {activeTab === 'notifications' && (
          <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Bildirimler</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Fiyat Uyarıları</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Haber Bildirimleri</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">AI Analiz Sonuçları</span>
                <input type="checkbox" className="rounded" />
              </div>
            </div>
          </div>
        )}

        {/* History Content */}
        {activeTab === 'history' && (
          <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Geçmiş Analizler</h3>
            <div className="space-y-2">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <p>• Bitcoin Analizi - 2 saat önce</p>
                <p>• Ethereum Analizi - 1 gün önce</p>
                <p>• Piyasa Haberleri - 2 gün önce</p>
              </div>
            </div>
          </div>
        )}

        {/* User Profile */}
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-end space-x-3">
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-white text-right">Kullanıcı</p>
              <p className="text-xs text-gray-500 text-right">Profil</p>
            </div>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Home() {
  const [isMobile, setIsMobile] = useState(false)
  const [activePanel, setActivePanel] = useState<'ai' | 'main' | 'settings'>('main')
  const [theme, setTheme] = useState<'dark'>('dark')
  const [focusedPanel, setFocusedPanel] = useState<'ai' | 'main' | 'settings' | 'all'>('all')
  const [hiddenPanels, setHiddenPanels] = useState<string[]>([])
  const [selectedSymbolGlobal, setSelectedSymbolGlobal] = useState<string>('BTC')

  // Ayarları localStorage'dan yükle
  useEffect(() => {
    // Tema sabit: dark
    setTheme('dark')
    
    // Aktif panel ayarını yükle
    const savedActivePanel = localStorage.getItem('activePanel')
    if (savedActivePanel) {
      setActivePanel(savedActivePanel as 'ai' | 'main' | 'settings')
    }
    
    // Odaklanmış panel ayarını yükle
    const savedFocusedPanel = localStorage.getItem('focusedPanel')
    if (savedFocusedPanel) {
      setFocusedPanel(savedFocusedPanel as 'ai' | 'main' | 'settings' | 'all')
    }
    
    // Gizli paneller ayarını yükle
    const savedHiddenPanels = localStorage.getItem('hiddenPanels')
    if (savedHiddenPanels) {
      setHiddenPanels(JSON.parse(savedHiddenPanels))
    }
  }, [])

  // Tema değiştiğinde localStorage'a kaydet
  useEffect(() => {}, [theme])
  
  // Aktif panel değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('activePanel', activePanel)
  }, [activePanel])
  
  // Odaklanmış panel değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('focusedPanel', focusedPanel)
  }, [focusedPanel])
  
  // Gizli paneller değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('hiddenPanels', JSON.stringify(hiddenPanels))
  }, [hiddenPanels])

  // Mobil cihaz kontrolü
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Tema sınıflarını belirle
  const getThemeClasses = () => {
    return 'theme-dark bg-gray-900 text-white transition-colors duration-300'
  }

  // Tema sınıflarını tüm panellere uygula
  const getPanelThemeClasses = () => {
    return 'panel-theme-dark shadow-lg'
  }

  // Panel görünürlüğünü kontrol et
  const shouldShowPanel = (panel: string) => {
    if (focusedPanel === 'all') return !hiddenPanels.includes(panel)
    return focusedPanel === panel
  }

  if (isMobile) {
    return (
      <div className={`min-h-screen ${getThemeClasses()} app-bg`}>
        {/* Mobile Header */}
        <div className="top-nav px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-800 dark:text-white">
              Finansal Analiz
            </h1>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-gray-500">Sembolik</span>
            </div>
          </div>
        </div>

        {/* Mobile Content */}
        <div className="pb-16 min-h-screen">
          {activePanel === 'ai' && (
            <div className="w-full">
              <AIAnalysisPanel getPanelThemeClasses={getPanelThemeClasses} isMobile={isMobile} selectedSymbol={selectedSymbolGlobal} setSelectedSymbol={setSelectedSymbolGlobal} />
            </div>
          )}
          {activePanel === 'main' && (
            <div className="w-full">
              <MainDashboard getPanelThemeClasses={getPanelThemeClasses} onSelectSymbol={setSelectedSymbolGlobal} />
            </div>
          )}
          {activePanel === 'settings' && (
            <div className="w-full">
              <SettingsPanel getPanelThemeClasses={getPanelThemeClasses} />
            </div>
          )}
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="bottom-nav">
          <div className="flex">
            <button
              onClick={() => setActivePanel('ai')}
              className={`flex-1 flex flex-col items-center py-2 px-1 ${
                activePanel === 'ai'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <Brain className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">AI Analiz</span>
            </button>
            <button
              onClick={() => setActivePanel('main')}
              className={`flex-1 flex flex-col items-center py-2 px-1 ${
                activePanel === 'main'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <BarChart3 className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Ana Sayfa</span>
            </button>
            <button
              onClick={() => setActivePanel('settings')}
              className={`flex-1 flex flex-col items-center py-2 px-1 ${
                activePanel === 'settings'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <Menu className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Menü</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${getThemeClasses()} flex app-bg gap-4 md:gap-6 p-4 md:p-6`}>
      {/* Panel Kontrol Butonları */}
      <div className="fixed top-4 right-4 z-50 flex space-x-2">
        <div className="surface p-2 flex space-x-1">
          <button
            onClick={() => {
              console.log('All panels button clicked!')
              setFocusedPanel('all')
            }}
            className={`px-2 py-1 text-xs rounded ${
              focusedPanel === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            Tümü
          </button>
          <button
            onClick={() => {
              console.log('AI panel button clicked!')
              setFocusedPanel('ai')
            }}
            className={`px-2 py-1 text-xs rounded ${
              focusedPanel === 'ai' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            AI
          </button>
          <button
            onClick={() => setFocusedPanel('main')}
            className={`px-2 py-1 text-xs rounded ${
              focusedPanel === 'main' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            Ana
          </button>
          <button
            onClick={() => setFocusedPanel('settings')}
            className={`px-2 py-1 text-xs rounded ${
              focusedPanel === 'settings' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            Ayarlar
          </button>
        </div>
        
        {/* Tema: yalnızca koyu */}
        <div className="surface p-2"><div className="text-xs text-gray-400">Tema: Koyu</div></div>
      </div>

      {/* Paneller */}
      {shouldShowPanel('ai') && <AIAnalysisPanel getPanelThemeClasses={getPanelThemeClasses} isMobile={isMobile} selectedSymbol={selectedSymbolGlobal} setSelectedSymbol={setSelectedSymbolGlobal} />}
      {shouldShowPanel('main') && <MainDashboard getPanelThemeClasses={getPanelThemeClasses} onSelectSymbol={setSelectedSymbolGlobal} />}
      {shouldShowPanel('settings') && <SettingsPanel getPanelThemeClasses={getPanelThemeClasses} />}
    </div>
  )
}
