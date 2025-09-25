'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, 
  Brain, 
  Menu, 
  X,
  Globe,
  Settings,
  History,
  Bell
} from 'lucide-react'

interface MobileLayoutProps {
  children: React.ReactNode
}

export default function MobileLayout({ children }: MobileLayoutProps) {
  const [activeTab, setActiveTab] = useState<'ai' | 'main' | 'settings'>('main')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const tabs = [
    { id: 'ai', label: 'AI Analiz', icon: Brain },
    { id: 'main', label: 'Ana Sayfa', icon: BarChart3 },
    { id: 'settings', label: 'Menü', icon: Menu },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Mobile Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-800 dark:text-white bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Finansal Analiz
          </h1>
          <div className="flex items-center space-x-2 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
            <Globe className="w-4 h-4 text-green-500" />
            <span className="text-xs font-medium text-green-700 dark:text-green-400">Canlı</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="pb-16">
        {children}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg backdrop-blur-lg bg-opacity-90 dark:bg-opacity-90">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex flex-col items-center py-3 px-1 transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 dark:text-blue-400 scale-105'
                    : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-300'
                }`}
              >
                <Icon className={`w-5 h-5 mb-1 ${activeTab === tab.id ? 'animate-pulse' : ''}`} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0.2 }}
              className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-2xl rounded-l-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Menü</h2>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <Settings className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-800 dark:text-white">Ayarlar</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-800 dark:text-white">Bildirimler</span>
                  </button>
                  
                  <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <History className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    <span className="text-gray-800 dark:text-white">Geçmiş</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
