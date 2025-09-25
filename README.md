# 🚀 Financial Analysis App

Modern finansal analiz web sitesi - AI destekli piyasa analizi ve gerçek zamanlı veriler.

## ✨ Özellikler

### 🎯 **3 Bölümlü Tasarım**
- **Sol Panel**: AI Analiz (Gemini 2.5 Pro)
- **Orta Panel**: Ana Sayfa (Piyasa verileri, haberler)
- **Sağ Panel**: Menü/Ayarlar

### 🤖 **AI Entegrasyonu**
- Gemini 2.5 Pro API (günlük 100 free request)
- Görüntü işleme (grafik analizi)
- Metin analizi (haber analizi)
- Trend tahminleri ve yatırım önerileri

### 📊 **Veri Kaynakları**
- Alpha Vantage (Hisse senedi verileri)
- Yahoo Finance API (Piyasa verileri)
- News API (Finansal haberler)
- CoinGecko (Kripto para verileri)
- FRED API (Ekonomik veriler)

### 📱 **Responsive Tasarım**
- Mobil uyumlu
- PWA desteği
- Touch-friendly interface
- Modern UI/UX

## 🛠️ **Teknolojiler**

- **Frontend**: Next.js 14 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Data Fetching**: TanStack Query

## 🚀 **Kurulum**

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build
npm start
```

## 📁 **Proje Yapısı**

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── MobileLayout.tsx
└── lib/
    ├── api/
    ├── hooks/
    └── utils/
```

## 🔧 **API Konfigürasyonu**

### Gemini 2.5 Pro
```env
GEMINI_API_KEY=your_gemini_api_key
```

### Finansal API'ler
```env
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
NEWS_API_KEY=your_news_api_key
```

## 📱 **Mobil Özellikler**

- Bottom navigation
- Swipe gestures
- Touch-friendly buttons
- Responsive charts
- Offline support (PWA)

## 🎨 **Tasarım Sistemi**

### Renkler
- Primary: Blue (#0ea5e9)
- Success: Green (#10b981)
- Warning: Yellow (#f59e0b)
- Error: Red (#ef4444)
- Dark: Gray scale

### Animasyonlar
- Fade in/out
- Slide transitions
- Hover effects
- Loading states

## 📊 **Özellikler**

### Ana Sayfa
- Real-time piyasa verileri
- Finansal haberler
- Grafik ve çizelgeler
- Kripto para fiyatları
- Ekonomik göstergeler

### AI Analiz
- Piyasa analizi
- Trend tahminleri
- Yatırım önerileri
- Geçmiş analizler
- Görüntü analizi

### Ayarlar
- Kullanıcı profili
- Tema ayarları
- Bildirim ayarları
- API ayarları
- Dil seçimi

## 🔒 **Güvenlik**

- API key'ler environment variables'da
- Rate limiting
- Error handling
- Input validation
- HTTPS only

## 📈 **Performans**

- Lazy loading
- Code splitting
- Image optimization
- Caching strategies
- Bundle optimization

## 🚀 **Gelecek Planları**

- [ ] Mobile app (React Native)
- [ ] Advanced AI features
- [ ] Social trading
- [ ] Portfolio management
- [ ] Real-time notifications

## 📝 **Lisans**

MIT License

---

**Not**: Tüm API'ler ücretsiz sürümler kullanılmaktadır. Rate limitler göz önünde bulundurulmalıdır.
