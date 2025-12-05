import { http, HttpResponse } from 'msw'

// Mock facilities data (temporary - will be replaced by mock database)
const mockFacilities = [
  {
    id: 1,
    name: 'Facility A',
    type: 'correctional',
    location: 'Location A',
    capacity: 500,
    current_population: 450,
    status: 'active',
  },
  {
    id: 2,
    name: 'Facility B',
    type: 'rehabilitation',
    location: 'Location B',
    capacity: 300,
    current_population: 280,
    status: 'active',
  },
  {
    id: 3,
    name: 'Facility C',
    type: 'correctional',
    location: 'Location C',
    capacity: 400,
    current_population: 375,
    status: 'active',
  },
]

// Simulate realistic network delays (200-500ms)
const getRandomDelay = () => Math.floor(Math.random() * 300) + 200

// Facility API handlers
export const facilitiesHandlers = [
  // Get all facilities
  http.get('/api/facilities', async () => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    return HttpResponse.json({
      data: mockFacilities,
      total: mockFacilities.length,
      page: 1,
      pageSize: 50,
    }, { status: 200 })
  }),

  // Get specific facility
  http.get('/api/facilities/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const facility = mockFacilities.find(f => f.id === Number(id))

    if (!facility) {
      return HttpResponse.json(
        { error: 'Facility not found', message: `No facility exists with ID: ${id}` },
        { status: 404 }
      )
    }

    return HttpResponse.json({ data: facility }, { status: 200 })
  }),

  // Create facility
  http.post('/api/facilities', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    try {
      const body = await request.json() as any

      // Basic validation
      if (!body.name || !body.type || !body.location) {
        return HttpResponse.json(
          {
            error: 'Validation failed',
            message: 'Name, type, and location are required',
            details: {
              name: !body.name ? 'Name is required' : null,
              type: !body.type ? 'Type is required' : null,
              location: !body.location ? 'Location is required' : null,
            }
          },
          { status: 400 }
        )
      }

      const newFacility = {
        id: mockFacilities.length + 1,
        ...body,
        status: 'active',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Facility created successfully',
        data: newFacility
      }, { status: 201 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Update facility
  http.put('/api/facilities/:id', async ({ params, request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const facility = mockFacilities.find(f => f.id === Number(id))

    if (!facility) {
      return HttpResponse.json(
        { error: 'Facility not found', message: `No facility exists with ID: ${id}` },
        { status: 404 }
      )
    }

    try {
      const body = await request.json() as any
      const updatedFacility = {
        ...facility,
        ...body,
        id: Number(id),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Facility updated successfully',
        data: updatedFacility
      }, { status: 200 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Delete facility
  http.delete('/api/facilities/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const facility = mockFacilities.find(f => f.id === Number(id))

    if (!facility) {
      return HttpResponse.json(
        { error: 'Facility not found', message: `No facility exists with ID: ${id}` },
        { status: 404 }
      )
    }

    // Simulate checking if facility has active programs or residents
    if (facility.current_population > 0) {
      return HttpResponse.json(
        {
          error: 'Cannot delete facility',
          message: 'Facility has active residents. Please reassign residents before deletion.',
          current_population: facility.current_population
        },
        { status: 409 }
      )
    }

    return HttpResponse.json({
      message: 'Facility deleted successfully',
      data: { id: Number(id), deleted: true }
    }, { status: 200 })
  }),

  // Simulate occasional server errors
  http.get('/api/facilities/error-test', async () => {
    await new Promise(resolve => setTimeout(resolve, 100))
    return HttpResponse.json(
      { error: 'Internal server error', message: 'Database connection failed' },
      { status: 500 }
    )
  }),
]