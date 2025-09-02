'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useYargitaySearch, useMevzuatSearch, useApiHealth, useAuth } from '@/hooks/useApi';
import { 
  Search, 
  Filter, 
  Calendar, 
  Building2, 
  FileText, 
  ChevronDown,
  Info,
  BookOpen,
  Scale,
  AlertCircle
} from 'lucide-react';
import { Button, Card, CardContent, Input, Badge } from '@/components/ui';
import Select from 'react-select';
import { clsx } from 'clsx';

// Court system types (updated for TurkLawAI API)
export type CourtSystem = 
  | 'yargitay' 
  | 'danistay' 
  | 'mevzuat';

// Search form schema
const searchSchema = z.object({
  query: z.string().min(2, 'Arama terimi en az 2 karakter olmalıdır'),
  courtSystem: z.string(),
  dateRange: z.object({
    start: z.string().optional(),
    end: z.string().optional(),
  }).optional(),
  filters: z.record(z.any()).optional(),
});

type SearchFormData = z.infer<typeof searchSchema>;

interface SearchFormProps {
  onSearch: (data: SearchFormData) => void;
  loading?: boolean;
  defaultValues?: Partial<SearchFormData>;
}

// Court system configurations (updated for TurkLawAI API)
const courtSystems = {
  yargitay: {
    name: 'Yargıtay',
    description: 'Yargıtay kararları - 192,289+ karar erişilebilir',
    icon: Scale,
    color: 'blue',
    filters: {
      chambers: {
        label: 'Daire/Kurul',
        options: [
          { value: '', label: 'Tümü' },
          { value: '1. Hukuk Dairesi', label: '1. Hukuk Dairesi' },
          { value: '2. Hukuk Dairesi', label: '2. Hukuk Dairesi' },
          { value: '3. Hukuk Dairesi', label: '3. Hukuk Dairesi' },
          { value: '4. Hukuk Dairesi', label: '4. Hukuk Dairesi' },
          { value: '5. Hukuk Dairesi', label: '5. Hukuk Dairesi' },
          { value: '1. Ceza Dairesi', label: '1. Ceza Dairesi' },
          { value: '2. Ceza Dairesi', label: '2. Ceza Dairesi' },
          { value: 'Hukuk Genel Kurulu', label: 'Hukuk Genel Kurulu' },
          { value: 'Ceza Genel Kurulu', label: 'Ceza Genel Kurulu' },
        ]
      },
      caseNumbers: {
        label: 'Dava Numaraları',
        type: 'custom'
      }
    }
  },
  danistay: {
    name: 'Danıştay',
    description: 'Danıştay kararları - İdari yargı kararları',
    icon: Building2,
    color: 'red',
    filters: {
      chambers: {
        label: 'Daire',
        options: [
          { value: '', label: 'Tümü' },
          { value: '1. Daire', label: '1. Daire' },
          { value: '2. Daire', label: '2. Daire' },
          { value: '3. Daire', label: '3. Daire' },
          { value: '4. Daire', label: '4. Daire' },
          { value: '5. Daire', label: '5. Daire' },
          { value: '6. Daire', label: '6. Daire' },
          { value: 'İdari Dava Daireleri Kurulu', label: 'İdari Dava Daireleri Kurulu' },
          { value: 'Vergi Dava Daireleri Kurulu', label: 'Vergi Dava Daireleri Kurulu' },
        ]
      }
    }
  },
  mevzuat: {
    name: 'Türk Mevzuatı',
    description: 'Kanunlar ve yönetmelikler - 19,706+ mevzuat belgesi',
    icon: BookOpen,
    color: 'orange',
    filters: {
      legislationTypes: {
        label: 'Mevzuat Türleri',
        options: [
          { value: 'KANUN', label: 'Kanun' },
          { value: 'CB_KARARNAME', label: 'Cumhurbaşkanlığı Kararnamesi' },
          { value: 'YONETMELIK', label: 'Yönetmelik' },
          { value: 'CB_YONETMELIK', label: 'CB Yönetmeliği' },
          { value: 'CB_KARAR', label: 'CB Kararı' },
          { value: 'CB_GENELGE', label: 'CB Genelgesi' },
          { value: 'KHK', label: 'Kanun Hükmünde Kararname' },
          { value: 'TUZUK', label: 'Tüzük' },
          { value: 'TEBLIGLER', label: 'Tebliğler' },
        ]
      },
      searchType: {
        label: 'Arama Türü',
        options: [
          { value: 'title', label: 'Başlık (Mevzuat Adı)' },
          { value: 'number', label: 'Mevzuat Numarası' },
          { value: 'fulltext', label: 'Tam Metin' },
        ]
      },
      sortBy: {
        label: 'Sıralama',
        options: [
          { value: 'RESMI_GAZETE_TARIHI', label: 'Resmi Gazete Tarihi' },
          { value: 'KAYIT_TARIHI', label: 'Kayıt Tarihi' },
          { value: 'MEVZUAT_NUMARASI', label: 'Mevzuat Numarası' },
        ]
      }
    }
  }
};

