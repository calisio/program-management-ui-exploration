import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import useSWR from 'swr'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'

// Test component for React Router navigation
interface TestPageProps {
  title: string
}

const TestPage: React.FC<TestPageProps> = ({ title }) => {
  return React.createElement('div', { 'data-testid': 'page-title' }, title)
}

const TestLayout: React.FC = () => {
  return React.createElement('div', {}, [
    React.createElement('nav', { key: 'nav' }, [
      React.createElement('a', { key: 'dashboard', href: '/dashboard' }, 'Dashboard'),
      React.createElement('a', { key: 'programs', href: '/programs' }, 'Programs'),
      React.createElement('a', { key: 'classes', href: '/classes' }, 'Classes'),
      React.createElement('a', { key: 'residents', href: '/residents' }, 'Residents'),
      React.createElement('a', { key: 'settings', href: '/settings' }, 'Settings'),
    ]),
    React.createElement('main', { key: 'main' },
      React.createElement(TestPage, { title: 'Main Page' })
    ),
  ])
}

// Mock API test handler
const mockHandlers = [
  http.get('/api/test', () => {
    return HttpResponse.json(
      { message: 'Test API response' },
      { status: 200 }
    )
  }),
]

// Mock fetcher for SWR testing
const mockFetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`)
  }
  return res.json()
})

// Mock SWR hook for testing
const MockSWRComponent: React.FC = () => {
  const { data, error, isLoading } = useSWR('/api/test', mockFetcher)

  if (error) return React.createElement('div', {}, 'Failed to load')
  if (isLoading) return React.createElement('div', {}, 'Loading...')
  return React.createElement('div', { 'data-testid': 'swr-data' }, data?.message)
}

describe('Dependency Configuration Tests', () => {
  // MSW server setup
  const server = setupServer(...mockHandlers)

  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks()
  })

  afterEach(() => {
    // Reset server state after each test
    server.resetHandlers()
  })

  // Test 1: React Router navigation works correctly
  describe('React Router Navigation', () => {
    it('should render initial route correctly', async () => {
      const router = createMemoryRouter([
        {
          path: '/',
          element: React.createElement(TestLayout),
          children: [
            { path: 'dashboard', element: React.createElement(TestPage, { title: 'Dashboard Page' }) },
            { path: 'programs', element: React.createElement(TestPage, { title: 'Programs Page' }) },
            { path: 'classes', element: React.createElement(TestPage, { title: 'Classes Page' }) },
            { path: 'residents', element: React.createElement(TestPage, { title: 'Residents Page' }) },
            { path: 'settings', element: React.createElement(TestPage, { title: 'Settings Page' }) },
          ],
        },
      ], { initialEntries: ['/'] })

      render(React.createElement(RouterProvider, { router }))

      // Verify initial page renders
      expect(screen.getByTestId('page-title')).toHaveTextContent('Main Page')
      expect(screen.getByText('Dashboard')).toBeInTheDocument()
      expect(screen.getByText('Programs')).toBeInTheDocument()
      expect(screen.getByText('Classes')).toBeInTheDocument()
      expect(screen.getByText('Residents')).toBeInTheDocument()
      expect(screen.getByText('Settings')).toBeInTheDocument()
    })

    it('should handle different initial routes', async () => {
      const router = createMemoryRouter([
        {
          path: '/dashboard',
          element: React.createElement(TestPage, { title: 'Dashboard Page' }),
        },
      ], { initialEntries: ['/dashboard'] })

      render(React.createElement(RouterProvider, { router }))

      expect(screen.getByTestId('page-title')).toHaveTextContent('Dashboard Page')
    })

    it('should handle 404 routes gracefully', async () => {
      const router = createMemoryRouter([
        { path: '/', element: React.createElement(TestPage, { title: 'Home' }) },
        { path: '*', element: React.createElement(TestPage, { title: 'Page Not Found' }) },
      ], { initialEntries: ['/non-existent-route'] })

      render(React.createElement(RouterProvider, { router }))

      expect(screen.getByTestId('page-title')).toHaveTextContent('Page Not Found')
    })
  })

  // Test 2: Mock Service Worker (MSW) intercepts requests
  describe('Mock Service Worker (MSW)', () => {
    beforeAll(() => {
      server.listen()
    })

    afterAll(() => {
      server.close()
    })

    it('should intercept API requests correctly', async () => {
      // Test that MSW can intercept fetch requests
      const response = await fetch('/api/test')
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual({ message: 'Test API response' })
    })

    it('should handle API errors correctly', async () => {
      // Override handler for error scenario
      server.use(
        http.get('/api/test', () => {
          return HttpResponse.json(
            { error: 'Not found' },
            { status: 404 }
          )
        })
      )

      const response = await fetch('/api/test')
      expect(response.status).toBe(404)

      const data = await response.json()
      expect(data).toEqual({ error: 'Not found' })
    })

    it('should respect realistic delays', async () => {
      // Override handler to add delay
      server.use(
        http.get('/api/test', async () => {
          await new Promise(resolve => setTimeout(resolve, 100))
          return HttpResponse.json({ message: 'Test API response' })
        })
      )

      const startTime = Date.now()
      await fetch('/api/test')
      const endTime = Date.now()

      // Should take at least 100ms due to delay in handler
      expect(endTime - startTime).toBeGreaterThanOrEqual(100)
    })
  })

  // Test 3: SWR data fetching and caching
  describe('SWR Data Fetching', () => {
    beforeAll(() => {
      server.listen()
    })

    afterAll(() => {
      server.close()
    })

    it('should fetch data successfully', async () => {
      // Mock SWR for testing
      const { SWRConfig } = await import('swr')

      render(
        React.createElement(
          SWRConfig,
          { value: { provider: () => new Map() } },
          React.createElement(MockSWRComponent)
        )
      )

      // Initially shows loading state
      expect(screen.getByText('Loading...')).toBeInTheDocument()

      // Then shows the fetched data
      await waitFor(() => {
        expect(screen.getByTestId('swr-data')).toHaveTextContent('Test API response')
      })
    })

    it('should cache data correctly', async () => {
      const { SWRConfig } = await import('swr')
      const cache = new Map()

      // First fetch
      render(
        React.createElement(
          SWRConfig,
          { value: { provider: () => cache } },
          React.createElement(MockSWRComponent)
        )
      )

      await waitFor(() => {
        expect(screen.getByTestId('swr-data')).toHaveTextContent('Test API response')
      })

      // Second component should use cached data immediately
      const TestComponent2: React.FC = () => {
        const { data, isLoading } = useSWR('/api/test', mockFetcher)
        return React.createElement('div', {},
          isLoading
            ? React.createElement('div', { key: 'loading' }, 'Loading from network...')
            : React.createElement('div', { 'data-testid': 'swr-data-2', key: 'data' }, data?.message)
        )
      }

      render(
        React.createElement(
          SWRConfig,
          { value: { provider: () => cache } },
          React.createElement(TestComponent2)
        )
      )

      // Should show data immediately from cache (no loading state)
      expect(screen.getByTestId('swr-data-2')).toHaveTextContent('Test API response')
      expect(screen.queryByText('Loading from network...')).not.toBeInTheDocument()
    })

    it('should handle errors gracefully', async () => {
      const { SWRConfig } = await import('swr')

      // Override handler to return error
      server.use(
        http.get('/api/test', () => {
          return HttpResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
          )
        })
      )

      const ErrorTestComponent: React.FC = () => {
        const { data, error } = useSWR('/api/test', mockFetcher)

        if (error) return React.createElement('div', { 'data-testid': 'swr-error' }, 'Error occurred')
        return React.createElement('div', { 'data-testid': 'swr-data' }, data?.message)
      }

      render(
        React.createElement(
          SWRConfig,
          { value: { provider: () => new Map() } },
          React.createElement(ErrorTestComponent)
        )
      )

      await waitFor(() => {
        expect(screen.getByTestId('swr-error')).toBeInTheDocument()
      })
    })
  })
})