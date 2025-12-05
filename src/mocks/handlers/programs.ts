import { http, HttpResponse } from 'msw'

// Mock programs data (temporary - will be replaced by mock database)
const mockPrograms = [
  {
    id: 1,
    name: 'Basic Education',
    type: 'Educational',
    facility_id: 1,
    capacity: 30,
    current_enrollment: 25,
    status: 'active',
    description: 'Basic literacy and numeracy program',
  },
  {
    id: 2,
    name: 'Vocational Training',
    type: 'Vocational',
    facility_id: 1,
    capacity: 20,
    current_enrollment: 18,
    status: 'active',
    description: 'Job skills training program',
  },
  {
    id: 3,
    name: 'Mental Health Counseling',
    type: 'Mental_Health_Behavioral',
    facility_id: 2,
    capacity: 15,
    current_enrollment: 12,
    status: 'active',
    description: 'Individual and group counseling',
  },
]

// Simulate realistic network delays (200-500ms)
const getRandomDelay = () => Math.floor(Math.random() * 300) + 200

// Program API handlers
export const programsHandlers = [
  // Get all programs
  http.get('/api/programs', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const url = new URL(request.url)
    const facilityId = url.searchParams.get('facility_id')
    let filteredPrograms = mockPrograms

    if (facilityId) {
      filteredPrograms = mockPrograms.filter(p => p.facility_id === Number(facilityId))
    }

    return HttpResponse.json({
      data: filteredPrograms,
      total: filteredPrograms.length,
      page: 1,
      pageSize: 50,
    }, { status: 200 })
  }),

  // Get specific program
  http.get('/api/programs/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const program = mockPrograms.find(p => p.id === Number(id))

    if (!program) {
      return HttpResponse.json(
        { error: 'Program not found', message: `No program exists with ID: ${id}` },
        { status: 404 }
      )
    }

    return HttpResponse.json({ data: program }, { status: 200 })
  }),

  // Create program
  http.post('/api/programs', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    try {
      const body = await request.json() as any

      // Basic validation
      if (!body.name || !body.type || !body.facility_id) {
        return HttpResponse.json(
          {
            error: 'Validation failed',
            message: 'Name, type, and facility_id are required',
            details: {
              name: !body.name ? 'Name is required' : null,
              type: !body.type ? 'Type is required' : null,
              facility_id: !body.facility_id ? 'Facility ID is required' : null,
            }
          },
          { status: 400 }
        )
      }

      const newProgram = {
        id: mockPrograms.length + 1,
        ...body,
        status: 'active',
        current_enrollment: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Program created successfully',
        data: newProgram
      }, { status: 201 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Update program
  http.put('/api/programs/:id', async ({ params, request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const program = mockPrograms.find(p => p.id === Number(id))

    if (!program) {
      return HttpResponse.json(
        { error: 'Program not found', message: `No program exists with ID: ${id}` },
        { status: 404 }
      )
    }

    try {
      const body = await request.json() as any
      const updatedProgram = {
        ...program,
        ...body,
        id: Number(id),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Program updated successfully',
        data: updatedProgram
      }, { status: 200 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Delete program
  http.delete('/api/programs/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const program = mockPrograms.find(p => p.id === Number(id))

    if (!program) {
      return HttpResponse.json(
        { error: 'Program not found', message: `No program exists with ID: ${id}` },
        { status: 404 }
      )
    }

    // Simulate checking if program has active enrollments
    if (program.current_enrollment > 0) {
      return HttpResponse.json(
        {
          error: 'Cannot delete program',
          message: 'Program has active enrollments. Please transfer residents before deletion.',
          current_enrollment: program.current_enrollment
        },
        { status: 409 }
      )
    }

    return HttpResponse.json({
      message: 'Program deleted successfully',
      data: { id: Number(id), deleted: true }
    }, { status: 200 })
  }),
]