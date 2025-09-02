'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Scale, 
  Search, 
  BookOpen, 
  FileText, 
  User,
  Settings,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '@/components/ui';
import { useTheme } from '@/components/providers/ThemeProvider';

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
}

const navigation: NavigationItem[] = [
  {
    name: 'Ana Sayfa',
    href: '/',
    icon: Scale,
    description: 'Ana sayfaya dön'
  },
  {
    name: 'Arama',
    href: '/search',
    icon: Search,
    description: 'Mahkeme kararları ve mevzuat ara'
  },
  {
    name: 'Mevzuat',
    href: '/legislation',
    icon: BookOpen,
    description: 'Türk yasaları ve düzenlemeler'
  },
  {
    name: 'Kararlar',
    href: '/decisions',
    icon: FileText,
    description: 'Mahkeme kararları'
  },
  {
    name: 'Pano',
    href: '/dashboard',
    icon: User,
    description: 'Kişisel pano ve geçmiş'
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const themeOptions = [
    { value: 'light', label: 'Açık Tema', icon: Sun },
    { value: 'dark', label: 'Koyu Tema', icon: Moon },
    { value: 'system', label: 'Sistem', icon: Monitor },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link 
              href="/" 
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-primary-600 rounded-lg">
                <Scale size={24} className="text-white" />
              </div>
              
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">
                  Turkish Legal AI
                </h1>
                <p className="text-sm text-gray-500 -mt-0.5">
                  Türk Hukuk Yapay Zeka
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    active
                      ? 'bg-primary-50 text-primary-700 border border-primary-200'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  )}
                  title={item.description}
                >
                  <Icon size={16} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            {/* Theme Selector */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                className="p-2"
                title="Tema değiştir"
              >
                {resolvedTheme === 'dark' ? (
                  <Moon size={18} />
                ) : (
                  <Sun size={18} />
                )}
              </Button>

              {/* Theme Dropdown */}
              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  {themeOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.value}
                        onClick={() => {
                          setTheme(option.value as any);
                          setThemeMenuOpen(false);
                        }}
                        className={clsx(
                          'w-full flex items-center gap-3 px-4 py-2 text-sm text-left hover:bg-gray-50 transition-colors',
                          theme === option.value && 'bg-primary-50 text-primary-600'
                        )}
                      >
                        <Icon size={16} />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Settings */}
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="p-2 hidden sm:flex"
            >
              <Link href="/settings" title="Ayarlar">
                <Settings size={18} />
              </Link>
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden"
              title="Menüyü aç/kapat"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors',
                      active
                        ? 'bg-primary-50 text-primary-700 border border-primary-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    )}
                  >
                    <Icon size={18} />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {item.description}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </nav>
            
            {/* Mobile Settings */}
            <div className="pt-4 mt-4 border-t border-gray-200">
              <Link
                href="/settings"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <Settings size={18} />
                <div>
                  <div className="font-medium">Ayarlar</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    Uygulama ayarları
                  </div>
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Close theme menu when clicking outside */}
      {themeMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setThemeMenuOpen(false)}
        />
      )}
    </header>
  );
}