'use client';

import React, { useState } from 'react';
import { 
  FileText, 
  Calendar, 
  Building2, 
  ExternalLink, 
  Download, 
  BookOpen,
  Heart,
  Share2,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  Search,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Button, Card, CardContent, CardHeader, Badge } from '@/components/ui';
import { CourtSystem } from './SearchForm';

// Types for search results
interface SearchResult {
  id: string;
  title: string;
  court: string;
  chamber?: string;
  date: string;
  summary: string;
  caseNumber?: string;
  decisionNumber?: string;
  documentType: string;
  url?: string;
  relevanceScore?: number;
  highlights?: string[];
  metadata?: Record<string, any>;
}

interface SearchResultsProps {
  results: SearchResult[];
  loading?: boolean;
  error?: string;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onResultClick: (result: SearchResult) => void;
  onFavorite?: (resultId: string) => void;
  onShare?: (result: SearchResult) => void;
  favorites?: string[];
  courtSystem: CourtSystem;
  query: string;
}

type ViewMode = 'list' | 'grid';
type SortOption = 'relevance' | 'date' | 'court';
type SortDirection = 'asc' | 'desc';

export function SearchResults({
  results,
  loading = false,
  error,
  totalCount,
  currentPage,
  totalPages,
  onPageChange,
  onResultClick,
  onFavorite,
  onShare,
  favorites = [],
  courtSystem,
  query,
}: SearchResultsProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600 mx-auto mb-4" />
            <p className="text-gray-600">Arama sonuçları yükleniyor...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center py-8">
              <AlertCircle className="w-12 h-12 text-error-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Arama Hatası
              </h3>
              <p className="text-gray-600 mb-4">
                {error}
              </p>
              <Button variant="outline">
                <Search size={16} />
                Tekrar Dene
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // No results state
  if (!results.length) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sonuç Bulunamadı
              </h3>
              <p className="text-gray-600 mb-4">
                &quot;{query}&quot; için herhangi bir sonuç bulunamadı.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>• Farklı anahtar kelimeler deneyin</p>
                <p>• Daha genel terimler kullanın</p>
                <p>• Farklı mahkeme sistemlerinde arayın</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getCourtTypeFromName = (courtName: string): CourtSystem => {
    if (courtName.toLowerCase().includes('yargıtay')) return 'bedesten';
    if (courtName.toLowerCase().includes('danıştay')) return 'bedesten';
    if (courtName.toLowerCase().includes('anayasa')) return 'anayasa';
    if (courtName.toLowerCase().includes('emsal')) return 'emsal';
    return courtSystem;
  };

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Arama Sonuçları
          </h2>
          <p className="text-sm text-gray-600">
            &quot;{query}&quot; için {totalCount.toLocaleString()} sonuç bulundu
          </p>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-2">
          {/* Sort Options */}
          <select
            value={`${sortBy}-${sortDirection}`}
            onChange={(e) => {
              const [sort, direction] = e.target.value.split('-');
              setSortBy(sort as SortOption);
              setSortDirection(direction as SortDirection);
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="relevance-desc">İlgili Olanlar</option>
            <option value="date-desc">En Yeni</option>
            <option value="date-asc">En Eski</option>
            <option value="court-asc">Mahkeme A-Z</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex border border-gray-300 rounded-lg">
            <button
              onClick={() => setViewMode('list')}
              className={clsx(
                'p-2 rounded-l-lg transition-colors',
                viewMode === 'list'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={clsx(
                'p-2 rounded-r-lg transition-colors border-l border-gray-300',
                viewMode === 'grid'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              <Grid size={16} />
            </button>
          </div>

          {/* Filters Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} />
            Filtreler
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mahkeme Türü
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Tümü</option>
                  <option>Yargıtay</option>
                  <option>Danıştay</option>
                  <option>Anayasa Mahkemesi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tarih Aralığı
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Tüm Zamanlar</option>
                  <option>Son 1 Yıl</option>
                  <option>Son 5 Yıl</option>
                  <option>Son 10 Yıl</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Belge Türü
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Tümü</option>
                  <option>Karar</option>
                  <option>İlamlar</option>
                  <option>Kararnameler</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results List/Grid */}
      <div className={clsx(
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
          : 'space-y-4'
      )}>
        {results.map((result) => (
          <ResultItem
            key={result.id}
            result={result}
            viewMode={viewMode}
            isFavorite={favorites.includes(result.id)}
            onClick={() => onResultClick(result)}
            onFavorite={() => onFavorite?.(result.id)}
            onShare={() => onShare?.(result)}
            courtType={getCourtTypeFromName(result.court)}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Önceki
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => onPageChange(pageNum)}
                  className="w-10"
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Sonraki
          </Button>
        </div>
      )}
    </div>
  );
}

// Individual Result Item Component
interface ResultItemProps {
  result: SearchResult;
  viewMode: ViewMode;
  isFavorite: boolean;
  courtType: CourtSystem;
  onClick: () => void;
  onFavorite: () => void;
  onShare: () => void;
}

function ResultItem({
  result,
  viewMode,
  isFavorite,
  courtType,
  onClick,
  onFavorite,
  onShare,
}: ResultItemProps) {
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy', { locale: tr });
    } catch {
      return dateString;
    }
  };

  return (
    <Card hover className="group">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <button
              onClick={onClick}
              className="block w-full text-left focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                {result.title}
              </h3>
            </button>
          </div>
          
          <div className="flex items-center gap-1 ml-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={onFavorite}
              className={clsx(
                'p-1 rounded hover:bg-gray-100 transition-colors',
                isFavorite ? 'text-red-500' : 'text-gray-400'
              )}
              title={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
            >
              <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            
            <button
              onClick={onShare}
              className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              title="Paylaş"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge courtType={courtType} size="sm">
            {result.court}
          </Badge>
          
          {result.chamber && (
            <Badge variant="default" size="sm">
              {result.chamber}
            </Badge>
          )}
          
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Calendar size={12} />
            {formatDate(result.date)}
          </div>
          
          {result.caseNumber && (
            <span className="text-sm text-gray-500">
              Esas: {result.caseNumber}
            </span>
          )}
        </div>

        {/* Summary */}
        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
          {result.summary}
        </p>

        {/* Highlights */}
        {result.highlights && result.highlights.length > 0 && (
          <div className="mb-3">
            <div className="text-xs font-medium text-gray-700 mb-1">
              Arama Terimleri:
            </div>
            <div className="flex flex-wrap gap-1">
              {result.highlights.slice(0, 3).map((highlight, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
          <Button
            variant="outline"
            size="sm"
            onClick={onClick}
            className="flex-1"
          >
            <FileText size={14} />
            Görüntüle
          </Button>
          
          {result.url && (
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                title="Orijinal kaynağı aç"
              >
                <ExternalLink size={14} />
              </a>
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            title="İndir"
          >
            <Download size={14} />
          </Button>
        </div>

        {/* Relevance Score */}
        {result.relevanceScore && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>İlgi Puanı</span>
              <div className="flex items-center gap-1">
                <div className="w-16 h-1 bg-gray-200 rounded-full">
                  <div 
                    className="h-1 bg-primary-500 rounded-full"
                    style={{ width: `${result.relevanceScore * 100}%` }}
                  />
                </div>
                <span>{Math.round(result.relevanceScore * 100)}%</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}