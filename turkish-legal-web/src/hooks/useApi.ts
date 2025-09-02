/**
 * React Query hooks for TurkLawAI API
 * Provides caching, error handling, and loading states
 */

import { useQuery, useMutation, useQueryClient } from 'react-query';
import { 
  turkLawAI,
  YargitaySearchRequest,
  MevzuatSearchRequest,
  ApiResponse,
  YargitaySearchResult,
  MevzuatSearchResult,
  UserProfile,
  HealthStatus
} from '@/lib/api';
import { toast } from 'react-hot-toast';

// Query Keys
export const queryKeys = {
  health: ['health'],
  serviceInfo: ['serviceInfo'],
  userProfile: ['userProfile'],
  yargitaySearch: (params: YargitaySearchRequest) => ['yargitaySearch', params],
  danistaySearch: (params: any) => ['danistaySearch', params],
  mevzuatSearch: (params: MevzuatSearchRequest) => ['mevzuatSearch', params],
  document: (type: string, id: string) => ['document', type, id],
  mevzuatArticleTree: (id: string) => ['mevzuatArticleTree', id],
  mevzuatArticleContent: (mevzuatId: string, maddeId: string) => ['mevzuatArticleContent', mevzuatId, maddeId],
};

// Health and Status Hooks
export const useHealth = () => {
  return useQuery<HealthStatus>(
    queryKeys.health,
    turkLawAI.getHealth,
    {
      staleTime: 30000, // 30 seconds
      refetchInterval: 60000, // 1 minute
      retry: 3,
    }
  );
};

export const useServiceInfo = () => {
  return useQuery(
    queryKeys.serviceInfo,
    turkLawAI.getServiceInfo,
    {
      staleTime: 300000, // 5 minutes
      retry: 2,
    }
  );
};

// User Management Hooks
export const useUserProfile = () => {
  return useQuery<UserProfile>(
    queryKeys.userProfile,
    turkLawAI.getUserProfile,
    {
      staleTime: 60000, // 1 minute
      retry: 1,
      onError: (error: any) => {
        if (error.message?.includes('Authentication required')) {
          // Don't show error toast for auth required - handle in UI
          return;
        }
        toast.error('Failed to load user profile');
      },
    }
  );
};

// Court Decision Search Hooks
export const useYargitaySearch = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse<YargitaySearchResult>, Error, YargitaySearchRequest>(
    turkLawAI.searchYargitay,
    {
      onSuccess: (data) => {
        toast.success(`Found ${data.data.total_count.toLocaleString()} decisions`);
      },
      onError: (error) => {
        toast.error(error.message || 'Search failed');
      },
    }
  );
};

export const useDanistaySearch = () => {
  return useMutation(
    turkLawAI.searchDanistay,
    {
      onSuccess: (data) => {
        toast.success('Search completed successfully');
      },
      onError: (error: any) => {
        toast.error(error.message || 'Search failed');
      },
    }
  );
};

// Document Retrieval Hooks
export const useDocument = (documentType: 'yargitay' | 'danistay' | 'emsal', documentId: string) => {
  return useQuery(
    queryKeys.document(documentType, documentId),
    () => turkLawAI.getDocument(documentType, documentId),
    {
      enabled: !!documentId,
      staleTime: 600000, // 10 minutes - documents don't change often
      retry: 2,
      onError: () => {
        toast.error('Failed to load document');
      },
    }
  );
};

// Turkish Legislation Hooks
export const useMevzuatSearch = () => {
  return useMutation<ApiResponse<MevzuatSearchResult>, Error, MevzuatSearchRequest>(
    turkLawAI.searchMevzuat,
    {
      onSuccess: (data) => {
        toast.success(`Found ${data.data.total_results.toLocaleString()} legislation documents`);
      },
      onError: (error) => {
        toast.error(error.message || 'Legislation search failed');
      },
    }
  );
};

export const useMevzuatArticleTree = (mevzuatId: string) => {
  return useQuery(
    queryKeys.mevzuatArticleTree(mevzuatId),
    () => turkLawAI.getMevzuatArticleTree(mevzuatId),
    {
      enabled: !!mevzuatId,
      staleTime: 3600000, // 1 hour - article structure rarely changes
      retry: 2,
      onError: () => {
        toast.error('Failed to load article tree');
      },
    }
  );
};

export const useMevzuatArticleContent = (mevzuatId: string, maddeId: string) => {
  return useQuery(
    queryKeys.mevzuatArticleContent(mevzuatId, maddeId),
    () => turkLawAI.getMevzuatArticleContent(mevzuatId, maddeId),
    {
      enabled: !!mevzuatId && !!maddeId,
      staleTime: 3600000, // 1 hour - article content rarely changes
      retry: 2,
      onError: () => {
        toast.error('Failed to load article content');
      },
    }
  );
};

// Custom hook for handling authentication state
export const useAuth = () => {
  const { data: userProfile, isLoading, error } = useUserProfile();

  const isAuthenticated = userProfile?.authenticated ?? false;
  const plan = userProfile?.plan ?? 'free';
  const usage = userProfile?.usage;

  return {
    isAuthenticated,
    plan,
    usage,
    userProfile,
    isLoading,
    error,
    hasUsageExceeded: usage ? usage.requests_used >= usage.requests_limit : false,
    usagePercentage: usage ? Math.round((usage.requests_used / usage.requests_limit) * 100) : 0,
  };
};

// Custom hook for search results management
export const useSearchResults = () => {
  const queryClient = useQueryClient();

  const clearAllResults = () => {
    // Clear all search-related queries
    queryClient.removeQueries(['yargitaySearch']);
    queryClient.removeQueries(['danistaySearch']);
    queryClient.removeQueries(['mevzuatSearch']);
  };

  const clearYargitayResults = () => {
    queryClient.removeQueries(['yargitaySearch']);
  };

  const clearMevzuatResults = () => {
    queryClient.removeQueries(['mevzuatSearch']);
  };

  return {
    clearAllResults,
    clearYargitayResults,
    clearMevzuatResults,
  };
};

// Custom hook for API health monitoring
export const useApiHealth = () => {
  const { data: health, isLoading, error } = useHealth();

  const isHealthy = health?.status === 'healthy';
  const services = health?.services;

  return {
    isHealthy,
    services,
    isLoading,
    error,
    yargitayAvailable: services?.yargi_mcp === 'available',
    mevzuatAvailable: services?.mevzuat_mcp === 'available',
    authEnabled: services?.authentication === 'enabled',
  };
};

// Export everything
export {
  turkLawAI as api,
};