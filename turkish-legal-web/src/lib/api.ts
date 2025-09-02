/**
 * TurkLawAI API Client
 * Connects to TurkLawAI MCP Server for Turkish legal search
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';

// Environment configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002';
const JWT_TOKEN = process.env.NEXT_PUBLIC_JWT_TOKEN || null;

// Types
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  user?: {
    plan: string;
    authenticated: boolean;
  };
  meta?: {
    response_time_ms: number;
    timestamp: string;
  };
}

export interface YargitaySearchRequest {
  andKelimeler?: string;
  daire?: string;
  esasYil?: string;
  esasNo?: string;
  kararYil?: string;
  kararNo?: string;
  page_size?: number;
}

export interface YargitayDecision {
  kararNo: string;
  birimYrgKurulDaire: string;
  kararTarihi: string;
  esasNo: string;
  [key: string]: any;
}

export interface YargitaySearchResult {
  results: YargitayDecision[];
  total_count: number;
  current_page: number;
  page_size: number;
  recordsTotal: number;
  recordsFiltered: number;
}

export interface MevzuatSearchRequest {
  mevzuat_adi?: string;
  phrase?: string;
  mevzuat_no?: string;
  resmi_gazete_sayisi?: string;
  mevzuat_turleri?: string; // JSON string
  page_number?: number;
  page_size?: number;
  sort_field?: 'RESMI_GAZETE_TARIHI' | 'KAYIT_TARIHI' | 'MEVZUAT_NUMARASI';
  sort_direction?: 'desc' | 'asc';
}

export interface MevzuatDocument {
  mevzuat_id: string;
  mevzuat_no: string;
  mevzuat_adi: string;
  mevzuat_tur: string;
  resmi_gazete_tarihi: string;
  [key: string]: any;
}

export interface MevzuatSearchResult {
  documents: MevzuatDocument[];
  total_results: number;
  current_page: number;
  page_size: number;
  total_pages: number;
}

export interface UserProfile {
  user_id: string;
  email: string;
  plan: 'free' | 'basic' | 'professional' | 'enterprise';
  authenticated: boolean;
  subscription_status: string;
  usage: {
    requests_used: number;
    requests_limit: number;
    usage_percentage: number;
  };
  rate_limits: {
    requests_per_minute: number;
    requests_per_month: number;
  };
}

export interface HealthStatus {
  status: string;
  timestamp: string;
  services: {
    supabase: string;
    yargi_mcp: string;
    mevzuat_mcp: string;
    authentication: string;
  };
}

// API Client Class
class TurkLawAIApi {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add authentication interceptor
    this.client.interceptors.request.use((config) => {
      if (JWT_TOKEN) {
        config.headers.Authorization = `Bearer ${JWT_TOKEN}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please upgrade your plan or wait.');
        }
        if (error.response?.status === 401) {
          throw new Error('Authentication required. Please log in.');
        }
        throw error;
      }
    );
  }

  // Health and Status
  async getHealth(): Promise<HealthStatus> {
    const response: AxiosResponse<HealthStatus> = await this.client.get('/health');
    return response.data;
  }

  async getServiceInfo() {
    const response = await this.client.get('/');
    return response.data;
  }

  // User Management
  async getUserProfile(): Promise<UserProfile> {
    const response: AxiosResponse<UserProfile> = await this.client.get('/user/profile');
    return response.data;
  }

  // Court Decision Search
  async searchYargitay(params: YargitaySearchRequest): Promise<ApiResponse<YargitaySearchResult>> {
    const response: AxiosResponse<ApiResponse<YargitaySearchResult>> = await this.client.post(
      '/api/search/yargitay',
      params
    );
    return response.data;
  }

  async searchDanistay(params: {
    andKelimeler?: string;
    daire?: string;
    page_size?: number;
  }): Promise<ApiResponse<any>> {
    const response = await this.client.post('/api/search/danistay', params);
    return response.data;
  }

  // Document Retrieval
  async getDocument(documentType: 'yargitay' | 'danistay' | 'emsal', documentId: string) {
    const response = await this.client.get(`/api/document/${documentType}/${documentId}`);
    return response.data;
  }

  // Turkish Legislation
  async searchMevzuat(params: MevzuatSearchRequest): Promise<ApiResponse<MevzuatSearchResult>> {
    const response: AxiosResponse<ApiResponse<MevzuatSearchResult>> = await this.client.post(
      '/api/search/mevzuat',
      params
    );
    return response.data;
  }

  async getMevzuatArticleTree(mevzuatId: string) {
    const response = await this.client.get(`/api/mevzuat/${mevzuatId}/articles`);
    return response.data;
  }

  async getMevzuatArticleContent(mevzuatId: string, maddeId: string) {
    const response = await this.client.get(`/api/mevzuat/${mevzuatId}/article/${maddeId}`);
    return response.data;
  }

  // Utility Methods
  setAuthToken(token: string) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  removeAuthToken() {
    delete this.client.defaults.headers.common['Authorization'];
  }
}

// Create singleton instance
export const turkLawAI = new TurkLawAIApi();

// Helper functions
export const formatResponseTime = (ms: number): string => {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
};

export const formatPlan = (plan: string): string => {
  const planMap: Record<string, string> = {
    free: 'Free',
    basic: 'Basic',
    professional: 'Professional',
    enterprise: 'Enterprise',
  };
  return planMap[plan] || plan;
};

export const formatUsagePercentage = (used: number, limit: number): number => {
  return Math.round((used / limit) * 100);
};

// Export types for use in components
export type {
  ApiResponse,
  YargitaySearchRequest,
  YargitayDecision,
  YargitaySearchResult,
  MevzuatSearchRequest,
  MevzuatDocument,
  MevzuatSearchResult,
  UserProfile,
  HealthStatus,
};