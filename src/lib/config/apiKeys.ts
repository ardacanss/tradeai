// API Key Konfigürasyonu
// Bu dosyayı production'da güvenli bir şekilde saklayın

export const API_KEYS = {
  // Alpha Vantage API Key - Ücretsiz: 5 calls/minute, 500 calls/day
  ALPHA_VANTAGE: process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY || 'YOUR_ALPHA_VANTAGE_KEY_HERE',
  
  // News API Key - Ücretsiz: 1000 requests/month
  NEWS_API: process.env.NEXT_PUBLIC_NEWS_API_KEY || 'YOUR_NEWS_API_KEY_HERE',
  
  // Gemini API Key - Ücretsiz: 100 requests/day
  GEMINI: process.env.NEXT_PUBLIC_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE',
  
  // Financial Modeling Prep API Key - Ücretsiz: 250 requests/day
  FINANCIAL_MODELING_PREP: process.env.NEXT_PUBLIC_FINANCIAL_MODELING_PREP_API_KEY || 'YOUR_FMP_KEY_HERE',
  
  // Polygon API Key - Ücretsiz: 5 calls/minute
  POLYGON: process.env.NEXT_PUBLIC_POLYGON_API_KEY || 'YOUR_POLYGON_KEY_HERE'
}

// API Key'lerin geçerli olup olmadığını kontrol et
export const validateAPIKeys = () => {
  const missingKeys = []
  
  if (!API_KEYS.ALPHA_VANTAGE || API_KEYS.ALPHA_VANTAGE === 'YOUR_ALPHA_VANTAGE_KEY_HERE') {
    missingKeys.push('Alpha Vantage')
  }
  
  if (!API_KEYS.NEWS_API || API_KEYS.NEWS_API === 'YOUR_NEWS_API_KEY_HERE') {
    missingKeys.push('News API')
  }
  
  if (!API_KEYS.GEMINI || API_KEYS.GEMINI === 'YOUR_GEMINI_API_KEY_HERE') {
    missingKeys.push('Gemini')
  }
  
  return {
    isValid: missingKeys.length === 0,
    missingKeys
  }
}

// API Key'leri güncelle
export const updateAPIKeys = (keys: Partial<typeof API_KEYS>) => {
  Object.assign(API_KEYS, keys)
}
