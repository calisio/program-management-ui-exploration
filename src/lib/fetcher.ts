// Standard API fetcher for SWR
export interface ApiResponse<T> {
  data: T
  message?: string
  total?: number
  page?: number
  pageSize?: number
}

export interface ApiError {
  error: string
  message?: string
  status?: number
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl
  }

  // Generic GET request
  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${this.baseUrl}${endpoint}`, window.location.origin)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value)
      })
    }

    const response = await fetch(url.toString())

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({ error: 'Network error' }))
      throw new Error(errorData.error || `Request failed with status ${response.status}`)
    }

    return response.json()
  }

  // Generic POST request
  async post<T>(endpoint: string, data?: any): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({ error: 'Network error' }))
      throw new Error(errorData.error || `Request failed with status ${response.status}`)
    }

    return response.json()
  }

  // Generic PUT request
  async put<T>(endpoint: string, data?: any): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data ? JSON.stringify(data) : undefined,
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({ error: 'Network error' }))
      throw new Error(errorData.error || `Request failed with status ${response.status}`)
    }

    return response.json()
  }

  // Generic DELETE request
  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({ error: 'Network error' }))
      throw new Error(errorData.error || `Request failed with status ${response.status}`)
    }

    return response.json()
  }
}

// Create singleton instance
export const apiClient = new ApiClient()

// SWR-compatible fetcher functions
export const fetcher = (url: string) => apiClient.get(url)

export const fetcherWithParams = (url: string) => (params: Record<string, string>) =>
  apiClient.get(url, params)