import React from 'react';
import { 
  Scale, 
  Search, 
  BookOpen, 
  FileText, 
  Building2, 
  TrendingUp,
  Users,
  Clock,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import Link from 'next/link';
import { Button, Card, CardContent, Badge } from '@/components/ui';

// Stats data
const stats = [
  {
    name: 'Toplam Karar',
    value: '2.5M+',
    description: 'Mahkeme kararı',
    icon: FileText,
    color: 'blue',
  },
  {
    name: 'Mevzuat',
    value: '25K+',
    description: 'Kanun ve düzenleme',
    icon: BookOpen,
    color: 'orange',
  },
  {
    name: 'Mahkeme',
    value: '11',
    description: 'Farklı mahkeme sistemi',
    icon: Building2,
    color: 'green',
  },
  {
    name: 'Günlük Arama',
    value: '1K+',
    description: 'Aktif kullanım',
    icon: TrendingUp,
    color: 'purple',
  },
];

// Features data
const features = [
  {
    name: 'Gelişmiş Arama',
    description: 'Tüm Türk mahkemeleri ve mevzuatta birleşik arama yapın. AI destekli sonuçlar ve filtreleme.',
    icon: Search,
    href: '/search',
  },
  {
    name: 'Mahkeme Kararları',
    description: 'Yargıtay, Danıştay, Anayasa Mahkemesi ve diğer mahkemelerden güncel kararlar.',
    icon: Building2,
    href: '/decisions',
  },
  {
    name: 'Türk Mevzuatı',
    description: 'Kanunlar, yönetmelikler ve tüm düzenlemeler. Madde bazında erişim ve arama.',
    icon: BookOpen,
    href: '/legislation',
  },
  {
    name: 'Kişisel Pano',
    description: 'Arama geçmişiniz, favorileriniz ve kişisel notlarınız için özel alan.',
    icon: Users,
    href: '/dashboard',
  },
];

// Court systems data
const courtSystems = [
  {
    name: 'Yargıtay',
    description: 'Temyiz Mahkemesi - 52 Daire ve Kurul',
    caseCount: '850K+',
    badge: 'yargitay',
  },
  {
    name: 'Danıştay',
    description: 'İdari Yargı - 27 Daire ve Kurul',
    caseCount: '420K+',
    badge: 'danistay',
  },
  {
    name: 'Anayasa Mahkemesi',
    description: 'Bireysel Başvuru ve Norm Denetimi',
    caseCount: '180K+',
    badge: 'anayasa',
  },
  {
    name: 'Türk Mevzuatı',
    description: 'Kanunlar ve Düzenlemeler',
    caseCount: '25K+',
    badge: 'mevzuat',
  },
];

// Recent updates
const recentUpdates = [
  {
    title: 'Yargıtay 9. Hukuk Dairesi - Yeni Kararlar',
    date: '2 saat önce',
    count: 24,
  },
  {
    title: 'Anayasa Mahkemesi - Bireysel Başvuru',
    date: '5 saat önce',
    count: 8,
  },
  {
    title: 'Danıştay - İdari Dava Kararları',
    date: '8 saat önce',
    count: 15,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-blue-50">
        <div className="container-app section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4">
                <Scale size={32} className="text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Turkish Legal AI
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-4 text-balance">
              Türk Hukuk Yapay Zeka Platformu
            </p>
            
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
              Türkiye&apos;nin en kapsamlı hukuki arama platformu. 
              Tüm mahkeme kararları ve mevzuatta yapay zeka destekli arama yapın.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" asChild>
                <Link href="/search">
                  <Search size={20} />
                  Aramaya Başla
                </Link>
              </Button>
              
              <Button variant="outline" size="xl" asChild>
                <Link href="/docs">
                  <BookOpen size={20} />
                  Nasıl Kullanılır?
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>100% Ücretsiz</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>Resmi Veriler</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span>Güncel İçerik</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-app">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.name} className="text-center">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-12 h-12 bg-${stat.color}-100 text-${stat.color}-600 rounded-lg flex items-center justify-center`}>
                        <Icon size={24} />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.description}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-app">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hukuki Araştırmanın Geleceği
            </h2>
            <p className="text-lg text-gray-600 text-pretty">
              Yapay zeka destekli platform ile Türk hukuku alanında 
              en hızlı ve doğru bilgiye ulaşın.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.name} hover>
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg shrink-0">
                        <Icon size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {feature.name}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {feature.description}
                        </p>
                        <Button variant="outline" asChild>
                          <Link href={feature.href}>
                            Keşfet
                            <ArrowRight size={16} />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Court Systems Section */}
      <section className="py-20 bg-white">
        <div className="container-app">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Kapsamlı Veri Kaynakları
            </h2>
            <p className="text-lg text-gray-600 text-pretty">
              Türkiye&apos;nin tüm önemli mahkeme sistemleri ve 
              mevzuat kaynaklarından veri topluyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courtSystems.map((court) => (
              <Card key={court.name} hover className="group">
                <CardContent className="p-6 text-center">
                  <Badge 
                    courtType={court.badge as any}
                    size="lg"
                    className="mb-4"
                  >
                    {court.name}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {court.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {court.description}
                  </p>
                  <div className="text-2xl font-bold text-primary-600">
                    {court.caseCount}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    karar/belge
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Updates Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-app">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Son Güncellemeler
              </h2>
              <Button variant="outline" asChild>
                <Link href="/updates">
                  Tümünü Gör
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentUpdates.map((update, index) => (
                <Card key={index} hover>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-600 rounded-lg shrink-0">
                        <Clock size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                          {update.title}
                        </h3>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">{update.date}</span>
                          <Badge variant="primary" size="sm">
                            +{update.count}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container-app text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Hemen Aramaya Başlayın
            </h2>
            <p className="text-xl text-primary-100 mb-8 text-pretty">
              Milyonlarca mahkeme kararı ve mevzuat metni arasından 
              aradığınızı saniyeler içinde bulun.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" variant="secondary" asChild>
                <Link href="/search">
                  <Search size={20} />
                  Arama Yap
                </Link>
              </Button>
              
              <Button size="xl" variant="ghost" asChild className="text-white border-white hover:bg-white hover:text-primary-600">
                <Link href="/examples">
                  <Star size={20} />
                  Örnek Aramalar
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}