import { http, HttpResponse } from 'msw'

// Simulate realistic network delays (200-500ms)
const getRandomDelay = () => Math.floor(Math.random() * 300) + 200

// System-level API handlers
export const systemHandlers = [
  // Health check endpoint
  http.get('/api/health', async () => {
    await new Promise(resolve => setTimeout(resolve, 50))

    return HttpResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Program Management UI',
      environment: 'development',
    }, { status: 200 })
  }),

  // Application configuration
  http.get('/api/config', async () => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    return HttpResponse.json({
      application: {
        name: 'Program Management Hub',
        version: '0.1.0',
        environment: 'development',
      },
      features: {
        mockData: true,
        roleSwitching: true,
        desktopOnly: true,
      },
      ui: {
        minViewportWidth: 1024,
        sidebarWidth: 200,
        theme: 'unlocked',
      },
    }, { status: 200 })
  }),

  // User role simulation (will be replaced with actual role context)
  http.get('/api/user/role', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const role = request.headers.get('x-user-role') || 'Department Admin'

    return HttpResponse.json({
      role,
      permissions: role === 'Department Admin'
        ? ['view_all_facilities', 'manage_programs', 'manage_users', 'view_reports']
        : ['view_assigned_facility', 'manage_programs', 'view_residents'],
      facility: role === 'Facility Admin' ? 'Facility A' : null,
    }, { status: 200 })
  }),

  // Authentication check
  http.get('/api/auth/check', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const authHeader = request.headers.get('authorization')

    if (!authHeader) {
      return HttpResponse.json(
        { error: 'Unauthorized', message: 'No authorization header provided' },
        { status: 401 }
      )
    }

    // Simulate token validation
    const token = authHeader.replace('Bearer ', '')
    if (token === 'invalid-token') {
      return HttpResponse.json(
        { error: 'Invalid token', message: 'The provided token is invalid or expired' },
        { status: 401 }
      )
    }

    return HttpResponse.json({
      authenticated: true,
      user: {
        id: 1,
        email: 'admin@example.com',
        role: request.headers.get('x-user-role') || 'Department Admin',
      },
    }, { status: 200 })
  }),

  // System metrics
  http.get('/api/system/metrics', async () => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    return HttpResponse.json({
      system: {
        uptime: Math.floor(Math.random() * 86400), // Random uptime in seconds
        memory_usage: Math.floor(Math.random() * 80) + 20, // Random memory usage 20-100%
        cpu_usage: Math.floor(Math.random() * 60) + 10, // Random CPU usage 10-70%
      },
      database: {
        connections: Math.floor(Math.random() * 50) + 10,
        query_time: Math.floor(Math.random() * 100) + 10, // Average query time in ms
      },
    }, { status: 200 })
  }),

  // Error simulation endpoint for testing
  http.get('/api/system/error', async () => {
    await new Promise(resolve => setTimeout(resolve, 100))
    return HttpResponse.json(
      { error: 'Internal server error', message: 'Simulated system error' },
      { status: 500 }
    )
  }),
]