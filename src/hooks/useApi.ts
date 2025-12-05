import useSWR, { SWRConfig } from 'swr'
import { fetcher, apiClient, ApiResponse, ApiError } from '@/lib/fetcher'

// Generic hook for GET requests
export function useApi<T>(endpoint: string | null, params?: Record<string, string>) {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<T>, ApiError>(
    endpoint ? [endpoint, params] : null,
    () => endpoint ? apiClient.get(endpoint, params) : Promise.resolve(null),
    {
      suspense: false,
      revalidateOnMount: true,
    }
  )

  return {
    data: data?.data,
    total: data?.total,
    page: data?.page,
    pageSize: data?.pageSize,
    isLoading,
    error,
    mutate,
  }
}

// Hook for paginated data
export function usePaginatedApi<T>(
  endpoint: string,
  page: number = 1,
  pageSize: number = 50,
  filters?: Record<string, string>
) {
  const params = {
    page: page.toString(),
    pageSize: pageSize.toString(),
    ...filters,
  }

  const { data, error, isLoading, mutate } = useSWR<ApiResponse<T[]>, ApiError>(
    [endpoint, params],
    () => apiClient.get(endpoint, params)
  )

  return {
    data: data?.data || [],
    total: data?.total || 0,
    page: data?.page || page,
    pageSize: data?.pageSize || pageSize,
    isLoading,
    error,
    mutate,
  }
}

// Hook for single resource
export function useResource<T>(endpoint: string | null) {
  const { data, error, isLoading, mutate } = useSWR<T, ApiError>(
    endpoint,
    () => endpoint ? apiClient.get(endpoint) : Promise.resolve(null),
    {
      revalidateOnFocus: false,
    }
  )

  return {
    data,
    isLoading,
    error,
    mutate,
  }
}

// Mutation hooks
export function useApiMutation() {
  const create = async <T>(endpoint: string, data: any): Promise<T> => {
    return apiClient.post(endpoint, data)
  }

  const update = async <T>(endpoint: string, data: any): Promise<T> => {
    return apiClient.put(endpoint, data)
  }

  const remove = async <T>(endpoint: string): Promise<T> => {
    return apiClient.delete(endpoint)
  }

  return {
    create,
    update,
    remove,
  }
}

// Health check hook
export function useHealthCheck() {
  const { data, error, isLoading } = useSWR(
    '/api/health',
    fetcher,
    {
      revalidateInterval: 60000, // Check every minute
      errorRetryCount: 1,
    }
  )

  return {
    isHealthy: !error && data,
    isLoading,
    error,
  }
}