export function SearchForm({ onSearch, loading = false, defaultValues }: SearchFormProps) {
  const [selectedSystem, setSelectedSystem] = useState<CourtSystem>('yargitay');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // API hooks
  const yargitaySearch = useYargitaySearch();
  const mevzuatSearch = useMevzuatSearch();
  const { isHealthy, services } = useApiHealth();
  const { isAuthenticated, plan, usage, hasUsageExceeded } = useAuth();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      query: '',
      courtSystem: selectedSystem,
      ...defaultValues,
    },
    mode: 'onChange',
  });

  const currentSystem = courtSystems[selectedSystem];

  const onSubmit = async (data: SearchFormData) => {
    // Check usage limits first
    if (hasUsageExceeded) {
      alert('Aylık kullanım limitinizi aştınız. Lütfen planınızı yükseltin.');
      return;
    }

    try {
      if (selectedSystem === 'yargitay') {
        const searchParams = {
          andKelimeler: data.query,
          daire: data.filters?.chambers || '',
          esasYil: data.filters?.esasYil || '',
          esasNo: data.filters?.esasNo || '',
          kararYil: data.filters?.kararYil || '',
          kararNo: data.filters?.kararNo || '',
          page_size: 10,
        };
        
        const result = await yargitaySearch.mutateAsync(searchParams);
        onSearch({ ...data, courtSystem: selectedSystem, results: result });
        
      } else if (selectedSystem === 'mevzuat') {
        const searchType = data.filters?.searchType;
        const searchParams = {
          ...(searchType === 'title' && { mevzuat_adi: data.query }),
          ...(searchType === 'number' && { mevzuat_no: data.query }),
          ...(searchType === 'fulltext' && { phrase: data.query }),
          mevzuat_turleri: data.filters?.legislationTypes ? 
            JSON.stringify(data.filters.legislationTypes.map((t: any) => t.value)) : 
            undefined,
          page_size: 10,
          sort_field: data.filters?.sortBy || 'RESMI_GAZETE_TARIHI',
          sort_direction: 'desc',
        };
        
        const result = await mevzuatSearch.mutateAsync(searchParams);
        onSearch({ ...data, courtSystem: selectedSystem, results: result });
        
      } else if (selectedSystem === 'danistay') {
        // Danıştay search - using fallback for now
        const searchParams = {
          andKelimeler: data.query,
          daire: data.filters?.chambers || '',
          page_size: 10,
        };
        
        // For now, just call the original onSearch
        onSearch({ ...data, courtSystem: selectedSystem });
      }
      
    } catch (error) {
      console.error('Search error:', error);
      // Error handling is done in the hooks
    }
  };

  const handleSystemChange = (system: CourtSystem) => {
    setSelectedSystem(system);
    reset({ query: watch('query'), courtSystem: system });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Court System Selector */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Arama Sistemi Seçin
            </h2>
            <p className="text-sm text-gray-600">
              Hangi veri tabanında arama yapmak istediğinizi seçin
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {Object.entries(courtSystems).map(([key, system]) => {
              const Icon = system.icon;
              const isSelected = selectedSystem === key;
              
              return (
                <button
                  key={key}
                  onClick={() => handleSystemChange(key as CourtSystem)}
                  className={clsx(
                    'p-4 rounded-lg border-2 transition-all text-left',
                    isSelected
                      ? `border-${system.color}-500 bg-${system.color}-50`
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Icon 
                      size={20} 
                      className={clsx(
                        isSelected ? `text-${system.color}-600` : 'text-gray-500'
                      )} 
                    />
                    <div className="min-w-0 flex-1">
                      <div 
                        className={clsx(
                          'font-medium text-sm',
                          isSelected ? `text-${system.color}-900` : 'text-gray-900'
                        )}
                      >
                        {system.name}
                      </div>
                      <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {system.description}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Search Form */}
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Main Search Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Arama Terimi
              </label>
              <div className="relative">
                <Input
                  {...register('query')}
                  leftIcon={Search}
                  placeholder={`${currentSystem.name} içinde ara...`}
                  error={errors.query?.message}
                  className="pr-24"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <Badge courtType={selectedSystem} size="sm">
                    {currentSystem.name}
                  </Badge>
                </div>
              </div>
              
              {errors.query && (
                <p className="mt-1 text-sm text-error-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.query.message}
                </p>
              )}
            </div>

            {/* Advanced Filters Toggle */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 transition-colors"
              >
                <Filter size={16} />
                Gelişmiş Filtreler
                <ChevronDown 
                  size={16} 
                  className={clsx(
                    'transition-transform',
                    showAdvanced && 'rotate-180'
                  )} 
                />
              </button>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Info size={16} />
                <span>{currentSystem.description}</span>
              </div>
            </div>

            {/* Advanced Filters */}
            {showAdvanced && (
              <div className="space-y-4 pt-4 border-t border-gray-200">
                {/* Date Range */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Başlangıç Tarihi
                    </label>
                    <Input
                      type="date"
                      {...register('dateRange.start')}
                      leftIcon={Calendar}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bitiş Tarihi
                    </label>
                    <Input
                      type="date"
                      {...register('dateRange.end')}
                      leftIcon={Calendar}
                    />
                  </div>
                </div>

                {/* System-specific Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(currentSystem.filters || {}).map(([key, filter]) => {
                    // Custom case number fields for Yargıtay
                    if (selectedSystem === 'yargitay' && key === 'caseNumbers') {
                      return (
                        <div key={key} className="sm:col-span-2 space-y-3">
                          <h5 className="font-medium text-gray-700">Dava Numaraları (İsteğe Bağlı)</h5>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Esas Yılı</label>
                              <Input {...register('filters.esasYil')} placeholder="2024" />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Esas No</label>
                              <Input {...register('filters.esasNo')} placeholder="1234" />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Karar Yılı</label>
                              <Input {...register('filters.kararYil')} placeholder="2024" />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Karar No</label>
                              <Input {...register('filters.kararNo')} placeholder="5678" />
                            </div>
                          </div>
                        </div>
                      );
                    }

                    // Regular select filters
                    return (
                      <div key={key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {filter.label}
                        </label>
                        <Controller
                          name={`filters.${key}` as any}
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              isMulti={key === 'legislationTypes'}
                              options={filter.options}
                              placeholder={`${filter.label} seçin...`}
                              className="text-sm"
                              classNamePrefix="react-select"
                              styles={{
                                control: (base) => ({
                                  ...base,
                                  minHeight: '40px',
                                  borderColor: '#d1d5db',
                                  '&:hover': {
                                    borderColor: '#9ca3af',
                                  },
                                }),
                              }}
                            />
                          )}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex items-center gap-4">
              <Button
                type="submit"
                loading={loading || yargitaySearch.isLoading || mevzuatSearch.isLoading}
                disabled={!isValid || !isHealthy || hasUsageExceeded}
                size="lg"
                className="flex-1 sm:flex-none sm:px-8"
              >
                <Search size={18} />
                Ara
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => reset()}
                disabled={loading || yargitaySearch.isLoading || mevzuatSearch.isLoading}
              >
                Temizle
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* System Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-medium text-blue-900 mb-1">
              {currentSystem.name} Hakkında
            </h4>
            <div className="space-y-2">
              <p className="text-blue-800 text-sm leading-relaxed">
                {selectedSystem === 'yargitay' && 
                  'Yargıtay kararlarında arama yapabilirsiniz. 192,289+ karar erişilebilir. Daire seçimi yaparak aramanızı daraltabilir, esas ve karar numaralarıyla spesifik kararlara ulaşabilirsiniz.'
                }
                {selectedSystem === 'danistay' && 
                  'Danıştay (Şura-yı Devlet) kararlarında arama yapabilirsiniz. İdari yargı kararları, vergi davaları ve idari işlemler hakkında detaylı bilgi bulabilirsiniz.'
                }
                {selectedSystem === 'mevzuat' && 
                  'Türkiye Cumhuriyeti\'nin tüm mevzuatında arama yapabilirsiniz. 19,706+ mevzuat belgesi erişilebilir. Kanunlar, yönetmelikler ve düzenlemelerde madde bazında içerik erişimi mevcuttur.'
                }
              </p>
              
              {/* API Health Status */}
              <div className="flex items-center gap-2 text-xs">
                <div className={`w-2 h-2 rounded-full ${{
                  yargitay: services?.yargi_mcp === 'available' ? 'bg-green-500' : 'bg-yellow-500',
                  danistay: services?.yargi_mcp === 'available' ? 'bg-green-500' : 'bg-yellow-500', 
                  mevzuat: services?.mevzuat_mcp === 'available' ? 'bg-green-500' : 'bg-yellow-500'
                }[selectedSystem]}`} />
                <span className="text-blue-700">
                  API Durumu: {services?.[selectedSystem === 'mevzuat' ? 'mevzuat_mcp' : 'yargi_mcp'] === 'available' ? 'Aktif' : 'Sınırlı'}
                </span>
                
                {/* Usage Info */}
                {usage && (
                  <>
                    <span className="text-blue-600">•</span>
                    <span className="text-blue-700">
                      Plan: {plan.charAt(0).toUpperCase() + plan.slice(1)} 
                      ({usage.requests_used}/{usage.requests_limit})
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}