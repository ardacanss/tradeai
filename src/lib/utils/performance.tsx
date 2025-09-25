// Performans optimizasyonu - Lazy loading, code splitting, image optimization

import React, { lazy, Suspense, ComponentType } from 'react'
import { motion } from 'framer-motion'

// Lazy loading wrapper
export const withLazyLoading = <P extends object>(
  Component: ComponentType<P>,
  fallback?: React.ComponentType
) => {
  const LazyComponent = lazy(() => Promise.resolve({ default: Component }))
  
  return (props: P) => (
    <Suspense fallback={fallback ? React.createElement(fallback) : <LoadingSpinner />}>
      <LazyComponent {...(props as any)} />
    </Suspense>
  )
}

// Loading spinner komponenti
const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
)

// Image lazy loading hook
export const useLazyImage = (src: string, placeholder?: string) => {
  const [imageSrc, setImageSrc] = React.useState(placeholder || '')
  const [isLoaded, setIsLoaded] = React.useState(false)
  const [isError, setIsError] = React.useState(false)

  React.useEffect(() => {
    const img = new Image()
    
    img.onload = () => {
      setImageSrc(src)
      setIsLoaded(true)
    }
    
    img.onerror = () => {
      setIsError(true)
    }
    
    img.src = src
  }, [src])

  return { imageSrc, isLoaded, isError }
}

// Lazy image komponenti
export const LazyImage: React.FC<{
  src: string
  alt: string
  placeholder?: string
  className?: string
}> = ({ src, alt, placeholder, className }) => {
  const { imageSrc, isLoaded, isError } = useLazyImage(src, placeholder)

  if (isError) {
    return (
      <div className={`bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${className}`}>
        <span className="text-gray-500 text-sm">Resim yüklenemedi</span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && placeholder && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
      />
    </div>
  )
}

// Virtual scrolling hook
export const useVirtualScroll = <T,>(
  items: T[],
  itemHeight: number,
  containerHeight: number
) => {
  const [scrollTop, setScrollTop] = React.useState(0)
  
  const startIndex = Math.floor(scrollTop / itemHeight)
  const endIndex = Math.min(
    startIndex + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  )
  
  const visibleItems = items.slice(startIndex, endIndex)
  const totalHeight = items.length * itemHeight
  const offsetY = startIndex * itemHeight

  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  }
}

// Debounce hook
export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Throttle hook
export const useThrottle = <T,>(value: T, delay: number): T => {
  const [throttledValue, setThrottledValue] = React.useState<T>(value)
  const lastExecuted = React.useRef<number>(Date.now())

  React.useEffect(() => {
    const now = Date.now()
    
    if (now >= lastExecuted.current + delay) {
      lastExecuted.current = now
      setThrottledValue(value)
    } else {
      const timer = setTimeout(() => {
        lastExecuted.current = Date.now()
        setThrottledValue(value)
      }, delay - (now - lastExecuted.current))

      return () => clearTimeout(timer)
    }
    
    return undefined
  }, [value, delay])

  return throttledValue
}

// Memoization utilities
export const memoize = <T extends (...args: any[]) => any>(
  fn: T,
  getKey?: (...args: Parameters<T>) => string
): T => {
  const cache = new Map<string, ReturnType<T>>()

  return ((...args: Parameters<T>) => {
    const key = getKey ? getKey(...args) : JSON.stringify(args)
    
    if (cache.has(key)) {
      return cache.get(key)
    }
    
    const result = fn(...args)
    cache.set(key, result)
    return result
  }) as T
}

// Performance monitoring
export class PerformanceMonitor {
  private static instance: PerformanceMonitor
  private metrics: Map<string, number[]> = new Map()

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor()
    }
    return PerformanceMonitor.instance
  }

  // Metrik kaydet
  recordMetric(name: string, value: number): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, [])
    }
    
    const values = this.metrics.get(name)!
    values.push(value)
    
    // Son 100 değeri tut
    if (values.length > 100) {
      values.splice(0, values.length - 100)
    }
  }

  // Metrik istatistikleri
  getMetricStats(name: string): {
    count: number
    average: number
    min: number
    max: number
    median: number
  } | null {
    const values = this.metrics.get(name)
    if (!values || values.length === 0) return null

    const sorted = [...values].sort((a, b) => a - b)
    const count = values.length
    const average = values.reduce((a, b) => a + b, 0) / count
    const min = sorted[0] || 0
    const max = sorted[sorted.length - 1] || 0
    const median = sorted[Math.floor(sorted.length / 2)] || 0

    return { count, average, min, max, median }
  }

  // Tüm metrikleri al
  getAllMetrics(): Record<string, any> {
    const result: Record<string, any> = {}
    
    for (const [name, values] of this.metrics.entries()) {
      result[name] = this.getMetricStats(name)
    }
    
    return result
  }

  // Metrikleri temizle
  clearMetrics(): void {
    this.metrics.clear()
  }
}

// Performance hook
export const usePerformance = () => {
  const monitor = PerformanceMonitor.getInstance()

  const recordMetric = (name: string, value: number) => {
    monitor.recordMetric(name, value)
  }

  const getMetricStats = (name: string) => {
    return monitor.getMetricStats(name)
  }

  const getAllMetrics = () => {
    return monitor.getAllMetrics()
  }

  const clearMetrics = () => {
    monitor.clearMetrics()
  }

  return {
    recordMetric,
    getMetricStats,
    getAllMetrics,
    clearMetrics
  }
}

// Bundle analyzer
export const analyzeBundle = () => {
  if (typeof window !== 'undefined') {
    const scripts = Array.from(document.querySelectorAll('script[src]'))
    const stylesheets = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
    
    return {
      scripts: scripts.length,
      stylesheets: stylesheets.length,
      totalSize: scripts.length + stylesheets.length
    }
  }
  return null
}

// Memory usage
export const getMemoryUsage = () => {
  if ('memory' in performance) {
    const memory = (performance as any).memory
    return {
      used: memory.usedJSHeapSize,
      total: memory.totalJSHeapSize,
      limit: memory.jsHeapSizeLimit
    }
  }
  return null
}

// Network performance
export const getNetworkInfo = () => {
  if ('connection' in navigator) {
    const connection = (navigator as any).connection
    return {
      effectiveType: connection.effectiveType,
      downlink: connection.downlink,
      rtt: connection.rtt,
      saveData: connection.saveData
    }
  }
  return null
}
