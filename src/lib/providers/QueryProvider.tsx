'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'

interface QueryProviderProps {
  children: ReactNode
}

export default function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // 5 saniye sonra tekrar dene
            retry: 3,
            retryDelay: 5000,
            // 5 dakika boyunca fresh data
            staleTime: 5 * 60 * 1000,
            // 10 dakika sonra garbage collection
            gcTime: 10 * 60 * 1000,
            // Network hatası durumunda refetch
            refetchOnWindowFocus: false,
            refetchOnReconnect: true,
          },
          mutations: {
            // Mutation'lar için retry
            retry: 1,
            retryDelay: 2000,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
