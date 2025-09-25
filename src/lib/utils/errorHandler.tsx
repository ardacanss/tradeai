// Gelişmiş hata yönetimi sistemi
import React from 'react'

export interface ErrorInfo {
  code: string
  message: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  timestamp: number
  context?: any
}

export interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
  errorInfo?: any
}

export class ErrorHandler {
  private static instance: ErrorHandler
  private errors: ErrorInfo[] = []
  private maxErrors = 100

  static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler()
    }
    return ErrorHandler.instance
  }

  // Hata kaydet
  logError(error: Error, context?: any): void {
    const errorInfo: ErrorInfo = {
      code: this.getErrorCode(error),
      message: error.message,
      severity: this.getSeverity(error),
      timestamp: Date.now(),
      context
    }

    this.errors.push(errorInfo)
    
    // Maksimum hata sayısını aş
    if (this.errors.length > this.maxErrors) {
      this.errors = this.errors.slice(-this.maxErrors)
    }

    // Console'a log
    console.error('Error logged:', errorInfo)
  }

  // Hata kodunu belirle
  private getErrorCode(error: Error): string {
    if (error.message.includes('rate limit')) return 'RATE_LIMIT'
    if (error.message.includes('API key')) return 'INVALID_API_KEY'
    if (error.message.includes('network')) return 'NETWORK_ERROR'
    if (error.message.includes('timeout')) return 'TIMEOUT'
    if (error.message.includes('CORS')) return 'CORS_ERROR'
    return 'UNKNOWN_ERROR'
  }

  // Hata şiddetini belirle
  private getSeverity(error: Error): 'low' | 'medium' | 'high' | 'critical' {
    if (error.message.includes('rate limit')) return 'medium'
    if (error.message.includes('API key')) return 'high'
    if (error.message.includes('network')) return 'high'
    if (error.message.includes('timeout')) return 'medium'
    if (error.message.includes('CORS')) return 'high'
    return 'low'
  }

  // Kullanıcı dostu hata mesajı
  getUserFriendlyMessage(error: Error): string {
    const code = this.getErrorCode(error)
    
    switch (code) {
      case 'RATE_LIMIT':
        return 'API limit aşıldı. Lütfen birkaç dakika sonra tekrar deneyin.'
      case 'INVALID_API_KEY':
        return 'API anahtarı geçersiz. Lütfen ayarları kontrol edin.'
      case 'NETWORK_ERROR':
        return 'Ağ bağlantısı hatası. İnternet bağlantınızı kontrol edin.'
      case 'TIMEOUT':
        return 'İstek zaman aşımına uğradı. Lütfen tekrar deneyin.'
      case 'CORS_ERROR':
        return 'Tarayıcı güvenlik hatası. Lütfen sayfayı yenileyin.'
      default:
        return 'Beklenmeyen bir hata oluştu. Lütfen sayfayı yenileyin.'
    }
  }

  // Hata geçmişini al
  getErrors(): ErrorInfo[] {
    return [...this.errors]
  }

  // Hataları temizle
  clearErrors(): void {
    this.errors = []
  }

  // Son hataları al
  getRecentErrors(count: number = 10): ErrorInfo[] {
    return this.errors.slice(-count)
  }

  // Hata istatistikleri
  getErrorStats(): {
    total: number
    bySeverity: Record<string, number>
    byCode: Record<string, number>
  } {
    const stats = {
      total: this.errors.length,
      bySeverity: {} as Record<string, number>,
      byCode: {} as Record<string, number>
    }

    this.errors.forEach(error => {
      stats.bySeverity[error.severity] = (stats.bySeverity[error.severity] || 0) + 1
      stats.byCode[error.code] = (stats.byCode[error.code] || 0) + 1
    })

    return stats
  }
}

// API hata yönetimi
export class APIErrorHandler {
  private static instance: APIErrorHandler
  private retryCounts: Map<string, number> = new Map()
  private readonly MAX_RETRIES = 3

  static getInstance(): APIErrorHandler {
    if (!APIErrorHandler.instance) {
      APIErrorHandler.instance = new APIErrorHandler()
    }
    return APIErrorHandler.instance
  }

  // API isteği ile hata yönetimi
  async handleAPICall<T>(
    apiCall: () => Promise<T>,
    errorContext: string,
    retryDelay: number = 1000
  ): Promise<T> {
    const errorHandler = ErrorHandler.getInstance()
    let lastError: Error

    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        const result = await apiCall()
        
        // Başarılı ise retry count'u sıfırla
        this.retryCounts.delete(errorContext)
        return result
      } catch (error) {
        lastError = error as Error
        
        // Hata kaydet
        errorHandler.logError(lastError, {
          context: errorContext,
          attempt,
          maxRetries: this.MAX_RETRIES
        })

        // Son deneme ise hata fırlat
        if (attempt === this.MAX_RETRIES) {
          throw lastError
        }

        // Retry delay
        await new Promise(resolve => setTimeout(resolve, retryDelay * attempt))
      }
    }

    throw lastError!
  }

  // Retry count'u al
  getRetryCount(context: string): number {
    return this.retryCounts.get(context) || 0
  }

  // Retry count'u sıfırla
  resetRetryCount(context: string): void {
    this.retryCounts.delete(context)
  }
}

// React Error Boundary
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ComponentType<{ error: Error }> },
  ErrorBoundaryState
> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    const errorHandler = ErrorHandler.getInstance()
    errorHandler.logError(error, { errorInfo })
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback
      return React.createElement(FallbackComponent, { error: this.state.error! })
    }

    return this.props.children
  }
}

// Varsayılan hata fallback komponenti
const DefaultErrorFallback: React.FC<{ error: Error }> = ({ error }) => {
  const errorHandler = ErrorHandler.getInstance()
  const message = errorHandler.getUserFriendlyMessage(error)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Bir Hata Oluştu
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {message}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Sayfayı Yenile
          </button>
        </div>
      </div>
    </div>
  )
}

// Hata yönetimi hook'u
export const useErrorHandler = () => {
  const errorHandler = ErrorHandler.getInstance()
  const apiErrorHandler = APIErrorHandler.getInstance()

  const handleError = (error: Error, context?: any) => {
    errorHandler.logError(error, context)
  }

  const getUserFriendlyMessage = (error: Error) => {
    return errorHandler.getUserFriendlyMessage(error)
  }

  const handleAPICall = async <T,>(
    apiCall: () => Promise<T>,
    context: string,
    retryDelay?: number
  ) => {
    return apiErrorHandler.handleAPICall(apiCall, context, retryDelay)
  }

  const getErrorStats = () => {
    return errorHandler.getErrorStats()
  }

  const clearErrors = () => {
    errorHandler.clearErrors()
  }

  return {
    handleError,
    getUserFriendlyMessage,
    handleAPICall,
    getErrorStats,
    clearErrors
  }
}
