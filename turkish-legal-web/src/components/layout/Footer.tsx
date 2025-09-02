'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Scale, 
  Github, 
  Twitter, 
  Mail, 
  ExternalLink,
  Heart,
  Shield,
  Book,
  HelpCircle
} from 'lucide-react';

interface FooterSection {
  title: string;
  links: {
    name: string;
    href: string;
    external?: boolean;
  }[];
}

const footerSections: FooterSection[] = [
  {
    title: 'Platform',
    links: [
      { name: 'Ana Sayfa', href: '/' },
      { name: 'Arama', href: '/search' },
      { name: 'Mevzuat', href: '/legislation' },
      { name: 'Kararlar', href: '/decisions' },
      { name: 'Pano', href: '/dashboard' },
    ],
  },
  {
    title: 'Kaynaklar',
    links: [
      { name: 'API Dokümantasyonu', href: '/docs/api' },
      { name: 'Kullanım Kılavuzu', href: '/docs/guide' },
      { name: 'SSS', href: '/faq' },
      { name: 'Örnekler', href: '/examples' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Hukuki',
    links: [
      { name: 'Kullanım Koşulları', href: '/terms' },
      { name: 'Gizlilik Politikası', href: '/privacy' },
      { name: 'Çerez Politikası', href: '/cookies' },
      { name: 'KVKK', href: '/kvkk' },
      { name: 'Sorumluluk Reddi', href: '/disclaimer' },
    ],
  },
  {
    title: 'İletişim',
    links: [
      { name: 'Destek', href: '/support' },
      { name: 'İletişim', href: '/contact' },
      { name: 'Geri Bildirim', href: '/feedback' },
      { name: 'GitHub', href: 'https://github.com/turkish-legal-ai', external: true },
      { name: 'Twitter', href: 'https://twitter.com/turkishlegalai', external: true },
    ],
  },
];

const legalSources = [
  {
    name: 'mevzuat.gov.tr',
    description: 'T.C. Adalet Bakanlığı Mevzuat Bilgi Sistemi',
    href: 'https://mevzuat.gov.tr',
  },
  {
    name: 'kararlarbilgibankasi.anayasa.gov.tr',
    description: 'Anayasa Mahkemesi Kararlar Bilgi Bankası',
    href: 'https://kararlarbilgibankasi.anayasa.gov.tr',
  },
  {
    name: 'bedesten.adalet.gov.tr',
    description: 'Adalet Bakanlığı Bedesten Sistemi',
    href: 'https://bedesten.adalet.gov.tr',
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container-app">
        {/* Legal Sources Banner */}
        <div className="border-b border-gray-800 py-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center justify-center gap-2">
              <Shield size={20} />
              Resmi Veri Kaynakları
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tüm veriler resmi Türkiye Cumhuriyeti kurumlarının açık erişim veri tabanlarından alınmaktadır.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {legalSources.map((source) => (
              <a
                key={source.name}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors group"
              >
                <ExternalLink size={16} className="text-primary-400 group-hover:text-primary-300" />
                <div>
                  <div className="text-white font-medium text-sm">
                    {source.name}
                  </div>
                  <div className="text-gray-400 text-xs mt-0.5">
                    {source.description}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-white font-semibold mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
                        >
                          {link.name}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-gray-400 hover:text-white transition-colors text-sm"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Logo and Description */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary-600 rounded-lg">
                  <Scale size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">
                    Turkish Legal AI
                  </div>
                  <div className="text-gray-400 text-sm">
                    Türk Hukuk Yapay Zeka
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright and Disclaimer */}
            <div className="text-center lg:text-right">
              <div className="text-gray-400 text-sm">
                © {currentYear} Turkish Legal AI. Tüm hakları saklıdır.
              </div>
              <div className="text-gray-500 text-xs mt-1 flex items-center gap-1 justify-center lg:justify-end">
                <Heart size={12} className="text-red-400" />
                Türkiye için geliştirilmiştir
              </div>
            </div>
          </div>

          {/* Important Disclaimer */}
          <div className="mt-8 p-4 bg-gray-800 rounded-lg">
            <div className="flex items-start gap-3">
              <HelpCircle size={20} className="text-amber-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-medium mb-2">
                  Önemli Uyarı
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Bu platform yalnızca bilgi amaçlı kullanım içindir. Hukuki kararlar için mutlaka 
                  uzman bir hukukçuya danışınız. Platform, sağlanan bilgilerin doğruluğu veya 
                  güncelliği konusunda garanti vermez. Kararlar ve mevzuat metinleri resmi kaynaklarından 
                  teyit edilmelidir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}