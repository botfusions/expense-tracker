# Harcama Takip Uygulaması

Kişisel harcamalarınızı takip etmek için basit ve kullanışlı bir Next.js uygulaması.

## 🚀 Özellikler

- ✅ Harcama ekleme (tutar, tarih, kategori, açıklama)
- ✅ Harcamaları görüntüleme (tutara göre sıralı, ilk 10)
- ✅ Harcama silme
- ✅ Aylık toplam hesaplama
- ✅ Kategori yönetimi (ekleme, düzenleme, silme)
- ✅ Local Storage ile veri saklama
- ✅ Responsive tasarım

## 📋 Teknoloji Stack

- **Framework**: Next.js 15 (App Router)
- **Dil**: TypeScript 5.x (strict mode)
- **Styling**: Tailwind CSS
- **Test**: Vitest + React Testing Library
- **Veri**: Browser Local Storage

## 🛠️ Kurulum

### Gereksinimler

- Node.js 18+
- npm 9+

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Tarayıcıda aç
# http://localhost:3000
```

## 🧪 Test

```bash
# Tüm testleri çalıştır
npm test

# Test coverage
npm test -- --coverage

# Spesifik test dosyası
npm test tests/server/services/expenseService.test.ts
```

**Test Coverage**: 36 test ✅ (Backend services + Integration scenarios)

## 📦 Production Build

```bash
# Production build
npm run build

# Production sunucusu
npm run start
```

## 🚀 Deployment

### Vercel (Önerilen)

```bash
# Vercel CLI yükle
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build command: npm run build
# Publish directory: .next
```

### Diğer Platformlar

Next.js App Router destekleyen herhangi bir platform:
- Railway
- Render
- AWS Amplify
- Google Cloud Run

## 📖 Kullanım

### Harcama Ekleme

1. "Yeni Harcama Ekle" formunu doldurun
2. Tutar, tarih, kategori ve açıklama girin
3. "Kaydet" butonuna tıklayın

### Kategori Yönetimi

1. "Kategori Yönetimi" bölümünden yeni kategori ekleyin
2. Mevcut kategorileri düzenleyin veya silin
3. Not: Harcaması olan kategoriler silinemez

### Veri Saklama

- Tüm veriler tarayıcının Local Storage'ında saklanır
- Veriler cihaza özeldir (senkronizasyon yok)
- Tarayıcı geçmişi temizlenirse veriler silinir

## 🏗️ Proje Yapısı

```
src/
├── app/
│   ├── layout.tsx              # Root layout (metadata)
│   ├── page.tsx                # Dashboard (Server Component)
│   ├── error.tsx               # Error boundary
│   ├── loading.tsx             # Loading state
│   ├── components/             # Client Components
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseList.tsx
│   │   └── CategoryManager.tsx
│   └── actions/                # Server Actions
│       ├── expenses.ts
│       └── categories.ts
├── server/
│   ├── services/               # Business logic
│   │   ├── expenseService.ts
│   │   └── categoryService.ts
│   └── storage/                # Storage abstraction
│       └── localStorage.ts
├── models/                     # TypeScript interfaces
│   ├── Expense.ts
│   └── Category.ts
└── lib/                        # Utilities
    ├── dateUtils.ts
    └── validation.ts

tests/
├── server/                     # Backend tests
│   ├── services/
│   └── storage/
└── integration/                # Integration tests (5 scenarios)
    ├── quickstart-scenario-1.test.tsx
    ├── quickstart-scenario-2.test.tsx
    ├── quickstart-scenario-3.test.tsx
    ├── quickstart-scenario-4.test.tsx
    └── quickstart-scenario-5.test.tsx
```

## 🔧 Geliştirme

### Yeni Özellik Ekleme

1. `src/models/` - Veri modelini tanımla
2. `src/server/services/` - Business logic ekle
3. `tests/server/services/` - Test yaz (TDD)
4. `src/app/actions/` - Server Action oluştur
5. `src/app/components/` - UI bileşeni ekle

### Test-Driven Development (TDD)

```bash
# 1. Test yaz (başarısız)
npm test tests/server/services/myService.test.ts

# 2. Implementasyon yap
# src/server/services/myService.ts

# 3. Testi geçir
npm test tests/server/services/myService.test.ts
```

## 🐛 Bilinen Sınırlamalar

- Local Storage 5-10MB limit
- Cihazlar arası senkronizasyon yok
- Offline çalışma yok (MVP)
- Tek kullanıcı (auth yok)

## 📝 Lisans

MIT

## 👤 Geliştirici

Speckit Framework ile geliştirilmiştir.

---

**Son Güncelleme**: 2025-10-02
**Versiyon**: 1.0.0 (MVP)
