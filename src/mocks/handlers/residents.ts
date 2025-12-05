import { http, HttpResponse } from 'msw'

// Mock residents data (temporary - will be replaced by mock database)
const mockResidents = [
  {
    id: 1,
    name: 'John Doe',
    facility_id: 1,
    status: 'active',
    enrollment_count: 2,
    at_risk: false,
    admission_date: '2023-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    facility_id: 1,
    status: 'active',
    enrollment_count: 3,
    at_risk: true,
    admission_date: '2023-02-20',
  },
  {
    id: 3,
    name: 'Mike Johnson',
    facility_id: 2,
    status: 'active',
    enrollment_count: 1,
    at_risk: false,
    admission_date: '2023-03-10',
  },
]

// Simulate realistic network delays (200-500ms)
const getRandomDelay = () => Math.floor(Math.random() * 300) + 200

// Resident API handlers
export const residentsHandlers = [
  // Get all residents
  http.get('/api/residents', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const url = new URL(request.url)
    const facilityId = url.searchParams.get('facility_id')
    const atRisk = url.searchParams.get('at_risk')
    let filteredResidents = mockResidents

    if (facilityId) {
      filteredResidents = filteredResidents.filter(r => r.facility_id === Number(facilityId))
    }

    if (atRisk === 'true') {
      filteredResidents = filteredResidents.filter(r => r.at_risk)
    }

    return HttpResponse.json({
      data: filteredResidents,
      total: filteredResidents.length,
      page: 1,
      pageSize: 50,
    }, { status: 200 })
  }),

  // Get specific resident
  http.get('/api/residents/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const resident = mockResidents.find(r => r.id === Number(id))

    if (!resident) {
      return HttpResponse.json(
        { error: 'Resident not found', message: `No resident exists with ID: ${id}` },
        { status: 404 }
      )
    }

    return HttpResponse.json({ data: resident }, { status: 200 })
  }),

  // Create resident
  http.post('/api/residents', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    try {
      const body = await request.json() as any

      // Basic validation
      if (!body.name || !body.facility_id) {
        return HttpResponse.json(
          {
            error: 'Validation failed',
            message: 'Name and facility_id are required',
            details: {
              name: !body.name ? 'Name is required' : null,
              facility_id: !body.facility_id ? 'Facility ID is required' : null,
            }
          },
          { status: 400 }
        )
      }

      const newResident = {
        id: mockResidents.length + 1,
        ...body,
        status: 'active',
        enrollment_count: 0,
        at_risk: false,
        admission_date: new Date().toISOString().split('T')[0],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Resident created successfully',
        data: newResident
      }, { status: 201 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Update resident
  http.put('/api/residents/:id', async ({ params, request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const resident = mockResidents.find(r => r.id === Number(id))

    if (!resident) {
      return HttpResponse.json(
        { error: 'Resident not found', message: `No resident exists with ID: ${id}` },
        { status: 404 }
      )
    }

    try {
      const body = await request.json() as any
      const updatedResident = {
        ...resident,
        ...body,
        id: Number(id),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Resident updated successfully',
        data: updatedResident
      }, { status: 200 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Get residents at risk
  http.get('/api/residents/at-risk', async () => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const atRiskResidents = mockResidents.filter(r => r.at_risk)

    return HttpResponse.json({
      data: atRiskResidents,
      total: atRiskResidents.length,
      metrics: {
        total_residents: mockResidents.length,
        at_risk_count: atRiskResidents.length,
        at_risk_percentage: Math.round((atRiskResidents.length / mockResidents.length) * 100),
      }
    }, { status: 200 })
  }),
]