import useSWR, { SWRConfiguration } from 'swr'

// Generic API fetcher with error handling
export const fetcher = async (url: string): Promise<any> => {
  const response = await fetch(url)

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// SWR configuration with MSW integration
export const swrConfig: SWRConfiguration = {
  fetcher,
  // Revalidate on focus (development-friendly)
  revalidateOnFocus: process.env.NODE_ENV === 'development',
  // Revalidate on network reconnect
  revalidateOnReconnect: true,
  // Error retry configuration
  errorRetryCount: 3,
  errorRetryInterval: 5000,
  // Dedupe identical requests
  dedupingInterval: 2000,
  // Focus throttling to avoid excessive refetches
  focusThrottleInterval: 5000,
  // Loading timeout
  loadingTimeout: 30000,
  // Error handling middleware
  onError: (error, key) => {
    console.error(`SWR Error for ${key}:`, error)
  },
  // Success handling
  onSuccess: (data, key) => {
    console.log(`SWR Success for ${key}:`, data)
  },
}