import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: {
    default: 'Turkish Legal AI - Türk Hukuk Yapay Zeka',
    template: '%s | Turkish Legal AI'
  },
  description: 'Türk mahkemeleri ve mevzuat için kapsamlı arama platformu. Yargıtay, Danıştay, Anayasa Mahkemesi kararları ve Türk yasalarında gelişmiş arama yapın.',
  keywords: [
    'türk hukuku',
    'mahkeme kararları', 
    'yargıtay',
    'danıştay',
    'anayasa mahkemesi',
    'türk ceza kanunu',
    'türk medeni kanunu',
    'hukuki arama',
    'yasal araştırma',
    'turkish law',
    'court decisions',
    'legal research'
  ],
  authors: [{ name: 'Turkish Legal AI Team' }],
  creator: 'Turkish Legal AI',
  publisher: 'Turkish Legal AI',
  
  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    alternateLocale: 'en_US',
    url: 'https://turkish-legal-ai.com',
    siteName: 'Turkish Legal AI',
    title: 'Turkish Legal AI - Türk Hukuk Yapay Zeka',
    description: 'Türk mahkemeleri ve mevzuat için kapsamlı arama platformu.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Turkish Legal AI Platform',
      },
    ],
  },
  
  // Twitter
  twitter: {
    card: 'summary_large_image',
    title: 'Turkish Legal AI - Türk Hukuk Yapay Zeka',
    description: 'Türk mahkemeleri ve mevzuat için kapsamlı arama platformu.',
    images: ['/twitter-image.jpg'],
  },
  
  // Additional metadata
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verification
  verification: {
    google: 'your-google-verification-code',
  },
  
  // App specific
  applicationName: 'Turkish Legal AI',
  category: 'Legal Technology',
  classification: 'Legal Research Platform',
  
  // Icons
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  
  // Manifest
  manifest: '/manifest.json',
  
  // Other
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="tr" 
      className={inter.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for API endpoints */}
        <link rel="dns-prefetch" href="//localhost:8001" />
        <link rel="dns-prefetch" href="//mevzuat.gov.tr" />
        
        {/* Viewport meta tag for responsive design */}
        <meta 
          name="viewport" 
          content="width=device-width, initial-scale=1, maximum-scale=5, shrink-to-fit=no" 
        />
        
        {/* Theme color */}
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="msapplication-TileColor" content="#0ea5e9" />
        
        {/* Apple specific */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Turkish Legal AI" />
        
        {/* Microsoft specific */}
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      
      <body 
        className={`${inter.className} min-h-screen bg-gray-50 antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          {/* Skip to main content for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-md z-50"
          >
            Ana içeriğe geç
          </a>
          
          {/* Main App Layout */}
          <div className="flex flex-col min-h-screen">
            {/* Header */}
            <Header />
            
            {/* Main Content */}
            <main id="main-content" className="flex-1 relative">
              {children}
            </main>
            
            {/* Footer */}
            <Footer />
          </div>
          
          {/* Global Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              className: 'turkish-text',
              style: {
                background: '#fff',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '0.75rem',
                padding: '1rem',
                fontSize: '0.875rem',
                fontWeight: '500',
              },
              success: {
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
        
        {/* Performance monitoring script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Basic performance monitoring
              if (typeof window !== 'undefined' && 'performance' in window) {
                window.addEventListener('load', function() {
                  setTimeout(function() {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart + 'ms');
                  }, 0);
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}